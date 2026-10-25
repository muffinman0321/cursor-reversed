function Fbb(e, t) {
  const n = Obb(25),
    i = HF(e),
    r = t?.automationId,
    s = r === void 0 && t?.ownerOnly === !0,
    o = F$n();
  let a;
  n[0] !== r || n[1] !== t?.teamId || n[2] !== s ? (a = tu.runSummary({
    automationId: r,
    teamId: r === void 0 ? t?.teamId : void 0,
    ownerOnly: s
  }), n[0] = r, n[1] = t?.teamId, n[2] = s, n[3] = a) : a = n[3];
  let c;
  n[4] !== r || n[5] !== i || n[6] !== t || n[7] !== s ? (c = async y => {
    const {
        signal: w
      } = y,
      x = await (await i()).getRunSummary(new cTo({
        ...(r !== void 0 ? {
          automationId: r
        } : {}),
        ...(r === void 0 && t?.teamId !== void 0 ? {
          teamId: t.teamId
        } : {}),
        ...(s ? {
          ownerOnly: !0
        } : {})
      }), {
        signal: w
      });
    return {
      windows: x.windows.map($bb),
      histogram: x.histogram.map(Ubb),
      histogramBuckets: x.histogram.map(Bbb)
    };
  }, n[4] = r, n[5] = i, n[6] = t, n[7] = s, n[8] = c) : c = n[8];
  const l = o && (t?.enabled ?? !0);
  let u;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), n[9] = u) : u = n[9];
  let h;
  n[10] !== a || n[11] !== c || n[12] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 1e4,
    refetchInterval: Jxp,
    refetchIntervalInBackground: !1,
    refetchOnWindowFocus: !0,
    retry: u
  }, n[10] = a, n[11] = c, n[12] = l, n[13] = h) : h = n[13];
  const p = yb(h);
  let g;
  n[14] !== p.data?.windows ? (g = p.data?.windows ?? [], n[14] = p.data?.windows, n[15] = g) : g = n[15];
  let f;
  n[16] !== p.data?.histogram ? (f = p.data?.histogram ?? [], n[16] = p.data?.histogram, n[17] = f) : f = n[17];
  let v;
  n[18] !== p.data?.histogramBuckets ? (v = p.data?.histogramBuckets ?? [], n[18] = p.data?.histogramBuckets, n[19] = v) : v = n[19];
  let b;
  return n[20] !== p.isLoading || n[21] !== g || n[22] !== f || n[23] !== v ? (b = {
    windows: g,
    histogram: f,
    histogramBuckets: v,
    isLoading: p.isLoading
  }, n[20] = p.isLoading, n[21] = g, n[22] = f, n[23] = v, n[24] = b) : b = n[24], b;
}
function Bbb(e) {
  return {
    startTimeMs: Number(e.startTime) * 1e3,
    count: e.count
  };
}
function Ubb(e) {
  return e.count;
}
function $bb(e) {
  return {
    key: e.key,
    succeeded: e.succeeded,
    failed: e.failed
  };
}
var Jxp,
  Hbb = W({
    "use-run-summary-query.react.js"() {
      "use strict";

      I(), mg(), Fx(), Bv(), my(), rQt(), CB(), Jxp = 3e4;
    }
  });
import { c as Wbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Gbb(e) {
  const t = Wbb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n()).updateAutomationMemory(new oTo({
      automationId: a.automationId,
      file: a.file,
      content: a.content,
      expected: a.version === null ? {
        case: "expectMissing",
        value: !0
      } : {
        case: "expectedVersion",
        value: a.version
      }
    }));
    return {
      conflict: l.conflict,
      content: l.content,
      file: l.file,
      version: l.version ?? null
    };
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = (a, c) => {
    const l = tu.memory({
      workflowUuid: c.automationId,
      file: c.file
    });
    i.setQueryData(l, u => u === void 0 ? null : {
      file: a.file,
      content: a.content,
      version: a.version
    }), i.invalidateQueries({
      queryKey: tu.memories(c.automationId)
    }), i.invalidateQueries({
      queryKey: l
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var jbb = W({
  "use-update-automation-memory-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as Vbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as qbb } from "./workbench.anysphere-ui-automations.js";
function zbb(e, t) {
  const n = Vbb(29),
    i = qbb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId,
    c = t.repoUrl ?? "",
    l = t.branchName;
  let u;
  n[0] !== a || n[1] !== l || n[2] !== c || n[3] !== o ? (u = tu.verifyRepositoryBranch(a, o, c, l), n[0] = a, n[1] = l, n[2] = c, n[3] = o, n[4] = u) : u = n[4];
  let h;
  n[5] !== r || n[6] !== l || n[7] !== c || n[8] !== o ? (h = async x => {
    const {
      signal: A
    } = x;
    return (await (await r.backgroundComposerClient()).getRepositoryBranches(new KOn({
      repoUrl: c,
      page: 1,
      query: l,
      ...(o !== void 0 ? {
        teamId: o
      } : {})
    }), {
      signal: A
    })).branches.some(L => L.name === l);
  }, n[5] = r, n[6] = l, n[7] = c, n[8] = o, n[9] = h) : h = n[9];
  let p;
  n[10] !== s || n[11] !== a || n[12] !== l || n[13] !== t.enabled || n[14] !== c ? (p = t.enabled !== !1 && c !== "" && l !== "" && s.isAuthenticated() && a !== "", n[10] = s, n[11] = a, n[12] = l, n[13] = t.enabled, n[14] = c, n[15] = p) : p = n[15];
  let g;
  n[16] === Symbol.for("react.memo_cache_sentinel") ? (g = XE(2), n[16] = g) : g = n[16];
  let f;
  n[17] !== u || n[18] !== h || n[19] !== p ? (f = {
    queryKey: u,
    queryFn: h,
    enabled: p,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: g
  }, n[17] = u, n[18] = h, n[19] = p, n[20] = f) : f = n[20];
  const v = yb(f),
    b = v.data ?? !0,
    y = v.error instanceof Error ? v.error : null;
  let w;
  n[21] !== v ? (w = async () => {
    await v.refetch();
  }, n[21] = v, n[22] = w) : w = n[22];
  let E;
  return n[23] !== v.data || n[24] !== v.isLoading || n[25] !== b || n[26] !== y || n[27] !== w ? (E = {
    branchExists: b,
    isLoading: v.isLoading,
    data: v.data,
    error: y,
    refetch: w
  }, n[23] = v.data, n[24] = v.isLoading, n[25] = b, n[26] = y, n[27] = w, n[28] = E) : E = n[28], E;
}
var Kbb = W({
  "use-verify-repository-branch-query.react.js"() {
    "use strict";

    I(), mg(), Rp(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as Q8 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AutomationsGatesProvider as Ybb, AutomationsNavProvider as Xbb, AutomationsRuntimeProvider as Zbb } from "./workbench.anysphere-ui-automations.js";
import { getMissingSlackConversationIds as Qbb, mergeSlackConversationsWithAdditionalIds as Jbb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as eAp, useContext as eyb, useMemo as tAp } from "./react-runtime/react/esm-index-production.js";
import { jsx as uQt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tyb(e) {
  const {
    workspace: t,
    authId: n,
    userEmail: i,
    numericId: r,
    teamId: s,
    teamName: o,
    isTeamAdmin: a,
    integrationAuthData: c,
    integrationAuthIsLoading: l,
    onClose: u,
    onConnect: h,
    refetchGithub: p,
    toast: g
  } = e;
  return {
    user: {
      authId: n,
      email: i,
      numericId: r
    },
    team: {
      teamId: s,
      teamName: o,
      isTeamAdmin: a
    },
    useDeleteAutomation: () => hyb(t),
    useTestAutomation: () => pyb(t),
    useAutomationMemories: (f, v) => iAp(hbb(t, f, v)),
    useAutomationMemory: f => iAp(lbb(t, f)),
    useUpdateAutomationMemory: () => dQt(Gbb(t)),
    useDeleteAutomationMemory: () => dQt(sbb(t)),
    useRunSummary: f => myb(t, f),
    useCancelAutomationRun: () => gyb(t),
    useCancelAllAutomationRuns: () => fyb(t),
    useRetryAutomationRun: () => vyb(t),
    onClose: u,
    integrationAuth: {
      hasSlackAuth: c?.hasSlackAuth ?? !1,
      hasMicrosoftTeamsAuth: c?.hasMicrosoftTeamsAuth ?? !1,
      githubConnected: c?.githubConnected ?? !1,
      linearConnected: c?.linearConnected ?? !1,
      pagerdutyConnected: c?.pagerdutyConnected ?? !1,
      sentryConnected: c?.sentryConnected ?? !1,
      isLoading: l,
      refetchGithub: p,
      onConnect: h
    },
    usePreferredRepoSource: () => _ub(),
    useRepositoryBranches: f => Syb(t, f),
    useRepositoryDefaultBranch: f => wyb(t, f),
    useVerifyRepositoryBranch: f => Cyb(t, f),
    capabilities: {
      isMobileDevice: !1,
      hasGitlabIntegration: !0
    },
    toast: g,
    ...nyb(e)
  };
}
function nyb(e) {
  const {
    workspace: t,
    numericId: n,
    userEmail: i,
    teamId: r,
    useAdditionalRepositoryOptions: s
  } = e;
  return {
    useAutomationViews: o => Fxp(t, o),
    useAutomationDetailView: (o, a) => g_b(t, o, a),
    useTemplateViews: o => f_b(t, o),
    useTemplateView: o => v_b(t, o),
    useCreateAutomationFromDraft: () => xyb(t),
    useUpdateAutomationFromDraft: () => Ryb(t),
    useValidateAutomationDraftTools: () => Pyb(t),
    useCreateAutomationFromTemplate: () => Nyb(t, {
      numericId: n,
      userEmail: i,
      teamId: r
    }),
    useRunViewModels: o => Fyb(t, o),
    useRepositoryOptions: o => Byb(t, o),
    useAdditionalRepositoryOptions: s,
    useSlackConversationOptions: o => Tyb(t, o)
  };
}
async function iyb({
  kind: e,
  directGithubConnectEnabled: t,
  githubConnectService: n,
  openerService: i,
  integrationsUrl: r
}) {
  if (e === "github" && t) {
    await n.startGithubConnectFlow({
      source: "automations"
    });
    return;
  }
  await i.open(Ae.parse(r), {
    openExternal: !0,
    fromUserGesture: !0
  });
}
function ryb(e) {
  const t = e.team?.id === e.teamId ? e.team : void 0;
  return {
    teamId: e.teamId,
    teamName: t?.name,
    isTeamAdmin: t?.role === cL.OWNER || t?.role === cL.FREE_OWNER
  };
}
function nAp() {
  const e = Q8(2),
    t = F_p();
  let n;
  return e[0] !== t ? (n = ryb(t), e[0] = t, e[1] = n) : n = e[1], n;
}
function syb(e) {
  const t = Q8(3),
    {
      snapshot: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = n === null ? uQt(O_p, {
    children: i
  }) : i, t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function oyb(e) {
  const t = Q8(5),
    n = eyb(ppr);
  let i;
  t[0] !== e ? (i = uQt(ayb, {
    ...e
  }), t[0] = e, t[1] = i) : i = t[1];
  let r;
  return t[2] !== n || t[3] !== i ? (r = uQt(syb, {
    snapshot: n,
    children: i
  }), t[2] = n, t[3] = i, t[4] = r) : r = t[4], r;
}
function ayb({
  workspace: e,
  children: t,
  navigate: n,
  onClose: i
}) {
  const r = qi(Xs),
    s = dE(),
    o = Ou(e, zs),
    a = W2e(),
    c = a.githubConnect,
    l = Ou(e, pi),
    u = qi(D1),
    {
      teamId: h,
      teamName: p,
      isTeamAdmin: g
    } = nAp(),
    f = c.directConnectEnabled,
    {
      authId: v,
      email: b,
      numericId: y
    } = a.account,
    w = a.useAdditionalRepositoryOptions,
    {
      data: E,
      isLoading: x,
      refetch: A
    } = uyb(e, v, h),
    M = r.isAuthenticated() && v === "",
    D = eAp(async H => {
      await iyb({
        kind: H,
        directGithubConnectEnabled: f,
        githubConnectService: c,
        openerService: o,
        integrationsUrl: u.getIntegrationsUrl()
      });
    }, [u, f, c, o]),
    L = eAp(async () => {
      await Promise.all([A(), s.invalidateQueries({
        queryKey: [...tu.all, "githubInstallations"]
      })]);
    }, [s, A]),
    O = tAp(() => ({
      success: H => {
        l.notify({
          severity: _i.Info,
          message: H
        });
      },
      error: H => {
        l.notify({
          severity: _i.Error,
          message: H
        });
      }
    }), [l]),
    F = tAp(() => tyb({
      workspace: e,
      authId: v,
      userEmail: b,
      numericId: y,
      teamId: h,
      teamName: p,
      isTeamAdmin: g,
      integrationAuthData: E,
      integrationAuthIsLoading: x || M,
      onClose: i,
      onConnect: D,
      refetchGithub: L,
      toast: O,
      useAdditionalRepositoryOptions: w
    }), [v, y, b, h, p, g, E, x, M, e, i, D, L, O, w]);
  return uQt(Zbb, {
    value: F,
    children: uQt(Ybb, {
      useGate: dyb,
      children: uQt(Xbb, {
        navigateTo: n,
        children: t
      })
    })
  });
}
function iAp(e) {
  return {
    data: e.data,
    isLoading: e.isLoading,
    isFetching: e.isFetching,
    error: e.error instanceof Error ? e.error : null,
    refetch: () => e.refetch()
  };
}
function dQt(e) {
  return {
    mutate: t => e.mutate(t),
    mutateAsync: t => e.mutateAsync(t),
    isPending: e.isPending,
    error: e.error,
    reset: () => e.reset()
  };
}
function cyb(e) {
  if (e.trim() === "") return !1;
  try {
    const t = JSON.parse(e);
    return t === null || typeof t != "object" ? !1 : "isConnected" in t && t.isConnected === !0;
  } catch {
    return !1;
  }
}
async function hQt(e) {
  try {
    return {
      status: "fulfilled",
      value: await e()
    };
  } catch (t) {
    if ($2(t)) throw t;
    return {
      status: "rejected",
      reason: t
    };
  }
}
function lyb(e) {
  if (e.aborted) throw e.reason instanceof Error ? e.reason : new DOMException("The operation was aborted.", "AbortError");
}
function uyb(e, t, n) {
  const i = Q8(18),
    r = Ou(e, ju),
    s = qi(Xs),
    o = qi(A1),
    a = dE();
  let c;
  i[0] !== t || i[1] !== n ? (c = tu.integrationAuth(t, n), i[0] = t, i[1] = n, i[2] = c) : c = i[2];
  let l;
  i[3] !== r || i[4] !== s || i[5] !== t || i[6] !== o || i[7] !== a || i[8] !== n ? (l = async g => {
    const {
        signal: f
      } = g,
      [v, b, y, w, E, x] = await Promise.all([hQt(async () => {
        if (!XD(o, "scm-integration")) throw new $he("scm-integration");
        return await (await s.dashboardClient()).getScmConnectionStatus(new pCt({}), {
          signal: f
        });
      }), hQt(async () => await (await s.dashboardClient()).getSlackUserSettings(new $lo({
        ...(n !== void 0 ? {
          teamId: n
        } : {})
      }), {
        signal: f
      })), hQt(async () => {
        const M = await (await s.dashboardClient()).getLinearStatus(new Ilo({}), {
          signal: f
        });
        return cyb(M.status);
      }), hQt(async () => await (await s.dashboardClient()).getPagerDutyStatus(new Blo({}), {
        signal: f
      })), hQt(async () => await (await r.automationsClient()).getSentryStatus(new STo({}), {
        signal: f
      })), hQt(async () => await (await s.dashboardClient()).listMicrosoftTeamsChannels(new lqi({}), {
        signal: f
      }))]);
    return lyb(f), x.status === "fulfilled" && a.setQueryData(tu.microsoftTeamsChannels(t, n), {
      channels: x.value.channels,
      hasMicrosoftTeamsAuth: x.value.hasMicrosoftTeamsAuth
    }), {
      githubConnected: v.status === "fulfilled" && v.value.connected,
      hasSlackAuth: b.status === "fulfilled" && b.value.hasSlackAuth,
      hasMicrosoftTeamsAuth: x.status === "fulfilled" && x.value.hasMicrosoftTeamsAuth,
      linearConnected: y.status === "fulfilled" && y.value,
      pagerdutyConnected: w.status === "fulfilled" && w.value.isConnected,
      sentryConnected: E.status === "fulfilled" && E.value.isConnected
    };
  }, i[3] = r, i[4] = s, i[5] = t, i[6] = o, i[7] = a, i[8] = n, i[9] = l) : l = i[9];
  let u;
  i[10] !== s || i[11] !== t ? (u = s.isAuthenticated() && t !== "", i[10] = s, i[11] = t, i[12] = u) : u = i[12];
  let h;
  i[13] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2), i[13] = h) : h = i[13];
  let p;
  return i[14] !== c || i[15] !== l || i[16] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: h
  }, i[14] = c, i[15] = l, i[16] = u, i[17] = p) : p = i[17], yb(p);
}
function dyb(e) {
  return ST(e);
}
function hyb(e) {
  const t = Q8(2),
    n = SVo(e);
  let i;
  return t[0] !== n ? (i = dQt(n), t[0] = n, t[1] = i) : i = t[1], i;
}
function pyb(e) {
  const t = Q8(2),
    n = NIp(e);
  let i;
  return t[0] !== n ? (i = dQt(n), t[0] = n, t[1] = i) : i = t[1], i;
}
function myb(e, t) {
  return Fbb(e, t);
}
function gyb(e) {
  const t = Q8(2),
    n = J_b(e);
  let i;
  return t[0] !== n ? (i = dQt(n), t[0] = n, t[1] = i) : i = t[1], i;
}
function fyb(e) {
  const t = Q8(2),
    n = X_b(e);
  let i;
  return t[0] !== n ? (i = dQt(n), t[0] = n, t[1] = i) : i = t[1], i;
}
function vyb(e) {
  const t = Q8(11),
    n = Lbb(e);
  let i, r;
  t[0] !== n ? (i = a => n.mutate(a), r = async a => {
    const c = await n.mutateAsync(a);
    return {
      backgroundComposerId: c.backgroundComposerId,
      runUuid: c.runUuid
    };
  }, t[0] = n, t[1] = i, t[2] = r) : (i = t[1], r = t[2]);
  let s;
  t[3] !== n ? (s = () => n.reset(), t[3] = n, t[4] = s) : s = t[4];
  let o;
  return t[5] !== n.error || t[6] !== n.isPending || t[7] !== i || t[8] !== r || t[9] !== s ? (o = {
    mutate: i,
    mutateAsync: r,
    isPending: n.isPending,
    error: n.error,
    reset: s
  }, t[5] = n.error, t[6] = n.isPending, t[7] = i, t[8] = r, t[9] = s, t[10] = o) : o = t[10], o;
}
function _yb(e, t) {
  const n = Q8(17);
  let i;
  n[0] !== t.includeTeamOwnedRepos || n[1] !== t.isTeamAdmin ? (i = {
    includeTeamOwnedRepos: t.includeTeamOwnedRepos,
    isTeamAdmin: t.isTeamAdmin
  }, n[0] = t.includeTeamOwnedRepos, n[1] = t.isTeamAdmin, n[2] = i) : i = n[2];
  const r = $mr(e, i),
    s = t.teamScopeOnly === !0;
  let o;
  e: {
    if (r.data === void 0) {
      o = void 0;
      break e;
    }
    let h;
    if (n[3] !== r.data.installations || n[4] !== s) {
      const g = (r.data.installations ?? []).map(yyb);
      h = s ? g.filter(byb) : g, n[3] = r.data.installations, n[4] = s, n[5] = h;
    } else h = n[5];
    let p;
    n[6] !== r.data.repoUrlToScmProvider || n[7] !== h ? (p = {
      installations: h,
      repoUrlToScmProvider: r.data.repoUrlToScmProvider
    }, n[6] = r.data.repoUrlToScmProvider, n[7] = h, n[8] = p) : p = n[8], o = p;
  }
  const a = o,
    c = r.error instanceof Error ? r.error : null;
  let l;
  n[9] !== r ? (l = () => r.refetch(), n[9] = r, n[10] = l) : l = n[10];
  let u;
  return n[11] !== a || n[12] !== r.isFetching || n[13] !== r.isLoading || n[14] !== c || n[15] !== l ? (u = {
    data: a,
    isLoading: r.isLoading,
    isFetching: r.isFetching,
    error: c,
    refetch: l
  }, n[11] = a, n[12] = r.isFetching, n[13] = r.isLoading, n[14] = c, n[15] = l, n[16] = u) : u = n[16], u;
}
function byb(e) {
  return e.needsTeamScope !== !0;
}
function yyb(e) {
  return {
    repos: e.repos,
    needsTeamScope: !1
  };
}
function Syb(e, t) {
  const n = Q8(31),
    i = t.originRepoIdentifier !== void 0,
    r = !i;
  let s;
  n[0] !== t.onlyUserBranches || n[1] !== t.repoUrl || n[2] !== t.search || n[3] !== r ? (s = {
    repoUrl: t.repoUrl,
    searchQuery: t.search,
    onlyUserBranches: t.onlyUserBranches,
    enabled: r
  }, n[0] = t.onlyUserBranches, n[1] = t.repoUrl, n[2] = t.search, n[3] = r, n[4] = s) : s = n[4];
  const o = Cbb(e, s),
    a = t.originRepoIdentifier?.owner ?? "",
    c = t.originRepoIdentifier?.name ?? "";
  let l;
  n[5] !== i || n[6] !== t.search || n[7] !== a || n[8] !== c ? (l = {
    owner: a,
    name: c,
    searchQuery: t.search,
    enabled: i
  }, n[5] = i, n[6] = t.search, n[7] = a, n[8] = c, n[9] = l) : l = n[9];
  const u = ybb(e, l);
  let h;
  e: {
    if (i) {
      let E;
      n[10] !== u.branches || n[11] !== u.defaultBranch || n[12] !== u.isEmptyRepo ? (E = {
        branches: u.branches,
        defaultBranch: u.defaultBranch,
        hasNextPage: !1,
        isFetchingNextPage: !1,
        fetchNextPage: kyb,
        isEmptyRepo: u.isEmptyRepo,
        bootstrapBranch: void 0
      }, n[10] = u.branches, n[11] = u.defaultBranch, n[12] = u.isEmptyRepo, n[13] = E) : E = n[13], h = E;
      break e;
    }
    let y;
    n[14] !== o ? (y = () => o.fetchNextPage(), n[14] = o, n[15] = y) : y = n[15];
    let w;
    n[16] !== o.bootstrapBranch || n[17] !== o.branches || n[18] !== o.hasNextPage || n[19] !== o.isEmptyRepo || n[20] !== o.isFetchingNextPage || n[21] !== y ? (w = {
      branches: o.branches,
      defaultBranch: void 0,
      hasNextPage: o.hasNextPage,
      isFetchingNextPage: o.isFetchingNextPage,
      fetchNextPage: y,
      isEmptyRepo: o.isEmptyRepo,
      bootstrapBranch: o.bootstrapBranch
    }, n[16] = o.bootstrapBranch, n[17] = o.branches, n[18] = o.hasNextPage, n[19] = o.isEmptyRepo, n[20] = o.isFetchingNextPage, n[21] = y, n[22] = w) : w = n[22], h = w;
  }
  const p = h,
    g = i ? u : o,
    f = g.error instanceof Error ? g.error : null;
  let v;
  n[23] !== g ? (v = () => g.refetch(), n[23] = g, n[24] = v) : v = n[24];
  let b;
  return n[25] !== g.isFetching || n[26] !== g.isLoading || n[27] !== p || n[28] !== f || n[29] !== v ? (b = {
    data: p,
    isLoading: g.isLoading,
    isFetching: g.isFetching,
    error: f,
    refetch: v
  }, n[25] = g.isFetching, n[26] = g.isLoading, n[27] = p, n[28] = f, n[29] = v, n[30] = b) : b = n[30], b;
}
function kyb() {}
function wyb(e, t) {
  const n = Q8(12);
  let i;
  n[0] !== t.enabled || n[1] !== t.originRepoIdentifier || n[2] !== t.repoUrl ? (i = {
    repoUrl: t.repoUrl,
    enabled: t.enabled,
    originRepoIdentifier: t.originRepoIdentifier
  }, n[0] = t.enabled, n[1] = t.originRepoIdentifier, n[2] = t.repoUrl, n[3] = i) : i = n[3];
  const r = Mbb(e, i),
    s = r.error instanceof Error ? r.error : null;
  let o;
  n[4] !== r ? (o = () => r.refetch(), n[4] = r, n[5] = o) : o = n[5];
  let a;
  return n[6] !== r.data || n[7] !== r.isFetching || n[8] !== r.isLoading || n[9] !== s || n[10] !== o ? (a = {
    data: r.data,
    isLoading: r.isLoading,
    isFetching: r.isFetching,
    error: s,
    refetch: o
  }, n[6] = r.data, n[7] = r.isFetching, n[8] = r.isLoading, n[9] = s, n[10] = o, n[11] = a) : a = n[11], a;
}
function Cyb(e, t) {
  const n = Q8(8);
  let i;
  n[0] !== t.branch || n[1] !== t.repoUrl ? (i = {
    repoUrl: t.repoUrl,
    branchName: t.branch
  }, n[0] = t.branch, n[1] = t.repoUrl, n[2] = i) : i = n[2];
  const {
    data: r,
    isLoading: s,
    error: o,
    refetch: a
  } = zbb(e, i);
  let c;
  return n[3] !== r || n[4] !== o || n[5] !== s || n[6] !== a ? (c = {
    data: r,
    isLoading: s,
    isFetching: s,
    error: o,
    refetch: a
  }, n[3] = r, n[4] = o, n[5] = s, n[6] = a, n[7] = c) : c = n[7], c;
}
function Tyb(e, t) {
  const n = Q8(27);
  let i;
  n[0] !== t.channelsOnly || n[1] !== t.enabled || n[2] !== t.includePrivate || n[3] !== t.search ? (i = {
    includePrivate: t.includePrivate,
    channelsOnly: t.channelsOnly,
    search: t.search,
    enabled: t.enabled
  }, n[0] = t.channelsOnly, n[1] = t.enabled, n[2] = t.includePrivate, n[3] = t.search, n[4] = i) : i = n[4];
  const r = Cjo(e, i),
    {
      data: s,
      error: o,
      isFetching: a,
      isLoading: c,
      isRefetching: l,
      refetchSkipCache: u
    } = r;
  s?.conversations;
  let h;
  n[5] !== s?.conversations ? (h = s?.conversations ?? [], n[5] = s?.conversations, n[6] = h) : h = n[6];
  let p;
  n[7] !== t.additionalIds || n[8] !== h ? (p = Qbb(t.additionalIds, h), n[7] = t.additionalIds, n[8] = h, n[9] = p) : p = n[9];
  const g = p,
    {
      conversations: f,
      isLoading: v,
      isFetching: b,
      error: y
    } = ydb(e, g);
  let w;
  n[10] !== u ? (w = async () => {
    await u();
  }, n[10] = u, n[11] = w) : w = n[11];
  const E = w;
  let x;
  n[12] !== l || n[13] !== t.channelsOnly || n[14] !== s?.conversations || n[15] !== s?.isPartial || n[16] !== E || n[17] !== f ? (x = () => {
    const H = t.channelsOnly === !0 ? f.filter(Iyb) : f;
    return {
      conversations: Jbb(s?.conversations ?? [], H).map(Eyb),
      isRefetching: l,
      refresh: E,
      isLoadingMore: s?.isPartial === !0
    };
  }, n[12] = l, n[13] = t.channelsOnly, n[14] = s?.conversations, n[15] = s?.isPartial, n[16] = E, n[17] = f, n[18] = x) : x = n[18], s?.conversations, s?.isPartial;
  let A;
  n[19] !== x ? (A = x(), n[19] = x, n[20] = A) : A = n[20];
  const M = A,
    D = c || v,
    L = a || b,
    O = o instanceof Error ? o : y instanceof Error ? y : null;
  let F;
  return n[21] !== M || n[22] !== u || n[23] !== D || n[24] !== L || n[25] !== O ? (F = {
    data: M,
    isLoading: D,
    isFetching: L,
    error: O,
    refetch: u
  }, n[21] = M, n[22] = u, n[23] = D, n[24] = L, n[25] = O, n[26] = F) : F = n[26], F;
}
function Eyb(e) {
  return kjo(e);
}
function Iyb(e) {
  return e.type === Mtt.CHANNEL;
}
function rAp(e) {
  const t = M$n(e);
  if (t === void 0) throw new Error("mutation response carried no automation payload");
  return t;
}
function xyb(e) {
  const t = Q8(11),
    n = bVo(e),
    i = Ayb;
  let r, s;
  t[0] !== n ? (r = c => n.mutate(i(c)), s = async c => rAp(await n.mutateAsync(i(c))), t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]);
  let o;
  t[3] !== n ? (o = () => n.reset(), t[3] = n, t[4] = o) : o = t[4];
  let a;
  return t[5] !== n.error || t[6] !== n.isPending || t[7] !== r || t[8] !== s || t[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, t[5] = n.error, t[6] = n.isPending, t[7] = r, t[8] = s, t[9] = o, t[10] = a) : a = t[10], a;
}
function Ayb(e) {
  return {
    name: e.name,
    ...(e.description !== void 0 ? {
      description: e.description
    } : {}),
    ...(e.templateId !== void 0 ? {
      templateId: e.templateId
    } : {}),
    workflow: D$n(e.workflow),
    ...(e.scope !== void 0 ? {
      scope: djo(e.scope)
    } : {}),
    ...(e.managedType !== void 0 ? {
      managedType: e.managedType
    } : {}),
    ...(e.teamId !== void 0 ? {
      teamId: e.teamId
    } : {}),
    ...(e.creationSource !== void 0 ? {
      creationSource: hjo(e.creationSource)
    } : {}),
    ...(e.enabled !== void 0 ? {
      enabled: e.enabled
    } : {})
  };
}
function Ryb(e) {
  const t = Q8(11),
    n = lxp(e),
    i = Myb;
  let r, s;
  t[0] !== n ? (r = c => n.mutate(i(c)), s = async c => rAp(await n.mutateAsync(i(c))), t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]);
  let o;
  t[3] !== n ? (o = () => n.reset(), t[3] = n, t[4] = o) : o = t[4];
  let a;
  return t[5] !== n.error || t[6] !== n.isPending || t[7] !== r || t[8] !== s || t[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, t[5] = n.error, t[6] = n.isPending, t[7] = r, t[8] = s, t[9] = o, t[10] = a) : a = t[10], a;
}
function Myb(e) {
  return {
    automationId: e.automationId,
    ...(e.name !== void 0 ? {
      name: e.name
    } : {}),
    ...(e.description !== void 0 ? {
      description: e.description
    } : {}),
    ...(e.workflow !== void 0 ? {
      workflow: D$n(e.workflow)
    } : {}),
    ...(e.enabled !== void 0 ? {
      enabled: e.enabled
    } : {}),
    ...(e.scope !== void 0 ? {
      scope: djo(e.scope)
    } : {}),
    ...(e.managedType !== void 0 ? {
      managedType: e.managedType
    } : {})
  };
}
function Dyb(e) {
  return {
    suggestions: e.suggestions.map(t => ({
      slug: t.slug,
      label: t.label,
      evidence: [...t.evidence],
      configNote: t.configNote
    }))
  };
}
function Pyb(e) {
  const t = Q8(11),
    n = GIp(e),
    i = Lyb;
  let r, s;
  t[0] !== n ? (r = c => n.mutate(i(c)), s = async c => Dyb(await n.mutateAsync(i(c))), t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]);
  let o;
  t[3] !== n ? (o = () => n.reset(), t[3] = n, t[4] = o) : o = t[4];
  let a;
  return t[5] !== n.error || t[6] !== n.isPending || t[7] !== r || t[8] !== s || t[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, t[5] = n.error, t[6] = n.isPending, t[7] = r, t[8] = s, t[9] = o, t[10] = a) : a = t[10], a;
}
function Lyb(e) {
  return {
    workflow: D$n(e.workflow)
  };
}
function Nyb(e, t) {
  const n = Q8(13),
    i = nbb(e),
    r = Oyb;
  let s;
  n[0] !== i ? (s = l => i.mutate(r(l)), n[0] = i, n[1] = s) : s = n[1];
  let o;
  n[2] !== i || n[3] !== t ? (o = async l => {
    const u = await i.mutateAsync(r(l));
    return wTp(u, {
      ownerUserId: t.numericId ?? 0,
      ownerName: t.userEmail,
      ...(t.teamId !== void 0 ? {
        teamId: t.teamId
      } : {})
    });
  }, n[2] = i, n[3] = t, n[4] = o) : o = n[4];
  let a;
  n[5] !== i ? (a = () => i.reset(), n[5] = i, n[6] = a) : a = n[6];
  let c;
  return n[7] !== i.error || n[8] !== i.isPending || n[9] !== s || n[10] !== o || n[11] !== a ? (c = {
    mutate: s,
    mutateAsync: o,
    isPending: i.isPending,
    error: i.error,
    reset: a
  }, n[7] = i.error, n[8] = i.isPending, n[9] = s, n[10] = o, n[11] = a, n[12] = c) : c = n[12], c;
}
function Oyb(e) {
  return {
    templateId: e.templateId,
    name: e.name,
    ...(e.description !== void 0 ? {
      description: e.description
    } : {}),
    inputValues: Wub(e.inputValues),
    ...(e.creationSource !== void 0 ? {
      creationSource: hjo(e.creationSource)
    } : {})
  };
}
function Fyb(e, t) {
  const n = Q8(8);
  let i;
  n[0] !== t.runKind ? (i = t.runKind !== void 0 ? {
    runKind: Hub(t.runKind)
  } : {}, n[0] = t.runKind, n[1] = i) : i = n[1];
  let r;
  return n[2] !== t.automationId || n[3] !== t.enabled || n[4] !== t.ownerOnly || n[5] !== t.teamId || n[6] !== i ? (r = {
    automationId: t.automationId,
    enabled: t.enabled,
    ...i,
    teamId: t.teamId,
    ownerOnly: t.ownerOnly
  }, n[2] = t.automationId, n[3] = t.enabled, n[4] = t.ownerOnly, n[5] = t.teamId, n[6] = i, n[7] = r) : r = n[7], q_b(e, r);
}
function Byb(e, t) {
  const n = Q8(8),
    i = _yb(e, t),
    r = i.data;
  let s;
  n[0] !== r ? (s = r === void 0 ? void 0 : {
    installations: r.installations.map(c => ({
      repos: c.repos.map(l => qTp(l, r.repoUrlToScmProvider.get(l.htmlUrl))),
      ...(c.needsTeamScope !== void 0 ? {
        needsTeamScope: c.needsTeamScope
      } : {})
    }))
  }, n[0] = r, n[1] = s) : s = n[1];
  const o = s;
  let a;
  return n[2] !== o || n[3] !== i.error || n[4] !== i.isFetching || n[5] !== i.isLoading || n[6] !== i.refetch ? (a = {
    data: o,
    isLoading: i.isLoading,
    isFetching: i.isFetching,
    error: i.error,
    refetch: i.refetch
  }, n[2] = o, n[3] = i.error, n[4] = i.isFetching, n[5] = i.isLoading, n[6] = i.refetch, n[7] = a) : a = n[7], a;
}
var sAp = W({
  "glass-automations-runtime.react.js"() {
    "use strict";

    I(), mg(), Fx(), $u(), Qt(), eh(), sE(), Bv(), wo(), qE(), t9(), Tmr(), N$n(), mjo(), cHo(), uP(), lTp(), Ec(), lHo(), my(), Ost(), Bxp(), K_b(), Z_b(), ebb(), yVo(), ibb(), abb(), kVo(), ubb(), Hmr(), mbb(), Sbb(), xbb(), Dbb(), Nbb(), Hbb(), Tjo(), OIp(), jbb(), uxp(), jIp(), Kbb(), tr(), lo();
  }
});
import { c as oAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Uyb } from "./workbench.anysphere-ui-automations.js";
function $yb({
  enrolled: e,
  settingEnabled: t,
  settingLoading: n,
  teamId: i
}) {
  return !e || i === void 0 ? {
    enabled: !1,
    loading: !1,
    settingKnown: !1,
    visible: !1
  } : {
    enabled: t === !0,
    loading: n,
    settingKnown: t !== void 0,
    visible: !0
  };
}
function Hyb(e, t, n) {
  const i = oAp(5),
    r = Wyb() && n,
    {
      settingEnabled: s,
      settingLoading: o
    } = Gyb(e, t, r);
  let a;
  return i[0] !== r || i[1] !== s || i[2] !== o || i[3] !== t ? (a = $yb({
    enrolled: r,
    settingEnabled: s,
    settingLoading: o,
    teamId: t
  }), i[0] = r, i[1] = s, i[2] = o, i[3] = t, i[4] = a) : a = i[4], a;
}
function Wyb() {
  const e = F2e("change_monitor_enrollment", "enrolled"),
    t = F2e("change_monitor_enrollment", "enableUI");
  return e === !0 && t === !0;
}
function Gyb(e, t, n) {
  const i = oAp(19),
    r = HF(e),
    s = qi(Xs),
    o = Uyb().user.authId;
  let a;
  i[0] !== o || i[1] !== t ? (a = tu.changeMonitorTeamSettings(o, t), i[0] = o, i[1] = t, i[2] = a) : a = i[2];
  let c;
  i[3] !== r || i[4] !== t ? (c = async v => {
    const {
      signal: b
    } = v;
    if (t === void 0) throw new Error(`${DVo} team settings require a team`);
    return (await (await r()).getChangeMonitorTeamSettings(new dTo({
      teamId: t
    }), {
      signal: b
    })).enabled;
  }, i[3] = r, i[4] = t, i[5] = c) : c = i[5];
  let l;
  i[6] !== s || i[7] !== o || i[8] !== n || i[9] !== t ? (l = n && t !== void 0 && s.isAuthenticated() && o !== "", i[6] = s, i[7] = o, i[8] = n, i[9] = t, i[10] = l) : l = i[10];
  let u;
  i[11] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), i[11] = u) : u = i[11];
  let h;
  i[12] !== a || i[13] !== c || i[14] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, i[12] = a, i[13] = c, i[14] = l, i[15] = h) : h = i[15];
  const p = yb(h),
    g = p.isPending && !p.isFetched;
  let f;
  return i[16] !== p.data || i[17] !== g ? (f = {
    settingEnabled: p.data,
    settingLoading: g
  }, i[16] = p.data, i[17] = g, i[18] = f) : f = i[18], f;
}
var jyb = W({
  "use-change-monitor-catalog.react.js"() {
    "use strict";

    I(), mg(), Fx(), Bv(), wo(), q7n(), Ec(), my(), Gxp(), CB();
  }
});
import { c as Vyb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as qyb } from "./workbench.anysphere-ui-automations.js";
import { useState as zyb } from "./react-runtime/react/esm-index-production.js";
async function Kyb({
  client: e,
  signal: t,
  teamId: n
}) {
  const i = await e.getManagedAutomationTeamSettings(new uTo({
    teamId: n
  }), {
    signal: t
  });
  return {
    securityAgentDisabled: i.settings?.securityAgentDisabled ?? !1,
    approvalAgentDisabled: i.settings?.approvalAgentDisabled ?? !1
  };
}
async function Yyb({
  change: e,
  client: t,
  teamId: n
}) {
  let i;
  switch (e.feature) {
    case "security":
      i = new yer({
        teamId: n,
        securityAgentDisabledPatch: !e.enabled
      });
      break;
    case "approval":
      i = new yer({
        teamId: n,
        approvalAgentDisabledPatch: !e.enabled
      });
      break;
    default:
      {
        const s = e.feature;
        throw new Error(`Unexpected Automations feature: ${s}`);
      }
  }
  const r = await t.updateManagedAutomationTeamSettings(i);
  if (r.settings === void 0) throw new Error("Updated Automations settings were not returned");
  return {
    securityAgentDisabled: r.settings.securityAgentDisabled,
    approvalAgentDisabled: r.settings.approvalAgentDisabled
  };
}
function LVo(e) {
  return {
    scopeKey: e,
    pendingCounts: hAp,
    errorFeatures: pAp
  };
}
function aAp({
  feature: e,
  errorFeatures: t,
  pendingCounts: n
}) {
  return {
    isUpdating: n[e] > 0,
    updateError: t.has(e) ? dAp[e] : void 0
  };
}
function cAp(e, t, n) {
  return {
    ...e,
    [t]: Math.max(0, e[t] + n)
  };
}
function Xyb(e, t) {
  return e.has(t) ? e : new Set([...e, t]);
}
function lAp(e, t) {
  if (!e.has(t)) return e;
  const n = new Set(e);
  return n.delete(t), n;
}
function uAp(e, t) {
  return `${e}:${t ?? "personal"}`;
}