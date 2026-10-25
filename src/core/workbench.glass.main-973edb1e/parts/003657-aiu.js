function aiu(t, e) {
  const n = DFI(5),
    i = e === void 0 ? !0 : e,
    r = OFI(!1),
    s = LFI(t);
  let o;
  n[0] !== i || n[1] !== s ? (o = () => {
    r.current || !i || (r.current = !0, s());
  }, n[0] = i, n[1] = s, n[2] = o) : o = n[2];
  let a;
  n[3] !== i ? (a = [i], n[3] = i, n[4] = a) : a = n[4], NFI(o, a);
}
E(), OE(), Nc();
import { c as T7b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as E7b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MJs(t) {
  const e = T7b(9),
    {
      className: n,
      onClick: i,
      children: r,
      navigate: s,
      prettyDialogService: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = "glass-jyslct glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-jbqb8w glass-ln7xf2 glass-16tdsg8 glass-1ypdohk glass-tgyt42 glass-1hl2dhg glass-2lah0s glass-19aaqeu glass-po99wt glass-7gh5u8", e[0] = a) : a = e[0];
  const l = `${a} ${n ?? ""}`;
  let c;
  e[1] !== s || e[2] !== i || e[3] !== o ? (c = d => {
    i !== void 0 && (i(d), d.defaultPrevented) || (async () => (await $8e(o)) && s("list"))();
  }, e[1] = s, e[2] = i, e[3] = o, e[4] = c) : c = e[4];
  let u;
  return e[5] !== r || e[6] !== l || e[7] !== c ? (u = E7b("button", {
    className: l,
    type: "button",
    onClick: c,
    children: r
  }), e[5] = r, e[6] = l, e[7] = c, e[8] = u) : u = e[8], u;
}
function FFI(t) {
  const e = T7b(3),
    n = Qe(r0);
  let i;
  return e[0] !== t || e[1] !== n ? (i = r => E7b(MJs, {
    ...r,
    navigate: t,
    prettyDialogService: n
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
E();
import { c as BFI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { slackConversationsToNameMap as UFI } from "./workbench.anysphere-ui-automations.js";
E(), xh(), Mu(), jc(), pf(), Rs();
import { c as I7b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as liu } from "./workbench.anysphere-ui-automations.js";
import { normalizeSlackConversationIds as jFI } from "./workbench.anysphere-ui-automations.js";
import { useCallback as x7b, useEffect as $FI, useMemo as A7b, useRef as HFI, useState as WFI } from "./react-runtime/react/esm-index-production.js";
E();
function ciu(t, e) {
  return {
    installationId: t.installationId.toString(),
    repoNodeId: t.repoNodeId,
    owner: t.owner,
    name: t.name,
    htmlUrl: t.htmlUrl,
    archived: t.archived,
    ...(e !== void 0 ? {
      provider: e
    } : {})
  };
}
function GFI(t) {
  return {
    ...ciu(t.repo),
    ...(t.mirrorGithubNodeId !== void 0 ? {
      mirrorGithubNodeId: t.mirrorGithubNodeId
    } : {}),
    ...(t.mirrorSourceForge !== void 0 ? {
      mirrorSourceForge: t.mirrorSourceForge
    } : {})
  };
}
var qFI = {
  [GCt.UNSPECIFIED]: "unrecognized",
  [GCt.CHANNEL]: "channel",
  [GCt.DM]: "dm",
  [GCt.GROUP_DM]: "groupDm"
};
function zFI(t) {
  return qFI[t] ?? "unrecognized";
}
function uiu(t) {
  return {
    id: t.id,
    name: t.name,
    conversationType: zFI(t.type),
    isPrivate: t.isPrivate,
    ...(t.isBotInChannel !== void 0 ? {
      isBotInChannel: t.isBotInChannel
    } : {})
  };
}
var VFI = {
  [iV.UNSPECIFIED]: "unspecified",
  [iV.PERSONAL]: "personal",
  [iV.TEAM]: "team",
  [iV.REPOSITORY]: "repository"
};
function KFI(t) {
  return VFI[t] ?? "unrecognized";
}
function YFI(t) {
  return {
    ...(t.repoUrl !== "" ? {
      repoUrl: t.repoUrl
    } : {}),
    ...(t.scmRepoNodeId !== "" ? {
      scmRepoNodeId: t.scmRepoNodeId
    } : {}),
    ...(t.gitEnterpriseUuid !== void 0 && t.gitEnterpriseUuid !== "" ? {
      gitEnterpriseUuid: t.gitEnterpriseUuid
    } : {})
  };
}
function XFI(t) {
  return t === void 0 || t.trim() === "" || t.trim() === "{}";
}
function bZi(t) {
  const e = (t.repoConfig?.repos ?? []).map(YFI),
    n = t.repoConfig?.environmentJsonLocation,
    i = Number(t.createdAtMs);
  return {
    id: t.id.toString(),
    publicId: t.publicId,
    name: t.name,
    scope: KFI(t.scope),
    ...(t.owningTeam !== void 0 ? {
      owningTeamId: t.owningTeam
    } : {}),
    ...(t.owningUser !== void 0 ? {
      owningUserId: t.owningUser
    } : {}),
    repos: e,
    ...(t.repoConfig !== void 0 ? {
      repoConfig: {
        repos: e,
        ...(n !== void 0 ? {
          environmentJsonLocation: {
            repoUrl: n.repoUrl,
            path: n.path
          }
        } : {})
      }
    } : {}),
    environmentJsonIsBlank: XFI(t.environmentJson),
    ...(t.latestEnvironmentVersionPublicId !== void 0 ? {
      latestVersionPublicId: t.latestEnvironmentVersionPublicId
    } : {}),
    ...(Number.isFinite(i) && i > 0 ? {
      createdAtMs: i
    } : {})
  };
}
Nc(), fk();
var QFI = [],
  ZFI = 1500;
function JFI(t, e) {
  const n = t.current;
  n !== null && (n.abort(), t.current = null, e());
}
function e4I(t, e, n) {
  return t.current !== e ? !1 : (t.current = null, n(), !0);
}
function t4I(t, e, n) {
  const i = e?.trim().toLowerCase();
  return t.filter(r => n && r.type !== GCt.CHANNEL ? !1 : i === void 0 || i === "" || r.name.toLowerCase().includes(i) || r.id.toLowerCase().includes(i));
}
function diu(t, e = {}) {
  const n = liu(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.team.teamId,
    o = n.user.authId,
    a = e.search?.trim(),
    l = e.includePrivate === !0,
    c = e.channelsOnly === !0,
    u = o0(),
    d = A7b(() => rd.slackConversations(o, s, a, l), [o, l, a, s]),
    [h, p] = WFI(void 0),
    f = HFI(null),
    g = h === d,
    _ = x7b(async (k, w) => {
      const I = await (await i.dashboardClient()).listSlackConversations(new _za({
        ...(a !== void 0 && a !== "" ? {
          search: a
        } : {}),
        ...(l ? {
          includePrivate: l
        } : {}),
        ...(k ? {
          skipCache: k
        } : {}),
        ...(k ? {} : {
          allowPartial: !0
        })
      }), {
        signal: w
      });
      return {
        conversations: I.conversations,
        hasSlackAuth: I.hasSlackAuth,
        isPartial: I.isPartial
      };
    }, [i, l, a]),
    b = em({
      queryKey: d,
      queryFn: ({
        signal: k
      }) => _(!1, k),
      enabled: e.enabled !== !1 && r.isAuthenticated() && o !== "" && n.integrationAuth.hasSlackAuth,
      staleTime: 300 * 1e3,
      refetchOnWindowFocus: !1,
      refetchInterval: k => k.state.data?.isPartial === !0 ? ZFI : !1,
      retry: rS(2)
    });
  $FI(() => {
    const k = d;
    return () => {
      JFI(f, () => {
        p(w => w === k ? void 0 : w);
      });
    };
  }, [d]);
  const y = x7b(async () => {
      f.current?.abort();
      const k = new AbortController();
      f.current = k, p(d);
      try {
        const w = await _(!0, k.signal);
        if (k.signal.aborted) return;
        u.setQueryData(d, w);
      } catch (w) {
        if (xP(w) || k.signal.aborted) return;
        throw w;
      } finally {
        e4I(f, k, () => {
          p(w => w === d ? void 0 : w);
        });
      }
    }, [_, u, d]),
    S = A7b(() => {
      if (b.data !== void 0) return {
        ...b.data,
        conversations: t4I(b.data.conversations, a, c)
      };
    }, [c, b.data, a]);
  return {
    ...b,
    data: S,
    isFetching: b.isFetching || g,
    isRefetching: b.isRefetching || g,
    refetchSkipCache: y
  };
}
function n4I(t, e) {
  const n = I7b(23),
    i = liu(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId;
  let l;
  n[0] !== e ? (l = jFI(e), n[0] = e, n[1] = l) : l = n[1];
  const c = l;
  let u;
  n[2] !== a || n[3] !== c || n[4] !== o ? (u = rd.slackConversationsByIds(a, o, c), n[2] = a, n[3] = c, n[4] = o, n[5] = u) : u = n[5];
  let d;
  n[6] !== r || n[7] !== c ? (d = async S => {
    const {
      signal: k
    } = S;
    return await (await r.dashboardClient()).getSlackConversationsByIds(new pJr({
      conversationIds: [...c]
    }), {
      signal: k
    });
  }, n[6] = r, n[7] = c, n[8] = d) : d = n[8];
  let h;
  n[9] !== s || n[10] !== a || n[11] !== c.length ? (h = c.length > 0 && s.isAuthenticated() && a !== "", n[9] = s, n[10] = a, n[11] = c.length, n[12] = h) : h = n[12];
  let p;
  n[13] === Symbol.for("react.memo_cache_sentinel") ? (p = rS(2), n[13] = p) : p = n[13];
  let f;
  n[14] !== u || n[15] !== d || n[16] !== h ? (f = {
    queryKey: u,
    queryFn: d,
    enabled: h,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: p
  }, n[14] = u, n[15] = d, n[16] = h, n[17] = f) : f = n[17];
  const g = em(f),
    _ = g.data?.conversations ?? QFI,
    b = g.error ?? null;
  let y;
  return n[18] !== g.isFetching || n[19] !== g.isLoading || n[20] !== _ || n[21] !== b ? (y = {
    conversations: _,
    isLoading: g.isLoading,
    isFetching: g.isFetching,
    error: b
  }, n[18] = g.isFetching, n[19] = g.isLoading, n[20] = _, n[21] = b, n[22] = y) : y = n[22], y;
}
function R7b(t, e) {
  const n = I7b(9);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i,
    s = liu(),
    o = diu(t, r),
    a = o.data?.conversations;
  let l;
  n[2] !== a ? (l = a ?? [], n[2] = a, n[3] = l) : l = n[3];
  let c;
  n[4] !== l ? (c = l.map(uiu), n[4] = l, n[5] = c) : c = n[5];
  const u = c,
    d = o.data?.hasSlackAuth ?? s.integrationAuth.hasSlackAuth;
  let h;
  return n[6] !== u || n[7] !== d ? (h = {
    conversations: u,
    hasSlackAuth: d
  }, n[6] = u, n[7] = d, n[8] = h) : h = n[8], h;
}
function P7b(t) {
  const e = BFI(4),
    {
      data: n
    } = diu(t);
  n?.conversations;
  let i;
  e[0] !== n?.conversations ? (i = n?.conversations ?? [], e[0] = n?.conversations, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = UFI(i), e[2] = i, e[3] = r) : r = e[3], r;
}
E();
import { c as i4I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AutomationRunSummaryDialog as r4I } from "./workbench.anysphere-ui-automations.js";
import { jsx as M7b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function D7b(t) {
  const e = i4I(15),
    {
      runVm: n,
      automationId: i,
      slackChannelNames: r,
      navigate: s,
      openExternalHref: o,
      onClose: a,
      retry: l
    } = t;
  let c;
  e[0] !== o ? (c = s4I(o), e[0] = o, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== i || e[3] !== s ? (d = () => {
    i !== "" && s({
      kind: "edit",
      automationId: i
    });
  }, e[2] = i, e[3] = s, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== i || e[6] !== h ? (p = i === "" ? null : {
    label: "View Automation",
    onClick: h
  }, e[5] = i, e[6] = h, e[7] = p) : p = e[7];
  const f = p;
  let g;
  return e[8] !== u || e[9] !== a || e[10] !== l || e[11] !== n || e[12] !== r || e[13] !== f ? (g = M7b(r4I, {
    LinkComponent: u,
    onClose: a,
    retry: l,
    runVm: n,
    slackChannelNames: r,
    viewLink: f
  }), e[8] = u, e[9] = a, e[10] = l, e[11] = n, e[12] = r, e[13] = f, e[14] = g) : g = e[14], g;
}
function s4I(t) {
  return function ({
    href: n,
    className: i,
    children: r
  }) {
    return M7b("a", {
      className: i,
      href: n,
      onClick: s => {
        s.preventDefault(), t(n);
      },
      children: r
    });
  };
}
E(), bi(), YTe(), YAc();
import { filterRunsForVisibleWorkflows as o4I, useRunHistoryColumns as a4I, useRunSummary as l4I } from "./workbench.anysphere-ui-automations.js";
import { filterRuns as c4I } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsGate as u4I, useAutomationsRuntime as d4I } from "./workbench.anysphere-ui-automations.js";
import { useCallback as RNt, useMemo as PNt, useRef as h4I, useState as MNt } from "./react-runtime/react/esm-index-production.js";
var p4I = 300,
  DJs = 25;
function N7b(t) {
  const {
      navigate: e,
      onAutomationRunOpened: n,
      source: i,
      visibleWorkflowUuids: r,
      resolveWorkflowName: s,
      buildReturnView: o,
      extraPageResetDeps: a,
      slackChannelNames: l,
      showTriggerColumn: c,
      modalWorkflowName: u
    } = t,
    d = d4I(),
    h = d.useCancelAutomationRun(),
    p = d.useRetryAutomationRun(),
    f = u4I("automations_retry_button"),
    [g, _] = MNt(""),
    [b, y] = MNt(""),
    S = h4I(""),
    [k, w] = MNt([]),
    [T, I] = MNt([]),
    [A, P] = MNt([]),
    [M, N] = MNt(1),
    [O, U] = MNt(null),
    j = Mye(p4I),
    $ = RNt(Fe => {
      if (_(Fe), S.current === Fe) {
        j.cancel();
        return;
      }
      j.trigger(() => {
        S.current = Fe, y(Fe);
      }).catch(Sr);
    }, [j]),
    H = PNt(() => {
      const Fe = [...i.rawRunsWithWorkflow],
        we = r === void 0 ? Fe : o4I(Fe, r);
      return s === void 0 ? we : we.map($e => ({
        ...$e,
        workflowName: s($e)
      }));
    }, [s, i.rawRunsWithWorkflow, r]),
    W = PNt(() => ({
      triggerTypes: k,
      actionFilters: T,
      runStatuses: A,
      searchQuery: b
    }), [T, b, A, k]),
    z = PNt(() => H.map(Fe => Fe.runVm), [H]),
    K = PNt(() => {
      const Fe = new Map();
      for (const we of H) Fe.set(we.runVm.uuid, we.workflowName);
      return Fe;
    }, [H]),
    G = PNt(() => {
      const Fe = c4I(z, W, K),
        we = new Set();
      for (const $e of Fe) we.add($e.uuid);
      return H.filter($e => we.has($e.runVm.uuid));
    }, [z, H, W, K]),
    Y = k.length > 0 || T.length > 0 || A.length > 0 || b !== "",
    Q = l4I({
      filteredRuns: G,
      isFullyLoaded: i.isFullyLoaded
    }),
    X = i.serverSummary.windows,
    ee = Q.windows,
    te = PNt(() => Y ? ee.map(Fe => ({
      key: Fe.key,
      succeeded: Fe.succeeded ?? 0,
      failed: Fe.failed ?? 0
    })) : X, [ee, Y, X]),
    ie = Y ? !i.isFullyLoaded : i.serverSummary.isLoading,
    re = te.find(Fe => Fe.key === "24h"),
    se = te.find(Fe => Fe.key === "7d"),
    oe = JSON.stringify(a ?? []),
    [le, ce] = MNt({
      debouncedSearchQuery: b,
      triggerTypes: k,
      actionFilters: T,
      runStatuses: A,
      resetDepsKey: oe
    }),
    ae = le.debouncedSearchQuery !== b || le.triggerTypes !== k || le.actionFilters !== T || le.runStatuses !== A || le.resetDepsKey !== oe;
  ae && ce({
    debouncedSearchQuery: b,
    triggerTypes: k,
    actionFilters: T,
    runStatuses: A,
    resetDepsKey: oe
  });
  const de = Math.max(1, Math.ceil(G.length / DJs)),
    ue = ae ? 1 : Math.min(M, de);
  ue !== M && N(ue);
  const pe = PNt(() => {
      const Fe = (ue - 1) * DJs;
      return G.slice(Fe, Fe + DJs).map(we => ({
        id: we.runVm.uuid,
        runVm: we.runVm,
        workflowName: we.workflowName,
        workflowUuid: we.workflowUuid
      }));
    }, [ue, G]),
    me = $yT({
      onFailedRun: U,
      onOpenedRun: n
    }),
    fe = jyT({
      onOpenedRun: n
    }),
    be = RNt(Fe => {
      me(Fe.runVm, {
        returnView: o(),
        workflowName: Fe.workflowName,
        workflowUuid: Fe.workflowUuid,
        runLabel: Fe.workflowName || "Run"
      });
    }, [o, me]),
    ge = RNt(Fe => {
      Fe.workflowUuid !== "" && e({
        kind: "edit",
        automationId: Fe.workflowUuid
      });
    }, [e]),
    _e = RNt(Fe => {
      h.mutate(Fe.runVm.backgroundComposerId);
    }, [h]),
    Ee = d.toast,
    ye = RNt(async Fe => {
      if (p.isPending) return !1;
      let we;
      try {
        we = (await p.mutateAsync(Fe.runVm.uuid)).backgroundComposerId;
      } catch (Le) {
        const qe = Le instanceof Error ? Le.message : "Failed to retry automation run";
        return Ee.error(qe), !1;
      }
      return (await fe(we, {
        returnView: o(),
        workflowName: Fe.workflowName,
        workflowUuid: Fe.workflowUuid,
        runLabel: Fe.workflowName || "Run"
      })) || Ee.success("Retry started. Check the run history for the new run."), !0;
    }, [p, fe, o, Ee]),
    Te = RNt(Fe => {
      ye(Fe);
    }, [ye]),
    Ce = a4I({
      onSelectRun: be,
      onEditAutomation: ge,
      onCancel: _e,
      onRetry: f ? Te : void 0,
      slackChannelNames: l,
      showTriggerColumn: c
    }),
    De = RNt(() => {
      w([]), I([]), P([]);
    }, []),
    Re = RNt(() => U(null), []),
    Me = PNt(() => {
      if (!f || O === null) return null;
      const Fe = O;
      return {
        onClick: async () => {
          (await ye({
            id: Fe.uuid,
            runVm: Fe,
            workflowName: u(Fe),
            workflowUuid: Fe.automationId
          })) && U(null);
        },
        isPending: p.isPending
      };
    }, [O, ye, u, f, p.isPending]);
  return {
    columns: Ce,
    tableData: pe,
    pagination: {
      currentPage: ue,
      totalPages: de,
      pageSize: DJs,
      totalItems: G.length,
      onPageChange: N
    },
    filters: {
      localSearchQuery: g,
      setLocalSearchQuery: $,
      triggerTypes: k,
      setTriggerTypes: w,
      actionFilters: T,
      setActionFilters: I,
      runStatuses: A,
      setRunStatuses: P,
      clearAll: De
    },
    summary: {
      last24h: re,
      last7d: se,
      isLoading: ie
    },
    isRunsLoading: i.isRunsLoading,
    allRunsFlatCount: z.length,
    handleSelectRun: be,
    retryButtonEnabled: f,
    retryRunIsPending: p.isPending,
    failedRun: O,
    clearFailedRun: Re,
    modalRetryProps: Me
  };
}
kc();
import { jsx as Cq, Fragment as L7b, jsxs as DNt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m4I({
  workspace: t,
  navigate: e,
  initialRunFilter: n = "all",
  automationId: i,
  onAutomationRunOpened: r
}) {
  const s = MFI(),
    o = Qe(ts),
    a = ji(t, oc),
    l = ji(t, Zr),
    c = Qe(r0),
    u = o.getTeamId();
  aiu(() => l.trackEvent("glass.automations.run_history.page_viewed", {
    page_context: "all_runs",
    ...(i !== void 0 ? {
      automation_id: i
    } : {})
  }));
  const d = P7b(t),
    h = nHn(ae => {
      a.open(st.parse(ae), {
        openExternal: !0
      });
    }, [a]),
    [p, f] = C7b(n),
    [g, _] = C7b(i ?? null),
    {
      data: b,
      isLoading: y
    } = s.useAutomationViews({
      teamId: u
    }),
    S = iHn(() => (b ?? []).filter(ae => !(ae.access === "full" && ae.hidden === !0)), [b]),
    k = s.useRunViewModels({
      automationId: g ?? void 0,
      teamId: u,
      ownerOnly: p === "mine",
      enabled: !y
    }),
    w = s.useRunSummary({
      automationId: g ?? void 0,
      teamId: u,
      ownerOnly: p === "mine"
    }),
    T = iHn(() => {
      const ae = new Map();
      for (const de of S) ae.set(de.automationId, de.name);
      return ae;
    }, [S]),
    I = iHn(() => {
      const ae = new Set();
      for (const de of S) ae.add(de.automationId);
      return ae;
    }, [S]),
    A = iHn(() => {
      const ae = s.user.numericId;
      if (ae === void 0) return new Set();
      const de = new Set();
      for (const ue of S) ue.access === "full" && ue.ownerUserId === ae && de.add(ue.automationId);
      return de;
    }, [S, s.user.numericId]),
    P = iHn(() => {
      const ae = new Set(),
        de = [];
      for (const ue of S) ae.has(ue.automationId) || (ae.add(ue.automationId), de.push({
        id: ue.automationId,
        name: ue.name
      }));
      return de.sort((ue, pe) => (ue.name || "").localeCompare(pe.name || ""));
    }, [S]),
    M = iHn(() => p === "mine" ? P.filter(ae => A.has(ae.id)) : P, [A, p, P]),
    N = nHn(() => ({
      kind: "all-runs",
      automationId: g ?? void 0,
      runFilter: p
    }), [g, p]),
    O = nHn(ae => T.get(ae.workflowUuid) ?? ae.workflowName, [T]),
    U = nHn(ae => T.get(ae.automationId) ?? "", [T]),
    j = N7b({
      navigate: e,
      onAutomationRunOpened: r,
      source: {
        rawRunsWithWorkflow: k.runsWithWorkflow,
        isFullyLoaded: k.isFullyLoaded,
        isRunsLoading: k.isLoading,
        serverSummary: w
      },
      visibleWorkflowUuids: I,
      resolveWorkflowName: O,
      buildReturnView: N,
      extraPageResetDeps: [g, p],
      slackChannelNames: d,
      showTriggerColumn: !1,
      modalWorkflowName: U
    }),
    {
      localSearchQuery: $,
      setLocalSearchQuery: H,
      actionFilters: W,
      setActionFilters: z,
      runStatuses: K,
      setRunStatuses: G,
      triggerTypes: Y,
      setTriggerTypes: Q,
      clearAll: X
    } = j.filters,
    ee = H,
    te = z,
    ie = G,
    re = Q,
    se = j.clearFailedRun,
    oe = nHn(() => {
      _(null), X();
    }, [X]),
    le = nHn(ae => Cq(MJs, {
      ...ae,
      navigate: e,
      prettyDialogService: c
    }), [e, c]),
    ce = j.allRunsFlatCount === 0 ? Cq("span", {
      className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
      children: "No Runs Yet"
    }) : DNt(L7b, {
      children: [Cq("span", {
        className: "glass-19aaqeu glass-11wthnw glass-20ajya glass-1ja60sm",
        children: "No Results"
      }), Cq("span", {
        className: "glass-4b2ntj glass-11wthnw glass-1ja60sm",
        children: "Try different filters"
      })]
    });
  return DNt(L7b, {
    children: [Cq(AFI, {
      children: Cq(kVt, {
        LinkComponent: le,
        currentLabel: "Runs",
        onRootClick: ae => {
          ae.preventDefault(), e("list");
        }
      })
    }), Cq("div", {
      className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
      children: Cq("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
        children: DNt("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
          children: [Cq(UTn, {
            title: "Runs"
          }), DNt("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
            children: [DNt("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn glass-yab65l glass-1yxiud8",
              children: [Cq("div", {
                className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-5cdhqx",
                children: Cq(lC.Root, {
                  onValueChange: f,
                  size: "lg",
                  value: p,
                  children: DNt(lC.List, {
                    "aria-label": "Run ownership",
                    children: [Cq(lC.Item, {
                      value: "mine",
                      children: "Mine"
                    }), Cq(lC.Item, {
                      value: "all",
                      children: "Team"
                    })]
                  })
                })
              }), DNt("div", {
                className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
                children: [Cq(xFI, {
                  onSearchChange: ee,
                  placeholder: "Search runs...",
                  searchQuery: $
                }), Cq(PFI, {
                  actionFilters: W,
                  agents: M,
                  onActionFiltersChange: te,
                  onAgentChange: _,
                  onClearAll: oe,
                  onRunStatusesChange: ie,
                  onTriggerTypesChange: re,
                  runStatuses: K,
                  selectedAgentId: g,
                  triggerTypes: Y
                })]
              })]
            }), DNt("div", {
              className: "glass-rvj5dj glass-11klgcs glass-bgc89n glass-jc20aj glass-1oot3zn",
              children: [Cq(PJs, {
                label: "Successful \xB7 24h",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last24h?.succeeded ?? 0).toLocaleString()
              }), Cq(PJs, {
                label: "Failed \xB7 24h",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last24h?.failed ?? 0).toLocaleString()
              }), Cq(PJs, {
                label: "Successful \xB7 7d",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last7d?.succeeded ?? 0).toLocaleString()
              }), Cq(PJs, {
                label: "Failed \xB7 7d",
                children: j.summary.isLoading ? "\u2014" : (j.summary.last7d?.failed ?? 0).toLocaleString()
              })]
            }), Cq(RFI, {
              ariaLabel: "Run history",
              columns: j.columns,
              data: j.tableData,
              emptyState: ce,
              isLoading: j.isRunsLoading,
              onRowClick: j.handleSelectRun,
              pagination: j.pagination
            })]
          })]
        })
      })
    }), j.failedRun !== null && Cq(D7b, {
      automationId: j.failedRun.automationId,
      navigate: e,
      onClose: se,
      openExternalHref: h,
      retry: j.modalRetryProps,
      runVm: j.failedRun,
      slackChannelNames: d
    })]
  });
}
E(), Rt(), Sn(), OE(), Ss();
import { AutomationsCompactSearchInput as f4I } from "./workbench.anysphere-ui-automations.js";
import { RunHistoryTable as g4I, RunsFilterDropdown as v4I } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsGate as _4I, useAutomationsRuntime as b4I } from "./workbench.anysphere-ui-automations.js";
import { persistedWorkflowHasBlockingEnableIssues as y4I } from "./workbench.anysphere-ui-automations.js";
import { setPendingEnableRequest as S4I } from "./workbench.anysphere-ui-automations.js";
import { getAutomationPermissions as k4I } from "./workbench.anysphere-ui-automations.js";
import { useCallback as Bmt, useMemo as w4I, useState as C4I } from "./react-runtime/react/esm-index-production.js";
Nc(), E(), lp();
import { c as T4I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { StickyToolbar as E4I } from "./workbench.anysphere-ui-automations.js";
import { jsx as I4I } from "./react-runtime/react/esm-jsx-runtime-production.js";
var O7b = {
  content: {
    kLKAdn: "glass-5qhfrr",
    $$css: !0
  },
  toolbar: {
    kWkggS: "glass-7jvje7",
    kt9PQ7: "glass-so031l",
    kfdmCh: "glass-1q0q8m5",
    kL6WhQ: "glass-17fyfba",
    kGVxlE: "glass-r7dp0k",
    k1ekBW: "glass-fagghw",
    kIyJzY: "glass-1mq3mr6",
    kAMwcw: "glass-wji4o3",
    kIr0Dl: "glass-1ahifba",
    $$css: !0
  }
};
function NJs(t) {
  const e = T4I(8);
  let n;
  e[0] !== t.contentStyle ? (n = [t.contentStyle, O7b.content], e[0] = t.contentStyle, e[1] = n) : n = e[1];
  let i;
  e[2] !== t.toolbarStyle ? (i = [t.toolbarStyle, O7b.toolbar], e[2] = t.toolbarStyle, e[3] = i) : i = e[3];
  let r;
  return e[4] !== t || e[5] !== n || e[6] !== i ? (r = I4I(t5k, {
    ...t,
    ToolbarComponent: E4I,
    contentStyle: n,
    toolbarStyle: i
  }), e[4] = t, e[5] = n, e[6] = i, e[7] = r) : r = e[7], r;
}
E(), xh(), AP();
import { c as x4I } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var F7b = class extends Error {
  constructor(t, e) {
    super(t), this.name = "AutomationApiError", this.status = e;
  }
};
fk(), E(), aI(), Hm(), Rs(), Nc();
import { c as B7b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as hiu } from "./react-runtime/react/esm-index-production.js";
E(), aI();
var A4I = "Privacy Mode (Legacy)";
function R4I(t) {
  return t === uu.NO_STORAGE;
}
function U7b(t) {
  return P4I(t).includes(A4I);
}
function P4I(t) {
  if (t instanceof Error) return t.message;
  if (typeof t == "string") return t;
  if (t !== null && typeof t == "object") {
    if ("rawMessage" in t && typeof t.rawMessage == "string") return t.rawMessage;
    if ("message" in t && typeof t.message == "string") return t.message;
  }
  return String(t);
}
E();
var j7b = new WeakMap();
function piu(t) {
  for (const e of t.listeners) e();
}
function $7b(t, e) {
  e.fetchGeneration += 1;
  const n = e.fetchGeneration;
  if (!t.isAuthenticated()) {
    e.isLoading && (e.isLoading = !1, piu(e));
    return;
  }
  e.isLoading = !0, piu(e), t.awaitInitialPrivacyModeFetch().finally(() => {
    n === e.fetchGeneration && (e.isLoading = !1, piu(e));
  });
}
function M4I(t, e) {
  if (e.authListenersInstalled) return;
  e.authListenersInstalled = !0;
  const n = () => {
    $7b(t, e);
  };
  t.addLoginChangedListener(n), e.teamIdsListenerDisposable = t.onDidChangeTeamIds(n);
}
function H7b(t) {
  let e = j7b.get(t);
  return e === void 0 && (e = {
    isLoading: t.isAuthenticated(),
    listeners: new Set(),
    fetchGeneration: 0,
    authListenersInstalled: !1,
    teamIdsListenerDisposable: void 0
  }, j7b.set(t, e), M4I(t, e), $7b(t, e)), e;
}
function D4I(t, e) {
  const n = H7b(t);
  return n.listeners.add(e), () => {
    n.listeners.delete(e);
  };
}
function N4I(t) {
  return H7b(t).isLoading;
}
function miu() {
  const t = B7b(15),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = d => D4I(e, d), t[0] = e, t[1] = n) : n = t[1];
  let i;
  t[2] !== e ? (i = () => N4I(e), t[2] = e, t[3] = i) : i = t[3];
  const r = hiu(n, i, O4I);
  let s;
  t[4] !== e ? (s = d => {
    const h = e.onDidPotentiallyChangePrivacyMode(() => d());
    return () => h.dispose();
  }, t[4] = e, t[5] = s) : s = t[5];
  let o;
  t[6] !== e ? (o = () => e.granularPrivacyModeRawEnum(), t[6] = e, t[7] = o) : o = t[7];
  const a = hiu(s, o, L4I);
  let l;
  t[8] !== r || t[9] !== a ? (l = !r && R4I(a), t[8] = r, t[9] = a, t[10] = l) : l = t[10];
  const c = l;
  let u;
  return t[11] !== c || t[12] !== r || t[13] !== a ? (u = {
    isPrivacyModeLoading: r,
    isLegacyPrivacyMode: c,
    privacyMode: a
  }, t[11] = c, t[12] = r, t[13] = a, t[14] = u) : u = t[14], u;
}
function L4I() {
  return uu.UNSPECIFIED;
}
function O4I() {
  return !0;
}
function W7b() {
  const t = B7b(4),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = o => (e.addSubscriptionChangedListener(o), e.addSubscriptionStatusChangedListener(o), e.addLoginChangedListener(o), () => {
    e.removeSubscriptionChangedListener(o), e.removeSubscriptionStatusChangedListener(o), e.removeLoginChangedListener(o);
  }), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => {
    if (!e.isAuthenticated()) return !1;
    const o = e.membershipType();
    return o === Ur.FREE || o === Ur.FREE_TRIAL;
  }, t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return hiu(i, s, s);
}
function rHn() {
  const t = W7b(),
    {
      isPrivacyModeLoading: e,
      isLegacyPrivacyMode: n
    } = miu();
  return !t && !e && !n;
}
E(), jc(), Nc();
import { c as F4I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function g9(t) {
  const e = F4I(2),
    n = ji(t, Ql);
  let i;
  return e[0] !== n ? (i = () => n.automationsClient(), e[0] = n, e[1] = i) : i = e[1], i;
}
function fiu(t, e, n) {
  const i = x4I(9),
    r = g9(t),
    s = rHn();
  let o;
  i[0] !== e ? (o = rd.detail(e ?? ""), i[0] = e, i[1] = o) : o = i[1];
  let a;
  i[2] !== e || i[3] !== r ? (a = async u => {
    const {
      signal: d
    } = u;
    if (e === void 0 || e === "") throw new F7b("Automation not found", 404);
    const p = await (await r()).getAutomation(new zAn({
      automationId: e
    }), {
      signal: d
    });
    switch (p.result.case) {
      case "workflow":
        return {
          kind: "full",
          workflow: p.result.value
        };
      case "restrictedSummary":
        return {
          kind: "restricted",
          summary: {
            automationId: p.result.value.automationId,
            name: p.result.value.name,
            enabled: p.result.value.enabled,
            ownerName: p.result.value.ownerName
          }
        };
      default:
        throw new F7b("Automation not found", 404);
    }
  }, i[2] = e, i[3] = r, i[4] = a) : a = i[4];
  const l = s && (n?.enabled ?? !0) && e !== void 0 && e !== "";
  let c;
  return i[5] !== o || i[6] !== a || i[7] !== l ? (c = {
    queryKey: o,
    queryFn: a,
    enabled: l,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: !1
  }, i[5] = o, i[6] = a, i[7] = l, i[8] = c) : c = i[8], em(c);
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as B4I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as U4I } from "./workbench.anysphere-ui-automations.js";
function yZi(t) {
  const e = B4I(19),
    n = U4I(),
    i = Qe(Ql),
    r = Qe(ts),
    s = n.user.authId,
    o = t.teamId === null || t.teamId === void 0 ? void 0 : t.teamId;
  let a;
  e[0] !== s || e[1] !== o ? (a = rd.teamBackgroundAgentSettings(s, o), e[0] = s, e[1] = o, e[2] = a) : a = e[2];
  let l;
  e[3] !== i || e[4] !== o ? (l = async g => {
    const {
      signal: _
    } = g;
    if (o === void 0) return null;
    const S = (await (await i.dashboardClient()).getTeamBackgroundAgentSettings(new dJr({
      teamId: o
    }), {
      signal: _
    })).settings;
    return S === void 0 ? null : {
      allowPrivateWorkers: S.allowPrivateWorkers,
      requirePrivateWorkers: S.requirePrivateWorkers,
      enableAutomations: S.enableAutomations,
      defaultAutomationScope: S.automationDefaultVisibility === gZr.PRIVATE ? "private" : S.automationDefaultVisibility === gZr.EDITABLE ? "team_editable_user" : "team_visible"
    };
  }, e[3] = i, e[4] = o, e[5] = l) : l = e[5];
  let c;
  e[6] !== r || e[7] !== s || e[8] !== t.enabled || e[9] !== o ? (c = t.enabled && o !== void 0 && r.isAuthenticated() && s !== "", e[6] = r, e[7] = s, e[8] = t.enabled, e[9] = o, e[10] = c) : c = e[10];
  let u;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[11] = u) : u = e[11];
  let d;
  e[12] !== a || e[13] !== l || e[14] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, e[12] = a, e[13] = l, e[14] = c, e[15] = d) : d = e[15];
  const h = em(d),
    p = h.data ?? null;
  let f;
  return e[16] !== h.isLoading || e[17] !== p ? (f = {
    data: p,
    isLoading: h.isLoading
  }, e[16] = h.isLoading, e[17] = p, e[18] = f) : f = e[18], f;
}
kc();
import { jsx as IK, jsxs as NNt, Fragment as G7b } from "./react-runtime/react/esm-jsx-runtime-production.js";