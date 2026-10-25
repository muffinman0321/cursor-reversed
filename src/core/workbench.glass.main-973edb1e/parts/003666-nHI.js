function nHI(t, e) {
  const n = xK(17);
  let i;
  n[0] !== e.includeTeamOwnedRepos || n[1] !== e.isTeamAdmin ? (i = {
    includeTeamOwnedRepos: e.includeTeamOwnedRepos,
    isTeamAdmin: e.isTeamAdmin
  }, n[0] = e.includeTeamOwnedRepos, n[1] = e.isTeamAdmin, n[2] = i) : i = n[2];
  const r = HJs(t, i),
    s = e.teamScopeOnly === !0;
  let o;
  e: {
    if (r.data === void 0) {
      o = void 0;
      break e;
    }
    let d;
    if (n[3] !== r.data.installations || n[4] !== s) {
      const p = (r.data.installations ?? []).map(rHI);
      d = s ? p.filter(iHI) : p, n[3] = r.data.installations, n[4] = s, n[5] = d;
    } else d = n[5];
    let h;
    n[6] !== r.data.repoUrlToScmProvider || n[7] !== d ? (h = {
      installations: d,
      repoUrlToScmProvider: r.data.repoUrlToScmProvider
    }, n[6] = r.data.repoUrlToScmProvider, n[7] = d, n[8] = h) : h = n[8], o = h;
  }
  const a = o,
    l = r.error instanceof Error ? r.error : null;
  let c;
  n[9] !== r ? (c = () => r.refetch(), n[9] = r, n[10] = c) : c = n[10];
  let u;
  return n[11] !== a || n[12] !== r.isFetching || n[13] !== r.isLoading || n[14] !== l || n[15] !== c ? (u = {
    data: a,
    isLoading: r.isLoading,
    isFetching: r.isFetching,
    error: l,
    refetch: c
  }, n[11] = a, n[12] = r.isFetching, n[13] = r.isLoading, n[14] = l, n[15] = c, n[16] = u) : u = n[16], u;
}
function iHI(t) {
  return t.needsTeamScope !== !0;
}
function rHI(t) {
  return {
    repos: t.repos,
    needsTeamScope: !1
  };
}
function sHI(t, e) {
  const n = xK(31),
    i = e.originRepoIdentifier !== void 0,
    r = !i;
  let s;
  n[0] !== e.onlyUserBranches || n[1] !== e.repoUrl || n[2] !== e.search || n[3] !== r ? (s = {
    repoUrl: e.repoUrl,
    searchQuery: e.search,
    onlyUserBranches: e.onlyUserBranches,
    enabled: r
  }, n[0] = e.onlyUserBranches, n[1] = e.repoUrl, n[2] = e.search, n[3] = r, n[4] = s) : s = n[4];
  const o = b$I(t, s),
    a = e.originRepoIdentifier?.owner ?? "",
    l = e.originRepoIdentifier?.name ?? "";
  let c;
  n[5] !== i || n[6] !== e.search || n[7] !== a || n[8] !== l ? (c = {
    owner: a,
    name: l,
    searchQuery: e.search,
    enabled: i
  }, n[5] = i, n[6] = e.search, n[7] = a, n[8] = l, n[9] = c) : c = n[9];
  const u = g$I(t, c);
  let d;
  e: {
    if (i) {
      let S;
      n[10] !== u.branches || n[11] !== u.defaultBranch || n[12] !== u.isEmptyRepo ? (S = {
        branches: u.branches,
        defaultBranch: u.defaultBranch,
        hasNextPage: !1,
        isFetchingNextPage: !1,
        fetchNextPage: oHI,
        isEmptyRepo: u.isEmptyRepo,
        bootstrapBranch: void 0
      }, n[10] = u.branches, n[11] = u.defaultBranch, n[12] = u.isEmptyRepo, n[13] = S) : S = n[13], d = S;
      break e;
    }
    let b;
    n[14] !== o ? (b = () => o.fetchNextPage(), n[14] = o, n[15] = b) : b = n[15];
    let y;
    n[16] !== o.bootstrapBranch || n[17] !== o.branches || n[18] !== o.hasNextPage || n[19] !== o.isEmptyRepo || n[20] !== o.isFetchingNextPage || n[21] !== b ? (y = {
      branches: o.branches,
      defaultBranch: void 0,
      hasNextPage: o.hasNextPage,
      isFetchingNextPage: o.isFetchingNextPage,
      fetchNextPage: b,
      isEmptyRepo: o.isEmptyRepo,
      bootstrapBranch: o.bootstrapBranch
    }, n[16] = o.bootstrapBranch, n[17] = o.branches, n[18] = o.hasNextPage, n[19] = o.isEmptyRepo, n[20] = o.isFetchingNextPage, n[21] = b, n[22] = y) : y = n[22], d = y;
  }
  const h = d,
    p = i ? u : o,
    f = p.error instanceof Error ? p.error : null;
  let g;
  n[23] !== p ? (g = () => p.refetch(), n[23] = p, n[24] = g) : g = n[24];
  let _;
  return n[25] !== p.isFetching || n[26] !== p.isLoading || n[27] !== h || n[28] !== f || n[29] !== g ? (_ = {
    data: h,
    isLoading: p.isLoading,
    isFetching: p.isFetching,
    error: f,
    refetch: g
  }, n[25] = p.isFetching, n[26] = p.isLoading, n[27] = h, n[28] = f, n[29] = g, n[30] = _) : _ = n[30], _;
}
function oHI() {}
function aHI(t, e) {
  const n = xK(12);
  let i;
  n[0] !== e.enabled || n[1] !== e.originRepoIdentifier || n[2] !== e.repoUrl ? (i = {
    repoUrl: e.repoUrl,
    enabled: e.enabled,
    originRepoIdentifier: e.originRepoIdentifier
  }, n[0] = e.enabled, n[1] = e.originRepoIdentifier, n[2] = e.repoUrl, n[3] = i) : i = n[3];
  const r = T$I(t, i),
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
function lHI(t, e) {
  const n = xK(8);
  let i;
  n[0] !== e.branch || n[1] !== e.repoUrl ? (i = {
    repoUrl: e.repoUrl,
    branchName: e.branch
  }, n[0] = e.branch, n[1] = e.repoUrl, n[2] = i) : i = n[2];
  const {
    data: r,
    isLoading: s,
    error: o,
    refetch: a
  } = B$I(t, i);
  let l;
  return n[3] !== r || n[4] !== o || n[5] !== s || n[6] !== a ? (l = {
    data: r,
    isLoading: s,
    isFetching: s,
    error: o,
    refetch: a
  }, n[3] = r, n[4] = o, n[5] = s, n[6] = a, n[7] = l) : l = n[7], l;
}
function cHI(t, e) {
  const n = xK(27);
  let i;
  n[0] !== e.channelsOnly || n[1] !== e.enabled || n[2] !== e.includePrivate || n[3] !== e.search ? (i = {
    includePrivate: e.includePrivate,
    channelsOnly: e.channelsOnly,
    search: e.search,
    enabled: e.enabled
  }, n[0] = e.channelsOnly, n[1] = e.enabled, n[2] = e.includePrivate, n[3] = e.search, n[4] = i) : i = n[4];
  const r = diu(t, i),
    {
      data: s,
      error: o,
      isFetching: a,
      isLoading: l,
      isRefetching: c,
      refetchSkipCache: u
    } = r;
  s?.conversations;
  let d;
  n[5] !== s?.conversations ? (d = s?.conversations ?? [], n[5] = s?.conversations, n[6] = d) : d = n[6];
  let h;
  n[7] !== e.additionalIds || n[8] !== d ? (h = SjI(e.additionalIds, d), n[7] = e.additionalIds, n[8] = d, n[9] = h) : h = n[9];
  const p = h,
    {
      conversations: f,
      isLoading: g,
      isFetching: _,
      error: b
    } = n4I(t, p);
  let y;
  n[10] !== u ? (y = async () => {
    await u();
  }, n[10] = u, n[11] = y) : y = n[11];
  const S = y;
  let k;
  n[12] !== c || n[13] !== e.channelsOnly || n[14] !== s?.conversations || n[15] !== s?.isPartial || n[16] !== S || n[17] !== f ? (k = () => {
    const N = e.channelsOnly === !0 ? f.filter(dHI) : f;
    return {
      conversations: kjI(s?.conversations ?? [], N).map(uHI),
      isRefetching: c,
      refresh: S,
      isLoadingMore: s?.isPartial === !0
    };
  }, n[12] = c, n[13] = e.channelsOnly, n[14] = s?.conversations, n[15] = s?.isPartial, n[16] = S, n[17] = f, n[18] = k) : k = n[18], s?.conversations, s?.isPartial;
  let w;
  n[19] !== k ? (w = k(), n[19] = k, n[20] = w) : w = n[20];
  const T = w,
    I = l || g,
    A = a || _,
    P = o instanceof Error ? o : b instanceof Error ? b : null;
  let M;
  return n[21] !== T || n[22] !== u || n[23] !== I || n[24] !== A || n[25] !== P ? (M = {
    data: T,
    isLoading: I,
    isFetching: A,
    error: P,
    refetch: u
  }, n[21] = T, n[22] = u, n[23] = I, n[24] = A, n[25] = P, n[26] = M) : M = n[26], M;
}
function uHI(t) {
  return uiu(t);
}
function dHI(t) {
  return t.type === GCt.CHANNEL;
}
function FUb(t) {
  const e = _Zi(t);
  if (e === void 0) throw new Error("mutation response carried no automation payload");
  return e;
}
function hHI(t) {
  const e = xK(11),
    n = Viu(t),
    i = pHI;
  let r, s;
  e[0] !== n ? (r = l => n.mutate(i(l)), s = async l => FUb(await n.mutateAsync(i(l))), e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  let o;
  e[3] !== n ? (o = () => n.reset(), e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== n.error || e[6] !== n.isPending || e[7] !== r || e[8] !== s || e[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, e[5] = n.error, e[6] = n.isPending, e[7] = r, e[8] = s, e[9] = o, e[10] = a) : a = e[10], a;
}
function pHI(t) {
  return {
    name: t.name,
    ...(t.description !== void 0 ? {
      description: t.description
    } : {}),
    ...(t.templateId !== void 0 ? {
      templateId: t.templateId
    } : {}),
    workflow: mZi(t.workflow),
    ...(t.scope !== void 0 ? {
      scope: Znu(t.scope)
    } : {}),
    ...(t.managedType !== void 0 ? {
      managedType: t.managedType
    } : {}),
    ...(t.teamId !== void 0 ? {
      teamId: t.teamId
    } : {}),
    ...(t.creationSource !== void 0 ? {
      creationSource: Jnu(t.creationSource)
    } : {}),
    ...(t.enabled !== void 0 ? {
      enabled: t.enabled
    } : {})
  };
}
function mHI(t) {
  const e = xK(11),
    n = rUb(t),
    i = fHI;
  let r, s;
  e[0] !== n ? (r = l => n.mutate(i(l)), s = async l => FUb(await n.mutateAsync(i(l))), e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  let o;
  e[3] !== n ? (o = () => n.reset(), e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== n.error || e[6] !== n.isPending || e[7] !== r || e[8] !== s || e[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, e[5] = n.error, e[6] = n.isPending, e[7] = r, e[8] = s, e[9] = o, e[10] = a) : a = e[10], a;
}
function fHI(t) {
  return {
    automationId: t.automationId,
    ...(t.name !== void 0 ? {
      name: t.name
    } : {}),
    ...(t.description !== void 0 ? {
      description: t.description
    } : {}),
    ...(t.workflow !== void 0 ? {
      workflow: mZi(t.workflow)
    } : {}),
    ...(t.enabled !== void 0 ? {
      enabled: t.enabled
    } : {}),
    ...(t.scope !== void 0 ? {
      scope: Znu(t.scope)
    } : {}),
    ...(t.managedType !== void 0 ? {
      managedType: t.managedType
    } : {})
  };
}
function gHI(t) {
  return {
    suggestions: t.suggestions.map(e => ({
      slug: e.slug,
      label: e.label,
      evidence: [...e.evidence],
      configNote: e.configNote
    }))
  };
}
function vHI(t) {
  const e = xK(11),
    n = J8b(t),
    i = _HI;
  let r, s;
  e[0] !== n ? (r = l => n.mutate(i(l)), s = async l => gHI(await n.mutateAsync(i(l))), e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  let o;
  e[3] !== n ? (o = () => n.reset(), e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== n.error || e[6] !== n.isPending || e[7] !== r || e[8] !== s || e[9] !== o ? (a = {
    mutate: r,
    mutateAsync: s,
    isPending: n.isPending,
    error: n.error,
    reset: o
  }, e[5] = n.error, e[6] = n.isPending, e[7] = r, e[8] = s, e[9] = o, e[10] = a) : a = e[10], a;
}
function _HI(t) {
  return {
    workflow: mZi(t.workflow)
  };
}
function bHI(t, e) {
  const n = xK(13),
    i = n$I(t),
    r = yHI;
  let s;
  n[0] !== i ? (s = c => i.mutate(r(c)), n[0] = i, n[1] = s) : s = n[1];
  let o;
  n[2] !== i || n[3] !== e ? (o = async c => {
    const u = await i.mutateAsync(r(c));
    return b7b(u, {
      ownerUserId: e.numericId ?? 0,
      ownerName: e.userEmail,
      ...(e.teamId !== void 0 ? {
        teamId: e.teamId
      } : {})
    });
  }, n[2] = i, n[3] = e, n[4] = o) : o = n[4];
  let a;
  n[5] !== i ? (a = () => i.reset(), n[5] = i, n[6] = a) : a = n[6];
  let l;
  return n[7] !== i.error || n[8] !== i.isPending || n[9] !== s || n[10] !== o || n[11] !== a ? (l = {
    mutate: s,
    mutateAsync: o,
    isPending: i.isPending,
    error: i.error,
    reset: a
  }, n[7] = i.error, n[8] = i.isPending, n[9] = s, n[10] = o, n[11] = a, n[12] = l) : l = n[12], l;
}
function yHI(t) {
  return {
    templateId: t.templateId,
    name: t.name,
    ...(t.description !== void 0 ? {
      description: t.description
    } : {}),
    inputValues: H6I(t.inputValues),
    ...(t.creationSource !== void 0 ? {
      creationSource: Jnu(t.creationSource)
    } : {})
  };
}
function SHI(t, e) {
  const n = xK(8);
  let i;
  n[0] !== e.runKind ? (i = e.runKind !== void 0 ? {
    runKind: $6I(e.runKind)
  } : {}, n[0] = e.runKind, n[1] = i) : i = n[1];
  let r;
  return n[2] !== e.automationId || n[3] !== e.enabled || n[4] !== e.ownerOnly || n[5] !== e.teamId || n[6] !== i ? (r = {
    automationId: e.automationId,
    enabled: e.enabled,
    ...i,
    teamId: e.teamId,
    ownerOnly: e.ownerOnly
  }, n[2] = e.automationId, n[3] = e.enabled, n[4] = e.ownerOnly, n[5] = e.teamId, n[6] = i, n[7] = r) : r = n[7], YjI(t, r);
}
function kHI(t, e) {
  const n = xK(8),
    i = nHI(t, e),
    r = i.data;
  let s;
  n[0] !== r ? (s = r === void 0 ? void 0 : {
    installations: r.installations.map(l => ({
      repos: l.repos.map(c => ciu(c, r.repoUrlToScmProvider.get(c.htmlUrl))),
      ...(l.needsTeamScope !== void 0 ? {
        needsTeamScope: l.needsTeamScope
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
E(), xh(), AP(), pf(), Rs(), hOn(), Nc(), fk();
import { c as BUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as wHI } from "./workbench.anysphere-ui-automations.js";
function CHI({
  enrolled: t,
  settingEnabled: e,
  settingLoading: n,
  teamId: i
}) {
  return !t || i === void 0 ? {
    enabled: !1,
    loading: !1,
    settingKnown: !1,
    visible: !1
  } : {
    enabled: e === !0,
    loading: n,
    settingKnown: e !== void 0,
    visible: !0
  };
}
function THI(t, e, n) {
  const i = BUb(5),
    r = EHI() && n,
    {
      settingEnabled: s,
      settingLoading: o
    } = IHI(t, e, r);
  let a;
  return i[0] !== r || i[1] !== s || i[2] !== o || i[3] !== e ? (a = CHI({
    enrolled: r,
    settingEnabled: s,
    settingLoading: o,
    teamId: e
  }), i[0] = r, i[1] = s, i[2] = o, i[3] = e, i[4] = a) : a = i[4], a;
}
function EHI() {
  const t = DR("change_monitor_enrollment", "enrolled"),
    e = DR("change_monitor_enrollment", "enableUI");
  return t === !0 && e === !0;
}
function IHI(t, e, n) {
  const i = BUb(19),
    r = g9(t),
    s = Qe(ts),
    o = wHI().user.authId;
  let a;
  i[0] !== o || i[1] !== e ? (a = rd.changeMonitorTeamSettings(o, e), i[0] = o, i[1] = e, i[2] = a) : a = i[2];
  let l;
  i[3] !== r || i[4] !== e ? (l = async g => {
    const {
      signal: _
    } = g;
    if (e === void 0) throw new Error(`${RUb} team settings require a team`);
    return (await (await r()).getChangeMonitorTeamSettings(new Ncl({
      teamId: e
    }), {
      signal: _
    })).enabled;
  }, i[3] = r, i[4] = e, i[5] = l) : l = i[5];
  let c;
  i[6] !== s || i[7] !== o || i[8] !== n || i[9] !== e ? (c = n && e !== void 0 && s.isAuthenticated() && o !== "", i[6] = s, i[7] = o, i[8] = n, i[9] = e, i[10] = c) : c = i[10];
  let u;
  i[11] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), i[11] = u) : u = i[11];
  let d;
  i[12] !== a || i[13] !== l || i[14] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, i[12] = a, i[13] = l, i[14] = c, i[15] = d) : d = i[15];
  const h = em(d),
    p = h.isPending && !h.isFetched;
  let f;
  return i[16] !== h.data || i[17] !== p ? (f = {
    settingEnabled: h.data,
    settingLoading: p
  }, i[16] = h.data, i[17] = p, i[18] = f) : f = i[18], f;
}
E(), xh(), AP(), jc(), pf(), Rs(), Nc(), fk();
import { c as xHI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as AHI } from "./workbench.anysphere-ui-automations.js";
import { useState as RHI } from "./react-runtime/react/esm-index-production.js";
async function PHI({
  client: t,
  signal: e,
  teamId: n
}) {
  const i = await t.getManagedAutomationTeamSettings(new Dcl({
    teamId: n
  }), {
    signal: e
  });
  return {
    securityAgentDisabled: i.settings?.securityAgentDisabled ?? !1,
    approvalAgentDisabled: i.settings?.approvalAgentDisabled ?? !1
  };
}
async function MHI({
  change: t,
  client: e,
  teamId: n
}) {
  let i;
  switch (t.feature) {
    case "security":
      i = new Kas({
        teamId: n,
        securityAgentDisabledPatch: !t.enabled
      });
      break;
    case "approval":
      i = new Kas({
        teamId: n,
        approvalAgentDisabledPatch: !t.enabled
      });
      break;
    default:
      {
        const s = t.feature;
        throw new Error(`Unexpected Automations feature: ${s}`);
      }
  }
  const r = await e.updateManagedAutomationTeamSettings(i);
  if (r.settings === void 0) throw new Error("Updated Automations settings were not returned");
  return {
    securityAgentDisabled: r.settings.securityAgentDisabled,
    approvalAgentDisabled: r.settings.approvalAgentDisabled
  };
}
var DHI = {
    security: "Failed to update Security Agents",
    approval: "Failed to update PR Routing & Approval"
  },
  NHI = {
    security: 0,
    approval: 0
  },
  LHI = new Set();
function Jiu(t) {
  return {
    scopeKey: t,
    pendingCounts: NHI,
    errorFeatures: LHI
  };
}
function UUb({
  feature: t,
  errorFeatures: e,
  pendingCounts: n
}) {
  return {
    isUpdating: n[t] > 0,
    updateError: e.has(t) ? DHI[t] : void 0
  };
}
function jUb(t, e, n) {
  return {
    ...t,
    [e]: Math.max(0, t[e] + n)
  };
}
function OHI(t, e) {
  return t.has(e) ? t : new Set([...t, e]);
}
function $Ub(t, e) {
  if (!t.has(e)) return t;
  const n = new Set(t);
  return n.delete(e), n;
}
function HUb(t, e) {
  return `${t}:${e ?? "personal"}`;
}
function FHI(t) {
  const e = xHI(71),
    {
      teamId: n,
      enabled: i,
      canManage: r
    } = t,
    s = Qe(Ql),
    o = Qe(ts),
    a = AHI(),
    l = o0(),
    c = a.user.authId;
  let u;
  e[0] !== c || e[1] !== n ? (u = rd.managedAutomationTeamSettings(c, n), e[0] = c, e[1] = n, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== s || e[4] !== n ? (h = async me => {
    const {
      signal: fe
    } = me;
    if (n === void 0) throw new Error("Team is required");
    const be = await s.automationsClient();
    return PHI({
      client: be,
      signal: fe,
      teamId: n
    });
  }, e[3] = s, e[4] = n, e[5] = h) : h = e[5];
  let p;
  e[6] !== o || e[7] !== c || e[8] !== i || e[9] !== n ? (p = i && n !== void 0 && o.isAuthenticated() && c !== "", e[6] = o, e[7] = c, e[8] = i, e[9] = n, e[10] = p) : p = e[10];
  let f;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (f = rS(2), e[11] = f) : f = e[11];
  let g;
  e[12] !== d || e[13] !== h || e[14] !== p ? (g = {
    queryKey: d,
    queryFn: h,
    enabled: p,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: f
  }, e[12] = d, e[13] = h, e[14] = p, e[15] = g) : g = e[15];
  const _ = em(g);
  let b;
  e[16] !== c || e[17] !== n ? (b = HUb(c, n), e[16] = c, e[17] = n, e[18] = b) : b = e[18];
  const y = b;
  let S;
  e[19] !== y ? (S = () => Jiu(y), e[19] = y, e[20] = S) : S = e[20];
  const [k, w] = RHI(S);
  let T;
  e[21] !== k || e[22] !== y ? (T = k.scopeKey === y ? k : Jiu(y), e[21] = k, e[22] = y, e[23] = T) : T = e[23];
  const {
    pendingCounts: I,
    errorFeatures: A
  } = T;
  let P;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (P = (me, fe, be) => {
    const ge = HUb(me.authId, me.teamId);
    w(_e => _e.scopeKey === ge ? be(_e) : fe === "start" ? be(Jiu(ge)) : _e);
  }, e[24] = P) : P = e[24];
  const M = P,
    N = n ?? "personal";
  let O;
  e[25] !== c || e[26] !== N ? (O = [...rd.all, "managedAutomationTeamSettingsMutation", c, N], e[25] = c, e[26] = N, e[27] = O) : O = e[27];
  let U;
  e[28] !== s ? (U = async me => {
    const fe = await s.automationsClient();
    return MHI({
      change: {
        enabled: me.enabled,
        feature: me.feature
      },
      client: fe,
      teamId: me.teamId
    });
  }, e[28] = s, e[29] = U) : U = e[29];
  let j;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (j = me => {
    M(me, "start", fe => ({
      ...fe,
      pendingCounts: jUb(fe.pendingCounts, me.feature, 1),
      errorFeatures: $Ub(fe.errorFeatures, me.feature)
    }));
  }, e[30] = j) : j = e[30];
  let $;
  e[31] !== l ? ($ = (me, fe) => {
    l.setQueryData(rd.managedAutomationTeamSettings(fe.authId, fe.teamId), me), M(fe, "finish", be => ({
      ...be,
      errorFeatures: $Ub(be.errorFeatures, fe.feature)
    }));
  }, e[31] = l, e[32] = $) : $ = e[32];
  let H, W;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (H = (me, fe) => {
    M(fe, "finish", be => ({
      ...be,
      errorFeatures: OHI(be.errorFeatures, fe.feature)
    }));
  }, W = (me, fe, be) => {
    M(be, "finish", ge => ({
      ...ge,
      pendingCounts: jUb(ge.pendingCounts, be.feature, -1)
    }));
  }, e[33] = H, e[34] = W) : (H = e[33], W = e[34]);
  let z;
  e[35] !== O || e[36] !== U || e[37] !== $ ? (z = {
    mutationKey: O,
    mutationFn: U,
    onMutate: j,
    onSuccess: $,
    onError: H,
    onSettled: W
  }, e[35] = O, e[36] = U, e[37] = $, e[38] = z) : z = e[38];
  const K = _T(z);
  let G;
  e[39] !== c || e[40] !== K || e[41] !== n ? (G = me => {
    n === void 0 || c === "" || K.mutate({
      authId: c,
      teamId: n,
      feature: "security",
      enabled: me
    });
  }, e[39] = c, e[40] = K, e[41] = n, e[42] = G) : G = e[42];
  const Y = G;
  let Q;
  e[43] !== c || e[44] !== K || e[45] !== n ? (Q = me => {
    n === void 0 || c === "" || K.mutate({
      authId: c,
      teamId: n,
      feature: "approval",
      enabled: me
    });
  }, e[43] = c, e[44] = K, e[45] = n, e[46] = Q) : Q = e[46];
  const X = Q,
    ee = !r || _.data === void 0 || _.isError;
  _.data?.securityAgentDisabled;
  const te = _.data?.securityAgentDisabled !== !0;
  let ie;
  e[47] !== A || e[48] !== I ? (ie = UUb({
    feature: "security",
    errorFeatures: A,
    pendingCounts: I
  }), e[47] = A, e[48] = I, e[49] = ie) : ie = e[49];
  let re;
  e[50] !== ee || e[51] !== Y || e[52] !== te || e[53] !== ie ? (re = {
    enabled: te,
    disabled: ee,
    ...ie,
    onEnabledChange: Y
  }, e[50] = ee, e[51] = Y, e[52] = te, e[53] = ie, e[54] = re) : re = e[54];
  const se = re;
  let oe;
  e[55] !== ee || e[56] !== A || e[57] !== X || e[58] !== I || e[59] !== _.data?.approvalAgentDisabled ? (oe = () => ({
    enabled: _.data?.approvalAgentDisabled !== !0,
    disabled: ee,
    ...UUb({
      feature: "approval",
      errorFeatures: A,
      pendingCounts: I
    }),
    onEnabledChange: X
  }), e[55] = ee, e[56] = A, e[57] = X, e[58] = I, e[59] = _.data?.approvalAgentDisabled, e[60] = oe) : oe = e[60], _.data?.approvalAgentDisabled;
  let le;
  e[61] !== oe ? (le = oe(), e[61] = oe, e[62] = le) : le = e[62];
  const ce = le,
    ae = _.isPending && !_.isFetched,
    de = _.isError ? "Unable to load Automations settings" : void 0;
  let ue;
  e[63] !== _ ? (ue = () => {
    _.refetch();
  }, e[63] = _, e[64] = ue) : ue = e[64];
  let pe;
  return e[65] !== ce || e[66] !== se || e[67] !== ae || e[68] !== de || e[69] !== ue ? (pe = {
    securityControl: se,
    approvalControl: ce,
    isLoading: ae,
    queryError: de,
    refetch: ue
  }, e[65] = ce, e[66] = se, e[67] = ae, e[68] = de, e[69] = ue, e[70] = pe) : pe = e[70], pe;
}
kc();
import { jsx as BHI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ONt = `${_ti}/from-cursor`,
  WUb = `${_ti}/rollouts`,
  UHI = `${WUb}?setup=1`,
  jHI = {
    bugbot: `${ONt}/bugbot`,
    "security-reviewer": `${ONt}/security-reviewer`,
    "vulnerability-scanner": `${ONt}/vulnerability-scanner`,
    "pr-routing": `${ONt}/pr-routing-and-approval`
  };
function $HI(t, e) {
  return st.parse(new URL(e, t).toString());
}
function HHI(t, {
  canManageTeamSettings: e,
  teamId: n
}) {
  if (t.kind !== "configuration" && t.kind !== "dashboard-only") return;
  const {
      availability: i
    } = t,
    r = 1 + (i.security ? 1 : 0) + (i.approval ? 1 : 0);
  let s = !1;
  if (t.kind === "configuration") {
    let o = 0;
    t.bugbotEnabled && (o += 1), i.security && (t.securityReviewerEnabled || t.vulnerabilityScannerEnabled) && (o += 1), i.approval && t.approvalEnabled && (o += 1), s = r > 0 && o === r;
  }
  return mjI({
    allOnboardingAgentsEnabled: s,
    canManageTeamSettings: e,
    isTeamScope: n !== void 0
  });
}
function WHI(t) {
  return t.access !== "full" || !t.enabled ? !1 : t.managedType !== void 0 && djI.has(t.managedType) || t.description.includes(xUb);
}
function GHI(t) {
  const e = `<!-- ${xUb}`,
    n = t.indexOf(e);
  if (n === -1) return;
  const i = t.indexOf(" -->", n + e.length);
  if (i !== -1) try {
    const r = JSON.parse(t.slice(n + e.length, i));
    return typeof r != "object" || r === null || !("botType" in r) ? void 0 : typeof r.botType == "string" ? r.botType : void 0;
  } catch {
    return;
  }
}
function GUb(t) {
  if (t.managedType !== void 0) return t.managedType === "VULNERABILITY_SCANNER";
  const e = GHI(t.description);
  return e !== void 0 ? e === "vulnerability-scanner" : t.triggerKinds.includes("cron");
}
function qHI(t) {
  return t.access !== "full" || !t.enabled ? !1 : t.managedType === cjI || t.description.includes(ujI);
}
function zHI({
  automations: t,
  automationsError: e,
  automationsLoading: n,
  bugbotEnabled: i,
  changeMonitorEnabled: r,
  changeMonitorLoading: s,
  managedSettingsError: o,
  managedSettingsLoading: a,
  managedSettingsRevampEnabled: l,
  approvalSettingEnabled: c,
  securitySettingEnabled: u
}) {
  const d = {
    approval: !0,
    security: !0
  };
  if (n || a || s) return {
    kind: "loading"
  };
  const p = !l || u ? t.filter(WHI) : [],
    f = p.some(b => !GUb(b)),
    g = p.some(GUb),
    _ = t.some(qHI) && (!l || c);
  return i || f || g || _ || r ? {
    kind: "configuration",
    approvalEnabled: _,
    availability: d,
    bugbotEnabled: i,
    securityReviewerEnabled: f,
    vulnerabilityScannerEnabled: g
  } : e || o ? {
    kind: "dashboard-only",
    availability: d
  } : {
    kind: "get-started"
  };
}
function qUb({
  workspace: t
}) {
  const e = ENt(),
    n = hjI(),
    i = _l(GMf),
    r = Qe(oc),
    s = Qe(Fv),
    o = Qe(Fy),
    {
      teamId: a,
      isTeamAdmin: l
    } = LUb(),
    c = THI(t, a, e.enabled),
    u = n.useAutomationViews({
      teamId: a
    }),
    d = FHI({
      teamId: a,
      enabled: e.enabled && i && a !== void 0,
      canManage: l
    }),
    h = AUb(A => {
      const P = o.onDidRefreshServerConfig(A);
      return () => P.dispose();
    }, [o]),
    p = AUb(() => o.cachedServerConfig.bugbotConfig?.bugbotPlanEnabled === !0, [o]),
    f = gjI(h, p, () => !1);
  if (!e.enabled) return null;
  const g = A => {
      r.open($HI(s.getWebsiteUrl(), A), {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    _ = Ziu(ONt, "get-started"),
    b = Ziu(ONt, "learn-more"),
    y = i && a !== void 0 && d.isLoading,
    S = i && a !== void 0 && d.queryError !== void 0,
    k = zHI({
      approvalSettingEnabled: d.approvalControl.enabled,
      automations: u.data ?? [],
      automationsError: u.error !== null,
      automationsLoading: u.isLoading,
      bugbotEnabled: f,
      changeMonitorEnabled: c.visible && c.enabled,
      changeMonitorLoading: c.loading,
      managedSettingsError: S,
      managedSettingsLoading: y,
      managedSettingsRevampEnabled: i,
      securitySettingEnabled: d.securityControl.enabled
    }),
    w = HHI(k, {
      canManageTeamSettings: l,
      teamId: a
    }),
    T = w === void 0 ? void 0 : {
      label: fjI(w),
      onClick: () => g(Ziu(ONt, w))
    },
    I = c.visible && c.settingKnown ? {
      description: vjI,
      enabled: c.enabled,
      onEnable: () => g(UHI),
      onOpen: () => g(WUb),
      title: RUb
    } : void 0;
  return BHI(ovh, {
    changeMonitor: I,
    mediaBaseUrl: s.getWebsiteUrl(),
    onboardingCta: T,
    onEnableAgent: A => g(pjI(ONt, A === "security-reviewer" || A === "vulnerability-scanner" ? "security" : A)),
    onGetStarted: () => g(_),
    onOpenAgent: A => g(jHI[A]),
    onOpenDashboard: () => g(b),
    state: k
  });
}
import { jsx as qee, jsxs as EZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var VHI = "dynamic_automation_templates";
function KHI(t) {
  return Sg(t);
}