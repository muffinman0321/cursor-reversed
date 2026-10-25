function Hiu(t, e) {
  const n = WBI(22),
    i = GBI(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId;
  let l;
  n[0] !== a || n[1] !== o ? (l = rd.logicalEnvironments(a, o), n[0] = a, n[1] = o, n[2] = l) : l = n[2];
  let c;
  n[3] !== r ? (c = async y => {
    const {
      signal: S
    } = y;
    return (await (await r.backgroundComposerClient()).listEnvironments(new zot(), {
      signal: S
    })).environments;
  }, n[3] = r, n[4] = c) : c = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== e.enabled ? (u = e.enabled && s.isAuthenticated() && a !== "", n[5] = s, n[6] = a, n[7] = e.enabled, n[8] = u) : u = n[8];
  let d;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2, Cat), n[9] = d) : d = n[9];
  let h;
  n[10] !== l || n[11] !== c || n[12] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d,
    placeholderData: VBI
  }, n[10] = l, n[11] = c, n[12] = u, n[13] = h) : h = n[13];
  const p = em(h);
  let f;
  n[14] !== p.data ? (f = p.data ?? [], n[14] = p.data, n[15] = f) : f = n[15];
  const g = f;
  let _;
  n[16] !== g || n[17] !== e.includeHiddenNoRepoAutomationEnvironment ? (_ = e.includeHiddenNoRepoAutomationEnvironment ? g : g.filter(zBI), n[16] = g, n[17] = e.includeHiddenNoRepoAutomationEnvironment, n[18] = _) : _ = n[18];
  let b;
  return n[19] !== p.isLoading || n[20] !== _ ? (b = {
    environments: _,
    isLoading: p.isLoading
  }, n[19] = p.isLoading, n[20] = _, n[21] = b) : b = n[21], b;
}
function zBI(t) {
  return !qBI(t);
}
function VBI(t) {
  return t;
}
E(), xh(), Gd(), AP(), qu(), Ss(), Nc(), fk();
import { c as KBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function YBI(t) {
  for (const e of t.findDetails(Mb)) {
    const n = e.details?.detail?.trim();
    if (n) return n;
  }
  for (const e of t.details) {
    if (!("debug" in e) || e.debug === void 0) continue;
    const n = e.debug;
    if (typeof n != "object" || n === null || Array.isArray(n)) continue;
    const i = n.details;
    if (typeof i == "object" && i !== null && !Array.isArray(i)) {
      const r = i.detail;
      if (typeof r == "string" && r.trim() !== "") return r.trim();
    }
  }
}
function XBI(t) {
  const e = Ts.from(t),
    n = YBI(e);
  if (n !== void 0) return new Error(n);
  const i = e.rawMessage.trim();
  return i !== "" && i !== "Error" ? new Error(i) : e.code === tr.InvalidArgument ? new Error("Invalid argument.") : t instanceof Error ? t : e;
}
function QBI(t) {
  switch (t.case) {
    case "cron":
      return {
        case: "cron",
        value: new Nas(t.value)
      };
    case "pullRequest":
      return {
        case: "pullRequest",
        value: new Las(t.value)
      };
    case "push":
      return {
        case: "push",
        value: new Oas(t.value)
      };
    case "ciCompleted":
      return {
        case: "ciCompleted",
        value: new Uas(t.value)
      };
    case "slack":
      return {
        case: "slack",
        value: new Fas(t.value)
      };
    case "slackChannelCreated":
      return {
        case: "slackChannelCreated",
        value: new jas(t.value)
      };
    case "slackReactionAdded":
      return {
        case: "slackReactionAdded",
        value: new $as(t.value)
      };
    case "microsoftTeams":
      return {
        case: "microsoftTeams",
        value: new qas(t.value)
      };
    case "microsoftTeamsChannelCreated":
      return {
        case: "microsoftTeamsChannelCreated",
        value: new zas(t.value)
      };
    case "linear":
      return {
        case: "linear",
        value: new Bas(t.value)
      };
    case "webhook":
      return {
        case: "webhook",
        value: new Has(t.value)
      };
    case "pagerduty":
      return {
        case: "pagerduty",
        value: new Gas(t.value)
      };
    case "sentry":
      return {
        case: "sentry",
        value: new Was(t.value)
      };
    default:
      return t;
  }
}
function Wiu(t) {
  return t.samplePayload.case ?? "none";
}
function X8b(t) {
  const e = KBI(14),
    n = g9(t),
    i = o0(),
    r = ji(t, Zr);
  let s;
  e[0] !== n ? (s = async u => {
    const d = await n();
    try {
      return await d.testAutomation(new kcl({
        automationId: u.automationId,
        samplePayload: QBI(u.samplePayload),
        triggerIndex: u.triggerIndex,
        testRepo: u.testRepo,
        testBranch: u.testBranch
      }));
    } catch (h) {
      throw XBI(h);
    }
  }, e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = u => {
    r.trackEvent("glass.automations.test_run.submitted", {
      automation_id: u.automationId,
      trigger_type: Wiu(u),
      has_test_repo: (u.testRepo?.trim() ?? "") !== "",
      has_test_branch: (u.testBranch?.trim() ?? "") !== "",
      ...(u.triggerIndex !== void 0 ? {
        trigger_index: u.triggerIndex
      } : {})
    });
  }, e[2] = r, e[3] = o) : o = e[3];
  let a;
  e[4] !== r || e[5] !== i ? (a = (u, d) => {
    r.trackEvent("glass.automations.test_run.succeeded", {
      automation_id: d.automationId,
      trigger_type: Wiu(d)
    }), i.invalidateQueries({
      queryKey: rd.allRuns()
    });
  }, e[4] = r, e[5] = i, e[6] = a) : a = e[6];
  let l;
  e[7] !== r ? (l = (u, d) => {
    r.trackEvent("glass.automations.test_run.failed", {
      automation_id: d.automationId,
      trigger_type: Wiu(d)
    });
  }, e[7] = r, e[8] = l) : l = e[8];
  let c;
  return e[9] !== s || e[10] !== o || e[11] !== a || e[12] !== l ? (c = {
    mutationFn: s,
    onMutate: o,
    onSuccess: a,
    onError: l
  }, e[9] = s, e[10] = o, e[11] = a, e[12] = l, e[13] = c) : c = e[13], _T(c);
}
import { jsx as Giu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZBI(t) {
  const e = BBI(30);
  let n, i, r, s, o;
  e[0] !== t ? ({
    workspace: o,
    maxMultiRepoSelectionCount: n,
    workflowEnvironmentRefs: s,
    workflowEnvironmentOptions: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = X8b(o),
    l = jBI(),
    {
      usePlatformTestPrivateWorkerState: c
    } = TXe(),
    u = r === void 0 && s !== void 0;
  let d;
  e[6] !== u ? (d = {
    enabled: u,
    includeHiddenNoRepoAutomationEnvironment: !0
  }, e[6] = u, e[7] = d) : d = e[7];
  const {
    environments: h
  } = Hiu(o, d);
  let p;
  e: {
    if (r !== void 0) {
      let I;
      e[8] !== r ? (I = [...r], e[8] = r, e[9] = I) : I = e[9], p = I;
      break e;
    }
    if (s === void 0) {
      p = void 0;
      break e;
    }
    let T;
    if (e[10] !== h || e[11] !== s) {
      let I;
      e[13] !== h ? (I = A => {
        const P = h.find(M => A.publicId !== "" && M.publicId === A.publicId || M.id.toString() === A.id);
        return P === void 0 ? [] : [bZi(P)];
      }, e[13] = h, e[14] = I) : I = e[14], T = s.flatMap(I), e[10] = h, e[11] = s, e[12] = T;
    } else T = e[12];
    p = T;
  }
  const f = p;
  let g;
  e[15] !== n ? (g = T => Giu(HBI, {
    ...T,
    maxMultiRepoSelectionCount: n
  }), e[15] = n, e[16] = g) : g = e[16];
  const _ = g,
    b = e7I;
  let y;
  e[17] !== l ? (y = T => {
    const {
      workflowId: I
    } = T;
    l({
      kind: "automation-runs",
      automationId: I
    });
  }, e[17] = l, e[18] = y) : y = e[18];
  let S;
  e[19] !== _ || e[20] !== a.isPending || e[21] !== a.mutateAsync || e[22] !== n || e[23] !== y || e[24] !== c ? (S = {
    RepositoryPickerComponent: _,
    BranchPickerComponent: b,
    maxMultiRepoSelectionCount: n,
    runAutomationTest: a.mutateAsync,
    isAutomationTestPending: a.isPending,
    usePrivateWorkerState: c,
    shouldHideBranchForPrivateWorker: JBI,
    onPostRun: y
  }, e[19] = _, e[20] = a.isPending, e[21] = a.mutateAsync, e[22] = n, e[23] = y, e[24] = c, e[25] = S) : S = e[25];
  const k = S;
  let w;
  return e[26] !== k || e[27] !== i || e[28] !== f ? (w = Giu(UBI, {
    ...i,
    workflowEnvironments: f,
    deps: k
  }), e[26] = k, e[27] = i, e[28] = f, e[29] = w) : w = e[29], w;
}
function JBI(t) {
  return t.useCursordCluster;
}
function e7I(t) {
  return Giu($BI, {
    ...t,
    allowFreeTextBranch: !0
  });
}
E(), Qds(), xh(), cM(), jc(), pf(), Rs(), Nc(), fk();
import { c as t7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as n7I } from "./workbench.anysphere-ui-automations.js";
var i7I = 300 * 1e3;
function r7I(t) {
  const e = t7I(20),
    n = ji(t, Ql),
    i = Qe(ts),
    s = n7I().user.authId;
  let o;
  e[0] !== s ? (o = [...rd.all, "availableModels", "automations", s], e[0] = s, e[1] = o) : o = e[1];
  let a;
  e[2] !== n ? (a = async _ => {
    const {
      signal: b
    } = _;
    return (await (await n.aiClient()).availableModels(new KEr({
      useModelParameters: !0,
      useParameterizedAutomationsModels: !0,
      scope: yqo.AUTOMATIONS
    }), {
      signal: b
    })).models;
  }, e[2] = n, e[3] = a) : a = e[3];
  let l;
  e[4] !== i || e[5] !== s ? (l = i.isAuthenticated() && s !== "", e[4] = i, e[5] = s, e[6] = l) : l = e[6];
  let c;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (c = rS(2), e[7] = c) : c = e[7];
  let u;
  e[8] !== o || e[9] !== a || e[10] !== l ? (u = {
    queryKey: o,
    queryFn: a,
    enabled: l,
    staleTime: i7I,
    refetchOnWindowFocus: !1,
    retry: c
  }, e[8] = o, e[9] = a, e[10] = l, e[11] = u) : u = e[11];
  const d = em(u);
  let h, p, f;
  e[12] !== d.data ? (h = sr0(d.data ?? [], {
    excludeRoutedModels: !0
  }), p = bMf(h.standardModels), f = bMf(h.allAvailableAndMigratedModels), e[12] = d.data, e[13] = h, e[14] = p, e[15] = f) : (h = e[13], p = e[14], f = e[15]);
  let g;
  return e[16] !== h.parameterizedModels || e[17] !== p || e[18] !== f ? (g = {
    standardModels: p,
    allAvailableAndMigratedModels: f,
    parameterizedModels: h.parameterizedModels
  }, e[16] = h.parameterizedModels, e[17] = p, e[18] = f, e[19] = g) : g = e[19], g;
}
E(), xh(), Mu(), jc(), Nc();
import { c as s7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function o7I(t) {
  const e = s7I(2),
    n = ji(t, Ql);
  let i;
  return e[0] !== n ? (i = {
    mutationFn: async r => {
      const {
        automationId: s,
        name: o
      } = r;
      return {
        apiKey: (await (await n.dashboardClient()).createAutomationWebhookApiKey(new rGa({
          automationId: s,
          ...(o !== void 0 ? {
            name: o
          } : {})
        }))).apiKey
      };
    }
  }, e[0] = n, e[1] = i) : i = e[1], _T(i);
}
E();
import { c as a7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as l7I } from "./workbench.anysphere-ui-automations.js";
import { normalizeSlackConversationIds as c7I } from "./workbench.anysphere-ui-automations.js";
xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { getSlackConversationIdsFromFormState as u7I } from "./workbench.anysphere-ui-automations.js";
var d7I = new Map();
function h7I(t, e, n, i) {
  const r = a7I(26);
  let s;
  r[0] !== n ? (s = n === void 0 ? [] : n, r[0] = n, r[1] = s) : s = r[1];
  const o = s;
  let a;
  r[2] !== i ? (a = i === void 0 ? [] : i, r[2] = i, r[3] = a) : a = r[3];
  const l = a,
    c = l7I(),
    u = ji(t, Ql),
    d = Qe(ts),
    h = c.user.authId,
    p = c.team.teamId,
    f = e?.access === "full" ? e.workflow : void 0;
  let g;
  if (r[4] !== o || r[5] !== f || r[6] !== l) {
    const A = f === void 0 ? [] : [...f.triggers.flatMap(f7I), ...f.actions.flatMap(m7I)],
      P = u7I(o, l);
    g = c7I([...A, ...P]), r[4] = o, r[5] = f, r[6] = l, r[7] = g;
  } else g = r[7];
  const _ = g;
  let b;
  r[8] !== h || r[9] !== _ || r[10] !== p ? (b = rd.editingSlackConversations(h, p, _), r[8] = h, r[9] = _, r[10] = p, r[11] = b) : b = r[11];
  let y;
  r[12] !== u || r[13] !== _ ? (y = async A => {
    const {
      signal: P
    } = A;
    return await (await u.dashboardClient()).getSlackConversationsByIds(new pJr({
      conversationIds: [..._]
    }), {
      signal: P
    });
  }, r[12] = u, r[13] = _, r[14] = y) : y = r[14];
  let S;
  r[15] !== d || r[16] !== h || r[17] !== _.length ? (S = _.length > 0 && d.isAuthenticated() && h !== "", r[15] = d, r[16] = h, r[17] = _.length, r[18] = S) : S = r[18];
  let k;
  r[19] === Symbol.for("react.memo_cache_sentinel") ? (k = rS(2), r[19] = k) : k = r[19];
  let w;
  r[20] !== b || r[21] !== y || r[22] !== S ? (w = {
    queryKey: b,
    queryFn: y,
    enabled: S,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: k
  }, r[20] = b, r[21] = y, r[22] = S, r[23] = w) : w = r[23];
  const T = em(w);
  T.data?.conversations;
  let I;
  e: {
    const A = T.data?.conversations;
    if (A === void 0 || A.length === 0) {
      I = d7I;
      break e;
    }
    let P;
    r[24] !== A ? (P = new Map(A.map(p7I)), r[24] = A, r[25] = P) : P = r[25], I = P;
  }
  return I;
}
function p7I(t) {
  return [t.id, uiu(t)];
}
function m7I(t) {
  return t.kind === "slack" ? t.channels : [];
}
function f7I(t) {
  return t.kind === "slackMessage" || t.kind === "slackReactionAdded" ? t.channels : [];
}
Hbc(), E(), xh(), Mu(), T2s(), jc(), Rs(), Nc(), fk();
import { c as g7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as v7I } from "./workbench.anysphere-ui-automations.js";
function HJs(t, e = {}) {
  const n = v7I(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.user.authId,
    o = n.team.teamId,
    a = e.isTeamAdmin ?? n.team.isTeamAdmin,
    l = e.includeTeamOwnedRepos === !0 && a === !0,
    c = o0(),
    u = rd.githubInstallations(s, o, l);
  return em({
    queryKey: u,
    queryFn: async ({
      signal: d
    }) => {
      const h = await i.dashboardClient(),
        p = c.getQueryData(u)?.partitions ?? [],
        {
          partitions: f,
          githubDotcomError: g,
          firstError: _
        } = await Nkv(h, {
          includeTeamOwnedRepos: l,
          signal: d,
          previous: p
        });
      if (d.aborted) throw new DOMException("The operation was aborted.", "AbortError");
      if (g !== void 0) throw g instanceof Error ? g : new Error(String(g));
      if (f.length === 0 && _ !== void 0) throw _ instanceof Error ? _ : new Error(String(_));
      return {
        partitions: f,
        githubUsernames: f.flatMap(b => [...b.githubUsernames]),
        repoUrlToScmProvider: new Map(oIw(f)),
        installations: f.flatMap(b => b.repoResponses.map(y => new VZr({
          hasMoreRepos: !1,
          installationId: VFi(b.installation) ? y.installationId : 0n,
          repos: [...y.repos]
        })))
      };
    },
    enabled: e.enabled !== !1 && r.isAuthenticated() && s !== "",
    staleTime: 3600 * 1e3,
    gcTime: 3600 * 1e3,
    refetchOnWindowFocus: !1
  });
}
function _7I(t, e) {
  const n = g7I(10);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const s = HJs(t, i),
    o = s.data?.installations;
  let a;
  n[2] !== s.data?.githubUsernames ? (a = s.data?.githubUsernames ?? [], n[2] = s.data?.githubUsernames, n[3] = a) : a = n[3];
  let l;
  n[4] !== s.data?.repoUrlToScmProvider ? (l = s.data?.repoUrlToScmProvider ?? new Map(), n[4] = s.data?.repoUrlToScmProvider, n[5] = l) : l = n[5];
  let c;
  return n[6] !== o || n[7] !== a || n[8] !== l ? (c = {
    installations: o,
    githubUsernames: a,
    repoUrlToScmProvider: l
  }, n[6] = o, n[7] = a, n[8] = l, n[9] = c) : c = n[9], c;
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { useAutomationsRuntime as b7I } from "./workbench.anysphere-ui-automations.js";
import { useDeferredValue as y7I, useMemo as qiu } from "./react-runtime/react/esm-index-production.js";
function S7I(t) {
  const e = t?.trim();
  return e === "" ? void 0 : e;
}
function k7I(t, e) {
  const n = e?.toLowerCase(),
    i = new Set(),
    r = [];
  for (const s of t) {
    const o = s.login.trim();
    if (o === "" || n !== void 0 && !o.toLowerCase().includes(n)) continue;
    const a = o.toLowerCase();
    i.has(a) || (i.add(a), r.push(s));
  }
  return r;
}
function w7I(t, e, n, i = {}) {
  const r = b7I(),
    s = ji(t, Ql),
    o = Qe(ts),
    a = y7I(S7I(n)),
    l = r.user.authId,
    c = HJs(t, {
      enabled: i.enabled !== !1 && e === void 0,
      includeTeamOwnedRepos: !1
    }),
    u = qiu(() => [...new Set(c.data?.installations?.map(g => g.installationId).filter(g => g !== 0n) ?? [])], [c.data?.installations]),
    d = qiu(() => u.map(g => g.toString()), [u]),
    h = i.enabled !== !1 && o.isAuthenticated() && l !== "" && (e !== void 0 || u.length > 0),
    p = em({
      queryKey: rd.githubUsers(l, e, d),
      queryFn: async ({
        signal: g
      }) => {
        const _ = await s.dashboardClient();
        return e !== void 0 ? {
          githubUsers: (await _.getTeamGithubUsers(new mqa({
            teamId: e
          }), {
            signal: g
          })).users,
          isLoading: !1
        } : {
          githubUsers: (await Promise.all(u.map(S => _.getInstallationGithubUsers(new pqa({
            installationId: S
          }), {
            signal: g
          })))).flatMap(S => S.githubUsers),
          isLoading: !1
        };
      },
      enabled: h,
      staleTime: 3600 * 1e3,
      gcTime: 3600 * 1e3,
      refetchOnWindowFocus: !1,
      retry: rS(2)
    });
  return {
    githubUsers: qiu(() => k7I(p.data?.githubUsers ?? [], a), [a, p.data?.githubUsers]),
    isLoading: p.isLoading || e === void 0 && c.isLoading === !0
  };
}
E();
import { c as C7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as T7I } from "./workbench.anysphere-ui-automations.js";
import { isInternalEmail as E7I, isInternalTeam as I7I } from "./workbench.anysphere-ui-automations.js";
function x7I() {
  const t = C7I(3),
    e = T7I();
  let n;
  return t[0] !== e.team || t[1] !== e.user.email ? (n = E7I(e.user.email) || I7I(e.team.teamId), t[0] = e.team, t[1] = e.user.email, t[2] = n) : n = t[2], n;
}
E();
import { c as A7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as R7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as P7I } from "./workbench.anysphere-ui-automations.js";
var M7I = [];
function D7I(t) {
  const e = R7I(16),
    n = P7I(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.user.authId,
    o = n.team.teamId;
  let a;
  e[0] !== s || e[1] !== o ? (a = rd.globalCommands(s, o, "glass"), e[0] = s, e[1] = o, e[2] = a) : a = e[2];
  let l;
  e[3] !== i ? (l = async g => {
    const {
      signal: _
    } = g;
    return (await (await i.dashboardClient()).getGlobalCommands(new iJr({
      surface: lIn.GLASS
    }), {
      signal: _
    })).commands.filter(N7I);
  }, e[3] = i, e[4] = l) : l = e[4];
  let c;
  e[5] !== r || e[6] !== s ? (c = r.isAuthenticated() && s !== "", e[5] = r, e[6] = s, e[7] = c) : c = e[7];
  let u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[8] = u) : u = e[8];
  let d;
  e[9] !== a || e[10] !== l || e[11] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 72e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, e[9] = a, e[10] = l, e[11] = c, e[12] = d) : d = e[12];
  const h = em(d),
    p = h.data ?? M7I;
  let f;
  return e[13] !== h.isLoading || e[14] !== p ? (f = {
    commands: p,
    isLoading: h.isLoading
  }, e[13] = h.isLoading, e[14] = p, e[15] = f) : f = e[15], f;
}
function N7I(t) {
  return t.availability !== Fqt.LOCAL_ONLY;
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as L7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as O7I } from "./workbench.anysphere-ui-automations.js";
var F7I = [];
function B7I(t) {
  const e = L7I(17),
    n = O7I(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  e[0] !== o || e[1] !== s ? (a = rd.teamCommands(o, s), e[0] = o, e[1] = s, e[2] = a) : a = e[2];
  let l;
  e[3] !== i ? (l = async g => {
    const {
      signal: _
    } = g;
    return (await (await i.dashboardClient()).getTeamCommands(new nJr({}), {
      signal: _
    })).commands;
  }, e[3] = i, e[4] = l) : l = e[4];
  let c;
  e[5] !== r || e[6] !== o || e[7] !== s ? (c = r.isAuthenticated() && o !== "" && s !== void 0, e[5] = r, e[6] = o, e[7] = s, e[8] = c) : c = e[8];
  let u;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[9] = u) : u = e[9];
  let d;
  e[10] !== a || e[11] !== l || e[12] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, e[10] = a, e[11] = l, e[12] = c, e[13] = d) : d = e[13];
  const h = em(d),
    p = h.data ?? F7I;
  let f;
  return e[14] !== h.isLoading || e[15] !== p ? (f = {
    commands: p,
    isLoading: h.isLoading
  }, e[14] = h.isLoading, e[15] = p, e[16] = f) : f = e[16], f;
}
function Q8b(t) {
  const e = A7I(3),
    {
      commands: n
    } = B7I(t),
    {
      commands: i
    } = D7I(t);
  let r;
  if (e[0] !== i || e[1] !== n) {
    const s = new Set();
    r = [];
    for (const o of n) o.isActive && (s.add(o.name.toLowerCase()), r.push({
      name: o.name,
      description: o.description,
      source: "team",
      sourceLabel: "Team"
    }));
    for (const o of i) {
      const a = o.name.toLowerCase();
      s.has(a) || (s.add(a), r.push({
        name: o.name,
        description: o.description,
        source: "global",
        sourceLabel: "Global"
      }));
    }
    e[0] = i, e[1] = n, e[2] = r;
  } else r = e[2];
  return r;
}
E();
import { c as U7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useValidateAutomationToolsStateMachine as j7I } from "./workbench.anysphere-ui-automations.js";
E();
import { c as $7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { triggerTypeFromDraft as H7I } from "./workbench.anysphere-ui-automations.js";
xh(), AP(), fT();
function Z8b(t) {
  return "workflow" in t;
}
function J8b(t) {
  const e = $7I(2),
    n = g9(t);
  let i;
  return e[0] !== n ? (i = {
    mutationFn: async r => {
      const s = Z8b(r) ? r.workflow.prompts.map(q7I).join(`

`).trim() : r.prompt.trim(),
        o = Z8b(r) ? r.workflow.triggers.map(G7I).filter(W7I) : r.triggerTypes ?? [],
        a = await n(),
        l = r.requestId,
        c = new Wcl({
          prompt: s,
          triggerTypes: o
        });
      return l !== void 0 ? a.validateAutomationTools(c, {
        headers: bh(l)
      }) : a.validateAutomationTools(c);
    }
  }, e[0] = n, e[1] = i) : i = e[1], _T(i);
}
function W7I(t) {
  return t !== null;
}
function G7I(t) {
  return H7I(Qnu(t));
}
function q7I(t) {
  return t.prompt;
}
function z7I(t) {
  const e = U7I(2),
    {
      mutateAsync: n
    } = J8b(t);
  let i;
  return e[0] !== n ? (i = async s => ({
    suggestions: (await n({
      prompt: s.prompt,
      requestId: s.requestId,
      triggerTypes: s.triggerTypes
    })).suggestions.map(V7I),
    requestId: s.requestId
  }), e[0] = n, e[1] = i) : i = e[1], j7I(i);
}
function V7I(t) {
  return {
    slug: t.slug,
    label: t.label,
    evidence: [...t.evidence],
    configNote: t.configNote !== "" ? t.configNote : void 0
  };
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as K7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Y7I } from "./workbench.anysphere-ui-automations.js";
var X7I = [];
function Q7I(t) {
  const e = K7I(16),
    n = Y7I(),
    i = ji(t, Ql),
    r = Qe(ts),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  e[0] !== o || e[1] !== s ? (a = rd.linearTeams(o, s), e[0] = o, e[1] = s, e[2] = a) : a = e[2];
  let l;
  e[3] !== i ? (l = async g => {
    const {
      signal: _
    } = g;
    return {
      teams: (await (await i.dashboardClient()).getLinearTeams(new Lqa({}), {
        signal: _
      })).teams
    };
  }, e[3] = i, e[4] = l) : l = e[4];
  let c;
  e[5] !== r || e[6] !== o || e[7] !== n.integrationAuth ? (c = r.isAuthenticated() && o !== "" && n.integrationAuth.linearConnected, e[5] = r, e[6] = o, e[7] = n.integrationAuth, e[8] = c) : c = e[8];
  let u;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[9] = u) : u = e[9];
  let d;
  e[10] !== a || e[11] !== l || e[12] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 24e4,
    refetchOnWindowFocus: !1,
    retry: u
  }, e[10] = a, e[11] = l, e[12] = c, e[13] = d) : d = e[13];
  const p = em(d).data?.teams ?? X7I;
  let f;
  return e[14] !== p ? (f = {
    teams: p
  }, e[14] = p, e[15] = f) : f = e[15], f;
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as Z7I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as J7I } from "./workbench.anysphere-ui-automations.js";
var e8I = 3e4,
  WJs = new Map();
function t8I(t, e, n) {
  const i = `${t}:${e ?? "personal"}`,
    r = Date.now(),
    s = WJs.get(i);
  if (s !== void 0 && r - s.startedAt < e8I) return s.promise;
  const o = (async () => (await (await n.dashboardClient()).listMarketplacePlugins(new VCt({
      excludeCloudAgentPlugins: !0
    }))).plugins.filter(u => u.status === _pe.APPROVED).filter(u => u.mcpServers.length > 0).map(u => ({
      displayName: u.displayName,
      ...(u.logoUrl !== void 0 && u.logoUrl !== "" ? {
        logoUrl: u.logoUrl
      } : {}),
      ...(u.publisher?.logoUrl !== void 0 && u.publisher.logoUrl !== "" ? {
        publisher: {
          logoUrl: u.publisher.logoUrl
        }
      } : {}),
      mcpServers: u.mcpServers.map(d => ({
        name: d.name
      }))
    })))(),
    a = {
      startedAt: r,
      promise: o
    };
  return WJs.set(i, a), o.catch(() => {
    WJs.get(i) === a && WJs.delete(i);
  }), o;
}
function n8I(t) {
  const e = Z7I(15),
    n = Qe(ts),
    i = ji(t, Ql),
    r = J7I(),
    s = r.user.authId,
    o = r.team.teamId;
  let a;
  e[0] !== s || e[1] !== o ? (a = rd.marketplacePlugins(s, o), e[0] = s, e[1] = o, e[2] = a) : a = e[2];
  let l;
  e[3] !== i || e[4] !== s || e[5] !== o ? (l = () => t8I(s, o, i), e[3] = i, e[4] = s, e[5] = o, e[6] = l) : l = e[6];
  let c;
  e[7] !== n || e[8] !== s ? (c = n.isAuthenticated() && s !== "", e[7] = n, e[8] = s, e[9] = c) : c = e[9];
  let u;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (u = rS(2), e[10] = u) : u = e[10];
  let d;
  return e[11] !== a || e[12] !== l || e[13] !== c ? (d = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, e[11] = a, e[12] = l, e[13] = c, e[14] = d) : d = e[14], em(d);
}
E();
import { c as i8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { matchMcpServersByAuthRefs as r8I } from "./workbench.anysphere-ui-automations.js";
function s8I(t, e, n, i, r) {
  const s = i8I(12),
    o = n === void 0 ? "current_user" : n,
    {
      servers: a
    } = FJs(t),
    c = o !== "creator_user" && (o !== "service_account" || r !== void 0 || i !== void 0),
    u = o === "service_account";
  let d;
  e: {
    if (!c) {
      let y;
      s[0] === Symbol.for("react.memo_cache_sentinel") ? (y = [], s[0] = y) : y = s[0], d = y;
      break e;
    }
    let b;
    s[1] !== a || s[2] !== e ? (b = r8I(a, e), s[1] = a, s[2] = e, s[3] = b) : b = s[3], d = b;
  }
  const h = d;
  let p;
  s[4] !== h ? (p = new Set(h.map(o8I)), s[4] = h, s[5] = p) : p = s[5];
  const g = $8b(t, h, p, u ? r : void 0, u ? i : void 0, o);
  let _;
  e: {
    if (!c) {
      let S;
      s[6] === Symbol.for("react.memo_cache_sentinel") ? (S = [], s[6] = S) : S = s[6], _ = S;
      break e;
    }
    let b;
    if (s[7] !== g || s[8] !== h) {
      b = new Set();
      for (const S of h) {
        const k = g[S.id];
        k !== void 0 && k.phase === "needs_auth" && !k.hasAccessToken && k.authUrl && b.add(S.name);
      }
      s[7] = g, s[8] = h, s[9] = b;
    } else b = s[9];
    let y;
    s[10] !== b ? (y = [...b], s[10] = b, s[11] = y) : y = s[11], _ = y;
  }
  return _;
}
function o8I(t) {
  return t.id;
}
E(), xh(), Mu(), jc(), pf(), Rs(), Nc(), fk();
import { c as a8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as l8I } from "./workbench.anysphere-ui-automations.js";
var c8I = [];
function u8I(t, e) {
  const n = a8I(18),
    i = l8I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId;
  let l;
  n[0] !== a || n[1] !== o ? (l = rd.pagerDutyServices(a, o), n[0] = a, n[1] = o, n[2] = l) : l = n[2];
  let c;
  n[3] !== r ? (c = async _ => {
    const {
      signal: b
    } = _;
    return {
      services: (await (await r.dashboardClient()).getPagerDutyServices(new jqa({}), {
        signal: b
      })).services,
      isLoading: !1
    };
  }, n[3] = r, n[4] = c) : c = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== e || n[8] !== i.integrationAuth ? (u = e && s.isAuthenticated() && a !== "" && i.integrationAuth.pagerdutyConnected, n[5] = s, n[6] = a, n[7] = e, n[8] = i.integrationAuth, n[9] = u) : u = n[9];
  let d;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), n[10] = d) : d = n[10];
  let h;
  n[11] !== l || n[12] !== c || n[13] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d
  }, n[11] = l, n[12] = c, n[13] = u, n[14] = h) : h = n[14];
  const p = em(h),
    f = p.data?.services ?? c8I;
  let g;
  return n[15] !== p.isLoading || n[16] !== f ? (g = {
    services: f,
    isLoading: p.isLoading
  }, n[15] = p.isLoading, n[16] = f, n[17] = g) : g = n[17], g;
}
E(), xh(), Hu(), jc(), Nc(), fk();
import { c as d8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
function h8I(t) {
  const e = d8I(7),
    n = ji(t, Ql),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n.backgroundComposerClient()).resolveOrCreateMultiRepoEnvironment(new des({
      ownerId: a.ownerId,
      repoConfig: a.repoConfig,
      writeSource: a.writeSource,
      reusePolicy: a.reusePolicy
    }));
    if (c.environment === void 0) throw new Error("Multi-repo environment was not returned by the server.");
    return c.environment;
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => i.invalidateQueries({
    queryKey: rd.logicalEnvironmentsRoot()
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP(), jc(), pf(), Rs(), Nc(), fk();
import { c as p8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as m8I } from "./workbench.anysphere-ui-automations.js";
function f8I(t, e) {
  const n = p8I(21),
    i = m8I(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId;
  let l;
  n[0] !== a || n[1] !== o ? (l = rd.sentryProjects(a, o), n[0] = a, n[1] = o, n[2] = l) : l = n[2];
  let c;
  n[3] !== r ? (c = async _ => {
    const {
      signal: b
    } = _;
    return {
      projects: (await (await r.automationsClient()).getSentryProjects(new qcl({}), {
        signal: b
      })).projects,
      isLoading: !1,
      isError: !1
    };
  }, n[3] = r, n[4] = c) : c = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== e || n[8] !== i.integrationAuth ? (u = e && s.isAuthenticated() && a !== "" && i.integrationAuth.sentryConnected, n[5] = s, n[6] = a, n[7] = e, n[8] = i.integrationAuth, n[9] = u) : u = n[9];
  let d;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), n[10] = d) : d = n[10];
  let h;
  n[11] !== l || n[12] !== c || n[13] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d
  }, n[11] = l, n[12] = c, n[13] = u, n[14] = h) : h = n[14];
  const p = em(h);
  let f;
  n[15] !== p.data?.projects ? (f = p.data?.projects ?? [], n[15] = p.data?.projects, n[16] = f) : f = n[16];
  let g;
  return n[17] !== p.isError || n[18] !== p.isLoading || n[19] !== f ? (g = {
    projects: f,
    isLoading: p.isLoading,
    isError: p.isError
  }, n[17] = p.isError, n[18] = p.isLoading, n[19] = f, n[20] = g) : g = n[20], g;
}
E(), Rt();
import { c as g8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as v8I } from "./workbench.anysphere-ui-automations.js";
import { InlineTriggerButton as _8I } from "./workbench.anysphere-ui-automations.js";
import { useState as b8I } from "./react-runtime/react/esm-index-production.js";
import { jsx as cNe, jsxs as GJs, Fragment as y8I } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qJs(t) {
  return t.trim().toLowerCase();
}
function eUb(t, e) {
  return t.find(n => qJs(n) === e.id) ?? e.selectedValue;
}
function S8I(t, e) {
  return t.length === 0 ? e ? "Loading..." : "Select Orgs" : t.length === 1 ? t[0] ?? "1 Org" : `${t.length} Orgs`;
}