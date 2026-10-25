function FjI(t) {
  return {
    code: MjI(t.code),
    title: t.title,
    message: t.message,
    ...(t.ctaLabel !== void 0 ? {
      ctaLabel: t.ctaLabel
    } : {}),
    ...(t.ctaPath !== void 0 ? {
      ctaPath: t.ctaPath
    } : {})
  };
}
function BjI(t) {
  return t.canRetry ? {
    kind: "eligible"
  } : {
    kind: "ineligible",
    reason: NjI(t.retryIneligibleReasonCode),
    ...(t.retryIneligibleReason !== void 0 ? {
      legacyReason: t.retryIneligibleReason
    } : {})
  };
}
function UjI(t) {
  const e = t.skipReason;
  if (!(e === void 0 || e === "")) return e.startsWith("mirror_echo_not_primary_forge") ? {
    kind: "mirrorEchoNotPrimaryForge",
    rawReason: e
  } : {
    kind: "other",
    rawReason: e
  };
}
function jjI(t) {
  const e = {
      uuid: t.uuid,
      automationId: t.automationId,
      backgroundComposerId: t.backgroundComposerId,
      createdAtSeconds: Number(t.createdAt),
      updatedAtSeconds: Number(t.updatedAt),
      ...(t.completedAt !== void 0 ? {
        completedAtSeconds: Number(t.completedAt)
      } : {}),
      triggers: (t.triggerMetadata?.entries ?? []).map(LjI),
      actions: (t.platformActions?.actions ?? []).map(OjI)
    },
    n = EjI(t.status);
  switch (n) {
    case "running":
    case "succeeded":
      return {
        ...e,
        status: n
      };
    case "failed":
      {
        const i = t.failureDetails !== void 0 ? FjI(t.failureDetails) : void 0;
        return {
          ...e,
          status: n,
          errorMessage: t.errorMessage,
          ...(i !== void 0 ? {
            failureDetails: i
          } : {}),
          retry: BjI(t)
        };
      }
    case "skipped":
      {
        const i = UjI(t);
        return {
          ...e,
          status: n,
          ...(i !== void 0 ? {
            skipReason: i
          } : {})
        };
      }
    default:
      return n;
  }
}
var $jI = 50,
  NUb = 2e3,
  HjI = 3e4,
  WjI = 10;
function GjI(t) {
  return t <= WjI ? HjI : !1;
}
function qjI(t, e) {
  const n = DUb(15),
    i = g9(t),
    r = e.runKind ?? qVt.EXECUTION_RUNS,
    s = e.automationId,
    o = s === void 0 && e.ownerOnly === !0,
    a = rHn();
  let l;
  n[0] !== s || n[1] !== e.teamId || n[2] !== o || n[3] !== r ? (l = rd.allRunsScope({
    automationId: s,
    teamId: s === void 0 ? e.teamId : void 0,
    runKind: Number(r),
    ownerOnly: o
  }), n[0] = s, n[1] = e.teamId, n[2] = o, n[3] = r, n[4] = l) : l = n[4];
  let c;
  n[5] !== s || n[6] !== i || n[7] !== e.teamId || n[8] !== o || n[9] !== r ? (c = async h => {
    const {
        pageParam: p,
        signal: f
      } = h,
      _ = await (await i()).listAllRuns(new Ecl({
        ...(s !== void 0 ? {
          automationId: s
        } : {}),
        ...(s === void 0 && e.teamId !== void 0 ? {
          teamId: e.teamId
        } : {}),
        ...(o ? {
          ownerOnly: !0
        } : {}),
        limit: $jI,
        runKind: r,
        ...(p !== void 0 && p !== "" ? {
          cursor: p
        } : {})
      }), {
        signal: f
      });
    return {
      runs: _.runs.map(KjI),
      nextCursor: _.nextCursor !== void 0 && _.nextCursor !== "" ? _.nextCursor : void 0
    };
  }, n[5] = s, n[6] = i, n[7] = e.teamId, n[8] = o, n[9] = r, n[10] = c) : c = n[10];
  const u = a && (e.enabled ?? !0);
  let d;
  return n[11] !== l || n[12] !== c || n[13] !== u ? (d = {
    queryKey: l,
    queryFn: c,
    getNextPageParam: VjI,
    initialPageParam: void 0,
    enabled: u,
    staleTime: 1e4,
    refetchInterval: zjI,
    refetchIntervalInBackground: !1,
    refetchOnWindowFocus: !0
  }, n[11] = l, n[12] = c, n[13] = u, n[14] = d) : d = n[14], wCs(d);
}
function zjI(t) {
  return GjI(t.state.data?.pages.length ?? 0);
}
function VjI(t) {
  return t.nextCursor;
}
function KjI(t) {
  return {
    runVm: jjI(t),
    workflowName: "Untitled Agent",
    workflowUuid: t.automationId
  };
}
function YjI(t, e) {
  const n = DUb(22),
    i = e.runKind ?? qVt.EXECUTION_RUNS;
  let r;
  n[0] !== e.automationId || n[1] !== e.enabled || n[2] !== e.ownerOnly || n[3] !== e.teamId || n[4] !== i ? (r = {
    automationId: e.automationId,
    teamId: e.teamId,
    ownerOnly: e.ownerOnly,
    runKind: i,
    enabled: e.enabled
  }, n[0] = e.automationId, n[1] = e.enabled, n[2] = e.ownerOnly, n[3] = e.teamId, n[4] = i, n[5] = r) : r = n[5];
  const s = qjI(t, r),
    {
      data: o,
      hasNextPage: a,
      isFetchingNextPage: l,
      fetchNextPage: c,
      isLoading: u,
      refetch: d
    } = s;
  let h;
  n[6] !== o?.pages ? (h = o?.pages.flatMap(XjI) ?? [], n[6] = o?.pages, n[7] = h) : h = n[7];
  const p = h,
    f = p.length;
  let g, _;
  n[8] !== c || n[9] !== a || n[10] !== l || n[11] !== f ? (g = () => {
    a && !l && f < NUb && c();
  }, _ = [a, l, c, f], n[8] = c, n[9] = a, n[10] = l, n[11] = f, n[12] = g, n[13] = _) : (g = n[12], _ = n[13]), CjI(g, _);
  const b = f >= NUb && a === !0,
    y = o !== void 0 && (a !== !0 || b) && !l;
  let S;
  n[14] !== d ? (S = () => d(), n[14] = d, n[15] = S) : S = n[15];
  let k;
  return n[16] !== b || n[17] !== y || n[18] !== u || n[19] !== p || n[20] !== S ? (k = {
    runsWithWorkflow: p,
    isFullyLoaded: y,
    budgetReached: b,
    isLoading: u,
    refetch: S
  }, n[16] = b, n[17] = y, n[18] = u, n[19] = p, n[20] = S, n[21] = k) : k = n[21], k;
}
function XjI(t) {
  return t.runs;
}
E(), xh(), AP(), fk();
import { c as QjI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZjI(t) {
  const e = QjI(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => await (await n()).cancelAllAutomationRuns(new Ocl({
    automationId: a
  })), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = (a, l) => {
    i.invalidateQueries({
      queryKey: rd.allRuns()
    }), i.invalidateQueries({
      queryKey: rd.runSummary({
        automationId: l
      })
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP(), fk();
import { c as JjI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function e$I(t) {
  const e = JjI(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => await (await n()).cancelAutomationRun(new Lcl({
    backgroundComposerId: a
  })), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: rd.allRuns()
    }), i.invalidateQueries({
      queryKey: [...rd.all, "runSummary"]
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP(), fk(), iDt();
import { c as t$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function n$I(t) {
  const e = t$I(8),
    n = g9(t),
    i = o0(),
    {
      creationSource: r
    } = TXe();
  let s;
  e[0] !== r || e[1] !== n ? (s = async l => {
    const u = await (await n()).createWorkflowFromTemplate(new Hcl({
      templateId: l.templateId,
      name: l.name,
      description: l.description,
      inputValues: new Ucl({
        values: l.inputValues
      }),
      creationSource: l.creationSource ?? r
    }));
    if (u.workflow === void 0) throw new Error("Failed to create automation from template");
    return u.workflow;
  }, e[0] = r, e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = l => {
    const c = new y4e({
      workflow: l
    });
    i.setQueriesData({
      queryKey: rd.lists()
    }, u => u !== void 0 ? [...u, c] : u), i.invalidateQueries({
      queryKey: rd.lists()
    });
  }, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, e[5] = s, e[6] = o, e[7] = a) : a = e[7], _T(a);
}
E(), xh(), AP(), fk();
import { c as i$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function r$I(t) {
  const e = i$I(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n()).deleteAutomationMemory(new Rcl({
      automationId: a.automationId,
      file: a.file,
      expected: a.version === null ? {
        case: "expectMissing",
        value: !0
      } : {
        case: "expectedVersion",
        value: a.version
      }
    }));
    return {
      conflict: c.conflict,
      content: c.content,
      version: c.version ?? null,
      files: c.files.map(s$I)
    };
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = (a, l) => {
    i.setQueryData(rd.memories(l.automationId), a.files), i.setQueryData(rd.memory({
      workflowUuid: l.automationId,
      file: l.file
    }), a.conflict ? {
      file: l.file,
      content: a.content,
      version: a.version
    } : null), i.invalidateQueries({
      queryKey: rd.memories(l.automationId)
    }), i.invalidateQueries({
      queryKey: rd.memory({
        workflowUuid: l.automationId,
        file: l.file
      })
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
function s$I(t) {
  return {
    file: t
  };
}
E(), xh(), AP(), pf(), fk();
import { c as o$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function a$I(t, e) {
  const n = o$I(12),
    i = g9(t),
    {
      automationId: r,
      file: s,
      enabled: o
    } = e;
  let a;
  n[0] !== r || n[1] !== s ? (a = rd.memory({
    workflowUuid: r ?? "",
    file: s ?? ""
  }), n[0] = r, n[1] = s, n[2] = a) : a = n[2];
  let l;
  n[3] !== r || n[4] !== s || n[5] !== i ? (l = async h => {
    const {
      signal: p
    } = h;
    if (r === null || s === null) return null;
    const g = await (await i()).getAutomationMemory(new xcl({
      automationId: r,
      file: s
    }), {
      signal: p
    });
    return {
      file: g.file,
      content: g.content,
      version: g.version ?? null
    };
  }, n[3] = r, n[4] = s, n[5] = i, n[6] = l) : l = n[6];
  const c = o && r !== null && s !== null;
  let u;
  n[7] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), n[7] = u) : u = n[7];
  let d;
  return n[8] !== a || n[9] !== l || n[10] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 0,
    refetchOnWindowFocus: !1,
    retry: u
  }, n[8] = a, n[9] = l, n[10] = c, n[11] = d) : d = n[11], em(d);
}
E(), xh(), AP(), pf(), fk();
import { c as l$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function c$I(t, e, n) {
  const i = l$I(10),
    r = g9(t);
  let s;
  i[0] !== e ? (s = rd.memories(e ?? ""), i[0] = e, i[1] = s) : s = i[1];
  let o;
  i[2] !== e || i[3] !== r ? (o = async u => {
    const {
      signal: d
    } = u;
    return e === null ? [] : (await (await r()).listAutomationMemories(new Icl({
      automationId: e
    }), {
      signal: d
    })).files.map(u$I);
  }, i[2] = e, i[3] = r, i[4] = o) : o = i[4];
  const a = n && e !== null;
  let l;
  i[5] === Symbol.for("react.memo_cache_sentinel") ? (l = rS(2), i[5] = l) : l = i[5];
  let c;
  return i[6] !== s || i[7] !== o || i[8] !== a ? (c = {
    queryKey: s,
    queryFn: o,
    enabled: a,
    staleTime: 5e3,
    refetchOnWindowFocus: !0,
    retry: l
  }, i[6] = s, i[7] = o, i[8] = a, i[9] = c) : c = i[9], em(c);
}
function u$I(t) {
  return {
    file: t
  };
}
E(), xh(), pQt(), B3l(), j$(), qle(), jc(), pf(), Rs(), Nc(), fk();
import { c as d$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as h$I } from "./workbench.anysphere-ui-automations.js";
import { orderBranchNamesForQuery as p$I, resolvePinnedBranch as m$I, selectOriginBranches as f$I } from "./workbench.anysphere-ui-automations.js";
function g$I(t, e) {
  const n = d$I(31),
    i = h$I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId,
    l = e.owner,
    c = e.name;
  let u, d, h;
  n[0] !== a || n[1] !== c || n[2] !== e.searchQuery || n[3] !== l || n[4] !== o ? (u = e.searchQuery?.trim() ?? "", h = em, d = rd.originRepositoryBranches({
    authId: a,
    teamId: o,
    owner: l,
    name: c,
    search: u
  }), n[0] = a, n[1] = c, n[2] = e.searchQuery, n[3] = l, n[4] = o, n[5] = u, n[6] = d, n[7] = h) : (u = n[5], d = n[6], h = n[7]);
  let p;
  n[8] !== r || n[9] !== c || n[10] !== l || n[11] !== u ? (p = async I => {
    const {
        signal: A
      } = I,
      P = await r.originClient(),
      M = new Ic({
        org: l,
        name: c
      }),
      [N, O] = await Promise.all([P.getRepo(new Jxt({
        identifier: M
      }), {
        signal: A
      }), P.listRefs(new O3l({
        identifier: M,
        filter: LSs.BRANCHES,
        namesOnly: !0
      }), {
        signal: A
      })]),
      U = f$I(O.refs, N.repository?.defaultBranch || void 0),
      j = m$I(U.branches, U.defaultBranch),
      $ = u.toLowerCase(),
      H = $.length > 0 ? U.branches.filter(z => z.toLowerCase().includes($)) : U.branches;
    return {
      branches: p$I(H, $, j).map(z => ({
        name: z,
        isDefault: U.defaultBranch !== void 0 && U.defaultBranch !== "" && z === U.defaultBranch
      })),
      defaultBranch: U.defaultBranch,
      isEmptyRepo: U.branches.length === 0
    };
  }, n[8] = r, n[9] = c, n[10] = l, n[11] = u, n[12] = p) : p = n[12];
  let f;
  n[13] !== s || n[14] !== a || n[15] !== c || n[16] !== e.enabled || n[17] !== l ? (f = e.enabled !== !1 && l !== "" && c !== "" && s.isAuthenticated() && a !== "", n[13] = s, n[14] = a, n[15] = c, n[16] = e.enabled, n[17] = l, n[18] = f) : f = n[18];
  let g;
  n[19] === Symbol.for("react.memo_cache_sentinel") ? (g = rS(2), n[19] = g) : g = n[19];
  let _;
  n[20] !== d || n[21] !== p || n[22] !== f ? (_ = {
    queryKey: d,
    queryFn: p,
    enabled: f,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: g
  }, n[20] = d, n[21] = p, n[22] = f, n[23] = _) : _ = n[23];
  const b = h(_);
  let y;
  n[24] !== b.data?.branches ? (y = b.data?.branches ?? [], n[24] = b.data?.branches, n[25] = y) : y = n[25];
  const S = y,
    k = b.data?.defaultBranch,
    w = b.data?.isEmptyRepo ?? !1;
  let T;
  return n[26] !== S || n[27] !== b || n[28] !== k || n[29] !== w ? (T = {
    ...b,
    branches: S,
    defaultBranch: k,
    isEmptyRepo: w
  }, n[26] = S, n[27] = b, n[28] = k, n[29] = w, n[30] = T) : T = n[30], T;
}
E(), xh(), Hu(), jc(), pf(), Rs(), Nc(), fk();
import { c as v$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as _$I } from "./workbench.anysphere-ui-automations.js";
function b$I(t, e) {
  const n = v$I(32),
    i = _$I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId,
    l = e.repoUrl ?? "";
  let c, u, d, h;
  if (n[0] !== a || n[1] !== e.onlyUserBranches || n[2] !== e.searchQuery || n[3] !== l || n[4] !== o) {
    c = e.searchQuery?.trim() ?? "";
    const A = e.onlyUserBranches === !0;
    u = A && c === "", h = wCs, d = rd.repositoryBranches({
      authId: a,
      teamId: o,
      repoUrl: l,
      search: c,
      onlyUserBranches: A
    }), n[0] = a, n[1] = e.onlyUserBranches, n[2] = e.searchQuery, n[3] = l, n[4] = o, n[5] = c, n[6] = u, n[7] = d, n[8] = h;
  } else c = n[5], u = n[6], d = n[7], h = n[8];
  let p;
  n[9] !== r || n[10] !== l || n[11] !== c || n[12] !== u || n[13] !== o ? (p = async A => {
    const {
        pageParam: P,
        signal: M
      } = A,
      O = await (await r.backgroundComposerClient()).getRepositoryBranches(new gCi({
        repoUrl: l,
        page: P,
        ...(c !== "" ? {
          query: c
        } : {}),
        onlyUserBranches: u,
        ...(o !== void 0 ? {
          teamId: o
        } : {})
      }), {
        signal: M
      });
    return {
      branches: O.branches.map(k$I),
      hasMore: O.hasMore,
      page: P,
      isEmptyRepo: O.isEmptyRepo,
      bootstrapBranch: O.bootstrapBranch !== "" ? O.bootstrapBranch : void 0
    };
  }, n[9] = r, n[10] = l, n[11] = c, n[12] = u, n[13] = o, n[14] = p) : p = n[14];
  let f;
  n[15] !== s || n[16] !== a || n[17] !== e.enabled || n[18] !== l ? (f = e.enabled !== !1 && l !== "" && s.isAuthenticated() && a !== "", n[15] = s, n[16] = a, n[17] = e.enabled, n[18] = l, n[19] = f) : f = n[19];
  let g;
  n[20] === Symbol.for("react.memo_cache_sentinel") ? (g = rS(2), n[20] = g) : g = n[20];
  let _;
  n[21] !== d || n[22] !== p || n[23] !== f ? (_ = {
    queryKey: d,
    queryFn: p,
    initialPageParam: 1,
    getNextPageParam: S$I,
    enabled: f,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: g
  }, n[21] = d, n[22] = p, n[23] = f, n[24] = _) : _ = n[24];
  const b = h(_);
  let y;
  n[25] !== b.data?.pages ? (y = b.data?.pages.flatMap(y$I) ?? [], n[25] = b.data?.pages, n[26] = y) : y = n[26];
  const S = y,
    k = b.data?.pages[0],
    w = k?.isEmptyRepo ?? !1,
    T = k?.bootstrapBranch;
  let I;
  return n[27] !== T || n[28] !== S || n[29] !== w || n[30] !== b ? (I = {
    ...b,
    branches: S,
    isEmptyRepo: w,
    bootstrapBranch: T
  }, n[27] = T, n[28] = S, n[29] = w, n[30] = b, n[31] = I) : I = n[31], I;
}
function y$I(t) {
  return t.branches;
}
function S$I(t) {
  return t.hasMore ? t.page + 1 : void 0;
}
function k$I(t) {
  return {
    name: t.name,
    isDefault: t.isDefault
  };
}
E(), xh(), Hu(), j$(), qle(), jc(), pf(), Rs(), Nc(), fk();
import { c as w$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as C$I } from "./workbench.anysphere-ui-automations.js";
function T$I(t, e) {
  const n = w$I(27),
    i = C$I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId,
    l = e.repoUrl ?? "",
    c = e.originRepoIdentifier !== void 0,
    u = e.originRepoIdentifier?.owner ?? "",
    d = e.originRepoIdentifier?.name ?? "";
  let h;
  n[0] !== a || n[1] !== c || n[2] !== d || n[3] !== u || n[4] !== l || n[5] !== o ? (h = c ? rd.originRepositoryDefaultBranch({
    authId: a,
    teamId: o,
    owner: u,
    name: d
  }) : rd.repositoryDefaultBranch({
    authId: a,
    teamId: o,
    repoUrl: l
  }), n[0] = a, n[1] = c, n[2] = d, n[3] = u, n[4] = l, n[5] = o, n[6] = h) : h = n[6];
  let p;
  n[7] !== r || n[8] !== c || n[9] !== d || n[10] !== u || n[11] !== l || n[12] !== o ? (p = async y => {
    const {
      signal: S
    } = y;
    if (c) return {
      defaultBranch: (await (await r.originClient()).getRepo(new Jxt({
        identifier: new Ic({
          org: u,
          name: d
        })
      }), {
        signal: S
      })).repository?.defaultBranch ?? "",
      isEmptyRepo: !1
    };
    const w = await (await r.backgroundComposerClient()).getRepositoryDefaultBranch(new JKa({
      repoUrl: l,
      ...(o !== void 0 ? {
        teamId: o
      } : {})
    }), {
      signal: S
    });
    return {
      defaultBranch: w.defaultBranch,
      isEmptyRepo: w.isEmptyRepo
    };
  }, n[7] = r, n[8] = c, n[9] = d, n[10] = u, n[11] = l, n[12] = o, n[13] = p) : p = n[13];
  let f;
  n[14] !== s || n[15] !== a || n[16] !== c || n[17] !== d || n[18] !== e.enabled || n[19] !== u || n[20] !== l ? (f = e.enabled !== !1 && (c ? u !== "" && d !== "" : l !== "") && s.isAuthenticated() && a !== "", n[14] = s, n[15] = a, n[16] = c, n[17] = d, n[18] = e.enabled, n[19] = u, n[20] = l, n[21] = f) : f = n[21];
  let g;
  n[22] === Symbol.for("react.memo_cache_sentinel") ? (g = rS(2), n[22] = g) : g = n[22];
  let _;
  return n[23] !== h || n[24] !== p || n[25] !== f ? (_ = {
    queryKey: h,
    queryFn: p,
    enabled: f,
    staleTime: 3e5,
    gcTime: 864e5,
    refetchOnWindowFocus: !1,
    retry: g
  }, n[23] = h, n[24] = p, n[25] = f, n[26] = _) : _ = n[26], em(_);
}
E(), xh(), AP(), fk();
import { c as E$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function I$I(t) {
  const e = E$I(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => await (await n()).retryAutomationRun(new Fcl({
    runUuid: a
  })), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: rd.allRuns()
    }), i.invalidateQueries({
      queryKey: [...rd.all, "runSummary"]
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP(), pf(), fk();
import { c as x$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
var A$I = 3e4;
function R$I(t, e) {
  const n = x$I(25),
    i = g9(t),
    r = e?.automationId,
    s = r === void 0 && e?.ownerOnly === !0,
    o = rHn();
  let a;
  n[0] !== r || n[1] !== e?.teamId || n[2] !== s ? (a = rd.runSummary({
    automationId: r,
    teamId: r === void 0 ? e?.teamId : void 0,
    ownerOnly: s
  }), n[0] = r, n[1] = e?.teamId, n[2] = s, n[3] = a) : a = n[3];
  let l;
  n[4] !== r || n[5] !== i || n[6] !== e || n[7] !== s ? (l = async b => {
    const {
        signal: y
      } = b,
      k = await (await i()).getRunSummary(new Pcl({
        ...(r !== void 0 ? {
          automationId: r
        } : {}),
        ...(r === void 0 && e?.teamId !== void 0 ? {
          teamId: e.teamId
        } : {}),
        ...(s ? {
          ownerOnly: !0
        } : {})
      }), {
        signal: y
      });
    return {
      windows: k.windows.map(D$I),
      histogram: k.histogram.map(M$I),
      histogramBuckets: k.histogram.map(P$I)
    };
  }, n[4] = r, n[5] = i, n[6] = e, n[7] = s, n[8] = l) : l = n[8];
  const c = o && (e?.enabled ?? !0);
  let u;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), n[9] = u) : u = n[9];
  let d;
  n[10] !== a || n[11] !== l || n[12] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 1e4,
    refetchInterval: A$I,
    refetchIntervalInBackground: !1,
    refetchOnWindowFocus: !0,
    retry: u
  }, n[10] = a, n[11] = l, n[12] = c, n[13] = d) : d = n[13];
  const h = em(d);
  let p;
  n[14] !== h.data?.windows ? (p = h.data?.windows ?? [], n[14] = h.data?.windows, n[15] = p) : p = n[15];
  let f;
  n[16] !== h.data?.histogram ? (f = h.data?.histogram ?? [], n[16] = h.data?.histogram, n[17] = f) : f = n[17];
  let g;
  n[18] !== h.data?.histogramBuckets ? (g = h.data?.histogramBuckets ?? [], n[18] = h.data?.histogramBuckets, n[19] = g) : g = n[19];
  let _;
  return n[20] !== h.isLoading || n[21] !== p || n[22] !== f || n[23] !== g ? (_ = {
    windows: p,
    histogram: f,
    histogramBuckets: g,
    isLoading: h.isLoading
  }, n[20] = h.isLoading, n[21] = p, n[22] = f, n[23] = g, n[24] = _) : _ = n[24], _;
}
function P$I(t) {
  return {
    startTimeMs: Number(t.startTime) * 1e3,
    count: t.count
  };
}
function M$I(t) {
  return t.count;
}
function D$I(t) {
  return {
    key: t.key,
    succeeded: t.succeeded,
    failed: t.failed
  };
}
E(), xh(), AP(), fk();
import { c as N$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function L$I(t) {
  const e = N$I(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n()).updateAutomationMemory(new Acl({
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
      conflict: c.conflict,
      content: c.content,
      file: c.file,
      version: c.version ?? null
    };
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = (a, l) => {
    const c = rd.memory({
      workflowUuid: l.automationId,
      file: l.file
    });
    i.setQueryData(c, u => u === void 0 ? null : {
      file: a.file,
      content: a.content,
      version: a.version
    }), i.invalidateQueries({
      queryKey: rd.memories(l.automationId)
    }), i.invalidateQueries({
      queryKey: c
    });
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), Hu(), jc(), pf(), Rs(), Nc(), fk();
import { c as O$I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as F$I } from "./workbench.anysphere-ui-automations.js";
function B$I(t, e) {
  const n = O$I(29),
    i = F$I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId,
    l = e.repoUrl ?? "",
    c = e.branchName;
  let u;
  n[0] !== a || n[1] !== c || n[2] !== l || n[3] !== o ? (u = rd.verifyRepositoryBranch(a, o, l, c), n[0] = a, n[1] = c, n[2] = l, n[3] = o, n[4] = u) : u = n[4];
  let d;
  n[5] !== r || n[6] !== c || n[7] !== l || n[8] !== o ? (d = async k => {
    const {
      signal: w
    } = k;
    return (await (await r.backgroundComposerClient()).getRepositoryBranches(new gCi({
      repoUrl: l,
      page: 1,
      query: c,
      ...(o !== void 0 ? {
        teamId: o
      } : {})
    }), {
      signal: w
    })).branches.some(A => A.name === c);
  }, n[5] = r, n[6] = c, n[7] = l, n[8] = o, n[9] = d) : d = n[9];
  let h;
  n[10] !== s || n[11] !== a || n[12] !== c || n[13] !== e.enabled || n[14] !== l ? (h = e.enabled !== !1 && l !== "" && c !== "" && s.isAuthenticated() && a !== "", n[10] = s, n[11] = a, n[12] = c, n[13] = e.enabled, n[14] = l, n[15] = h) : h = n[15];
  let p;
  n[16] === Symbol.for("react.memo_cache_sentinel") ? (p = rS(2), n[16] = p) : p = n[16];
  let f;
  n[17] !== u || n[18] !== d || n[19] !== h ? (f = {
    queryKey: u,
    queryFn: d,
    enabled: h,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: p
  }, n[17] = u, n[18] = d, n[19] = h, n[20] = f) : f = n[20];
  const g = em(f),
    _ = g.data ?? !0,
    b = g.error instanceof Error ? g.error : null;
  let y;
  n[21] !== g ? (y = async () => {
    await g.refetch();
  }, n[21] = g, n[22] = y) : y = n[22];
  let S;
  return n[23] !== g.data || n[24] !== g.isLoading || n[25] !== _ || n[26] !== b || n[27] !== y ? (S = {
    branchExists: _,
    isLoading: g.isLoading,
    data: g.data,
    error: b,
    refetch: y
  }, n[23] = g.data, n[24] = g.isLoading, n[25] = _, n[26] = b, n[27] = y, n[28] = S) : S = n[28], S;
}
Gs(), kc();
import { jsx as uHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function U$I(t) {
  const {
    workspace: e,
    authId: n,
    userEmail: i,
    numericId: r,
    teamId: s,
    teamName: o,
    isTeamAdmin: a,
    integrationAuthData: l,
    integrationAuthIsLoading: c,
    onClose: u,
    onConnect: d,
    refetchGithub: h,
    toast: p
  } = t;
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
    useDeleteAutomation: () => X$I(e),
    useTestAutomation: () => Q$I(e),
    useAutomationMemories: (f, g) => OUb(c$I(e, f, g)),
    useAutomationMemory: f => OUb(a$I(e, f)),
    useUpdateAutomationMemory: () => dHn(L$I(e)),
    useDeleteAutomationMemory: () => dHn(r$I(e)),
    useRunSummary: f => Z$I(e, f),
    useCancelAutomationRun: () => J$I(e),
    useCancelAllAutomationRuns: () => eHI(e),
    useRetryAutomationRun: () => tHI(e),
    onClose: u,
    integrationAuth: {
      hasSlackAuth: l?.hasSlackAuth ?? !1,
      hasMicrosoftTeamsAuth: l?.hasMicrosoftTeamsAuth ?? !1,
      githubConnected: l?.githubConnected ?? !1,
      linearConnected: l?.linearConnected ?? !1,
      pagerdutyConnected: l?.pagerdutyConnected ?? !1,
      sentryConnected: l?.sentryConnected ?? !1,
      isLoading: c,
      refetchGithub: h,
      onConnect: d
    },
    usePreferredRepoSource: () => y8w(),
    useRepositoryBranches: f => sHI(e, f),
    useRepositoryDefaultBranch: f => aHI(e, f),
    useVerifyRepositoryBranch: f => lHI(e, f),
    capabilities: {
      isMobileDevice: !1,
      hasGitlabIntegration: !0
    },
    toast: p,
    ...j$I(t)
  };
}
function j$I(t) {
  const {
    workspace: e,
    numericId: n,
    userEmail: i,
    teamId: r,
    useAdditionalRepositoryOptions: s
  } = t;
  return {
    useAutomationViews: o => TUb(e, o),
    useAutomationDetailView: (o, a) => ZUI(e, o, a),
    useTemplateViews: o => JUI(e, o),
    useTemplateView: o => ejI(e, o),
    useCreateAutomationFromDraft: () => hHI(e),
    useUpdateAutomationFromDraft: () => mHI(e),
    useValidateAutomationDraftTools: () => vHI(e),
    useCreateAutomationFromTemplate: () => bHI(e, {
      numericId: n,
      userEmail: i,
      teamId: r
    }),
    useRunViewModels: o => SHI(e, o),
    useRepositoryOptions: o => kHI(e, o),
    useAdditionalRepositoryOptions: s,
    useSlackConversationOptions: o => cHI(e, o)
  };
}
async function $$I({
  kind: t,
  directGithubConnectEnabled: e,
  githubConnectService: n,
  openerService: i,
  integrationsUrl: r
}) {
  if (t === "github" && e) {
    await n.startGithubConnectFlow({
      source: "automations"
    });
    return;
  }
  await i.open(st.parse(r), {
    openExternal: !0,
    fromUserGesture: !0
  });
}
function H$I(t) {
  const e = t.team?.id === t.teamId ? t.team : void 0;
  return {
    teamId: t.teamId,
    teamName: e?.name,
    isTeamAdmin: e?.role === k2.OWNER || e?.role === k2.FREE_OWNER
  };
}
function LUb() {
  const t = xK(2),
    e = wDe();
  let n;
  return t[0] !== e ? (n = H$I(e), t[0] = e, t[1] = n) : n = t[1], n;
}
function W$I(t) {
  const e = xK(3),
    {
      snapshot: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = n === null ? uHn(RWl, {
    children: i
  }) : i, e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function G$I(t) {
  const e = xK(5),
    n = wjI(kIs);
  let i;
  e[0] !== t ? (i = uHn(q$I, {
    ...t
  }), e[0] = t, e[1] = i) : i = e[1];
  let r;
  return e[2] !== n || e[3] !== i ? (r = uHn(W$I, {
    snapshot: n,
    children: i
  }), e[2] = n, e[3] = i, e[4] = r) : r = e[4], r;
}
function q$I({
  workspace: t,
  children: e,
  navigate: n,
  onClose: i
}) {
  const r = Qe(ts),
    s = o0(),
    o = ji(t, oc),
    a = TXe(),
    l = a.githubConnect,
    c = ji(t, $r),
    u = Qe(Fv),
    {
      teamId: d,
      teamName: h,
      isTeamAdmin: p
    } = LUb(),
    f = l.directConnectEnabled,
    {
      authId: g,
      email: _,
      numericId: b
    } = a.account,
    y = a.useAdditionalRepositoryOptions,
    {
      data: S,
      isLoading: k,
      refetch: w
    } = K$I(t, g, d),
    T = r.isAuthenticated() && g === "",
    I = PUb(async N => {
      await $$I({
        kind: N,
        directGithubConnectEnabled: f,
        githubConnectService: l,
        openerService: o,
        integrationsUrl: u.getIntegrationsUrl()
      });
    }, [u, f, l, o]),
    A = PUb(async () => {
      await Promise.all([w(), s.invalidateQueries({
        queryKey: [...rd.all, "githubInstallations"]
      })]);
    }, [s, w]),
    P = MUb(() => ({
      success: N => {
        c.notify({
          severity: ii.Info,
          message: N
        });
      },
      error: N => {
        c.notify({
          severity: ii.Error,
          message: N
        });
      }
    }), [c]),
    M = MUb(() => U$I({
      workspace: t,
      authId: g,
      userEmail: _,
      numericId: b,
      teamId: d,
      teamName: h,
      isTeamAdmin: p,
      integrationAuthData: S,
      integrationAuthIsLoading: k || T,
      onClose: i,
      onConnect: I,
      refetchGithub: A,
      toast: P,
      useAdditionalRepositoryOptions: y
    }), [g, b, _, d, h, p, S, k, T, t, i, I, A, P, y]);
  return uHn(yjI, {
    value: M,
    children: uHn(_jI, {
      useGate: Y$I,
      children: uHn(bjI, {
        navigateTo: n,
        children: e
      })
    })
  });
}
function OUb(t) {
  return {
    data: t.data,
    isLoading: t.isLoading,
    isFetching: t.isFetching,
    error: t.error instanceof Error ? t.error : null,
    refetch: () => t.refetch()
  };
}
function dHn(t) {
  return {
    mutate: e => t.mutate(e),
    mutateAsync: e => t.mutateAsync(e),
    isPending: t.isPending,
    error: t.error,
    reset: () => t.reset()
  };
}
function z$I(t) {
  if (t.trim() === "") return !1;
  try {
    const e = JSON.parse(t);
    return e === null || typeof e != "object" ? !1 : "isConnected" in e && e.isConnected === !0;
  } catch {
    return !1;
  }
}
async function hHn(t) {
  try {
    return {
      status: "fulfilled",
      value: await t()
    };
  } catch (e) {
    if (xP(e)) throw e;
    return {
      status: "rejected",
      reason: e
    };
  }
}
function V$I(t) {
  if (t.aborted) throw t.reason instanceof Error ? t.reason : new DOMException("The operation was aborted.", "AbortError");
}
function K$I(t, e, n) {
  const i = xK(18),
    r = ji(t, Ql),
    s = Qe(ts),
    o = Qe(zT),
    a = o0();
  let l;
  i[0] !== e || i[1] !== n ? (l = rd.integrationAuth(e, n), i[0] = e, i[1] = n, i[2] = l) : l = i[2];
  let c;
  i[3] !== r || i[4] !== s || i[5] !== e || i[6] !== o || i[7] !== a || i[8] !== n ? (c = async p => {
    const {
        signal: f
      } = p,
      [g, _, b, y, S, k] = await Promise.all([hHn(async () => {
        if (!dL(o, "scm-integration")) throw new ECe("scm-integration");
        return await (await s.dashboardClient()).getScmConnectionStatus(new Vqt({}), {
          signal: f
        });
      }), hHn(async () => await (await s.dashboardClient()).getSlackUserSettings(new $qa({
        ...(n !== void 0 ? {
          teamId: n
        } : {})
      }), {
        signal: f
      })), hHn(async () => {
        const T = await (await s.dashboardClient()).getLinearStatus(new xqa({}), {
          signal: f
        });
        return z$I(T.status);
      }), hHn(async () => await (await s.dashboardClient()).getPagerDutyStatus(new Uqa({}), {
        signal: f
      })), hHn(async () => await (await r.automationsClient()).getSentryStatus(new Gcl({}), {
        signal: f
      })), hHn(async () => await (await s.dashboardClient()).listMicrosoftTeamsChannels(new hJr({}), {
        signal: f
      }))]);
    return V$I(f), k.status === "fulfilled" && a.setQueryData(rd.microsoftTeamsChannels(e, n), {
      channels: k.value.channels,
      hasMicrosoftTeamsAuth: k.value.hasMicrosoftTeamsAuth
    }), {
      githubConnected: g.status === "fulfilled" && g.value.connected,
      hasSlackAuth: _.status === "fulfilled" && _.value.hasSlackAuth,
      hasMicrosoftTeamsAuth: k.status === "fulfilled" && k.value.hasMicrosoftTeamsAuth,
      linearConnected: b.status === "fulfilled" && b.value,
      pagerdutyConnected: y.status === "fulfilled" && y.value.isConnected,
      sentryConnected: S.status === "fulfilled" && S.value.isConnected
    };
  }, i[3] = r, i[4] = s, i[5] = e, i[6] = o, i[7] = a, i[8] = n, i[9] = c) : c = i[9];
  let u;
  i[10] !== s || i[11] !== e ? (u = s.isAuthenticated() && e !== "", i[10] = s, i[11] = e, i[12] = u) : u = i[12];
  let d;
  i[13] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), i[13] = d) : d = i[13];
  let h;
  return i[14] !== l || i[15] !== c || i[16] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d
  }, i[14] = l, i[15] = c, i[16] = u, i[17] = h) : h = i[17], em(h);
}
function Y$I(t) {
  return _l(t);
}
function X$I(t) {
  const e = xK(2),
    n = Kiu(t);
  let i;
  return e[0] !== n ? (i = dHn(n), e[0] = n, e[1] = i) : i = e[1], i;
}
function Q$I(t) {
  const e = xK(2),
    n = X8b(t);
  let i;
  return e[0] !== n ? (i = dHn(n), e[0] = n, e[1] = i) : i = e[1], i;
}
function Z$I(t, e) {
  return R$I(t, e);
}
function J$I(t) {
  const e = xK(2),
    n = e$I(t);
  let i;
  return e[0] !== n ? (i = dHn(n), e[0] = n, e[1] = i) : i = e[1], i;
}
function eHI(t) {
  const e = xK(2),
    n = ZjI(t);
  let i;
  return e[0] !== n ? (i = dHn(n), e[0] = n, e[1] = i) : i = e[1], i;
}
function tHI(t) {
  const e = xK(11),
    n = I$I(t);
  let i, r;
  e[0] !== n ? (i = a => n.mutate(a), r = async a => {
    const l = await n.mutateAsync(a);
    return {
      backgroundComposerId: l.backgroundComposerId,
      runUuid: l.runUuid
    };
  }, e[0] = n, e[1] = i, e[2] = r) : (i = e[1], r = e[2]);
  let s;
  e[3] !== n ? (s = () => n.reset(), e[3] = n, e[4] = s) : s = e[4];
  let o;
  return e[5] !== n.error || e[6] !== n.isPending || e[7] !== i || e[8] !== r || e[9] !== s ? (o = {
    mutate: i,
    mutateAsync: r,
    isPending: n.isPending,
    error: n.error,
    reset: s
  }, e[5] = n.error, e[6] = n.isPending, e[7] = i, e[8] = r, e[9] = s, e[10] = o) : o = e[10], o;
}