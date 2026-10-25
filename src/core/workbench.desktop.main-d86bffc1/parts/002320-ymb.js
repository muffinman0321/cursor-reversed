function ymb(e) {
  const t = fmb(48),
    {
      workspace: n,
      returnFocusRef: i,
      onServerAdded: r,
      onClosed: s
    } = e,
    o = ST("team_marketplace_mcps"),
    a = ST("sharepoint_team_connector"),
    c = pZt("mcp_customize_add_server", !0),
    l = Ou(n, Yo),
    u = qi(Xs),
    h = qi(F1t),
    p = Ou(n, nr),
    g = Ou(n, $0),
    f = Ou(n, pi),
    v = Ou(n, zs),
    b = Ou(n, mL),
    y = Ou(n, Ko),
    w = qi(oz),
    E = Ou(n, ei),
    x = Rl(r),
    A = Rl(s),
    M = p.isGlass === !0;
  let D;
  t[0] !== c || t[1] !== u || t[2] !== h || t[3] !== b || t[4] !== y || t[5] !== a || t[6] !== M || t[7] !== w || t[8] !== E ? (D = mmb({
    cursorAuthenticationService: u,
    isGlass: M,
    pluginsProviderService: b,
    productService: y,
    workspaceCollectionService: w,
    workspaceContextService: E,
    sharepointConnectEnabled: a,
    ...(c ? {
      mcpToolClient: () => h.client()
    } : {})
  }), t[0] = c, t[1] = u, t[2] = h, t[3] = b, t[4] = y, t[5] = a, t[6] = M, t[7] = w, t[8] = E, t[9] = D) : D = t[9];
  const L = D,
    [O, F] = _mb(PIp);
  let H, B;
  t[10] !== L ? (H = () => {
    const oe = new AbortController();
    return L.load(oe.signal).then(ce => {
      oe.signal.aborted || F(ce);
    }).catch(Smb), () => {
      oe.abort();
    };
  }, B = [L], t[10] = L, t[11] = H, t[12] = B) : (H = t[11], B = t[12]), vmb(H, B);
  let G;
  t[13] !== l || t[14] !== u || t[15] !== g || t[16] !== f || t[17] !== v || t[18] !== b ? (G = Cx_({
    analyticsService: l,
    cursorAuthenticationService: u,
    mcpService: g,
    notificationService: f,
    openerService: v,
    pluginsProviderService: b
  }), t[13] = l, t[14] = u, t[15] = g, t[16] = f, t[17] = v, t[18] = b, t[19] = G) : G = t[19];
  const j = G;
  let q;
  t[20] !== b.pluginsCache ? (q = () => b.pluginsCache, t[20] = b.pluginsCache, t[21] = q) : q = t[21];
  const Y = Lpe(q)?.allMarketplacePlugins;
  let Z;
  t[22] !== Y ? (Z = lNh(Y), t[22] = Y, t[23] = Z) : Z = t[23];
  const X = Z;
  let K;
  t[24] !== O.teamMarketplaceOptions || t[25] !== L ? (K = (oe, ce, le) => L.confirmTeamMarketplaces(oe, ce, le, O.teamMarketplaceOptions), t[24] = O.teamMarketplaceOptions, t[25] = L, t[26] = K) : K = t[26];
  let Q;
  t[27] !== L || t[28] !== x ? (Q = async (oe, ce) => {
    await L.installPlugin(oe, ce);
    for (const le of oe.mcpServers) x(le.name);
  }, t[27] = L, t[28] = x, t[29] = Q) : Q = t[29];
  let te, ee;
  t[30] !== L || t[31] !== x ? (te = async oe => {
    x(await L.submitCustom(oe));
  }, ee = async (oe, ce) => {
    await L.submitPlugin(oe, ce), x(ce.serverName);
  }, t[30] = L, t[31] = x, t[32] = te, t[33] = ee) : (te = t[32], ee = t[33]);
  let ne;
  return t[34] !== A || t[35] !== O.existingServers || t[36] !== O.scopeOptions || t[37] !== O.teamMarketplaceOptions || t[38] !== j || t[39] !== L.savePluginInstallVariables || t[40] !== X || t[41] !== i || t[42] !== Q || t[43] !== te || t[44] !== ee || t[45] !== K || t[46] !== o ? (ne = bmb(amb, {
    dependencies: j,
    existingServers: O.existingServers,
    isOpen: !0,
    onClose: A,
    onConfirmTeamMarketplaces: K,
    onInstallPlugin: Q,
    onSaveInstallVariables: L.savePluginInstallVariables,
    onSubmitCustom: te,
    onSubmitPlugin: ee,
    prefetchedPlugins: X,
    returnFocusRef: i,
    scopeOptions: O.scopeOptions,
    teamMarketplaceOptions: O.teamMarketplaceOptions,
    usePluginInstallFlow: o
  }), t[34] = A, t[35] = O.existingServers, t[36] = O.scopeOptions, t[37] = O.teamMarketplaceOptions, t[38] = j, t[39] = L.savePluginInstallVariables, t[40] = X, t[41] = i, t[42] = Q, t[43] = te, t[44] = ee, t[45] = K, t[46] = o, t[47] = ne) : ne = t[47], ne;
}
function Smb() {}
var PIp,
  kmb = W({
    "glass-cloud-mcp-add-modal.react.js"() {
      "use strict";

      I(), P2e(), kmr(), lmb(), gmb(), c6n(), ea(), NA(), $zt(), wo(), W2(), jr(), Yw(), uP(), Ec(), di(), tr(), lo(), Xa(), PIp = {
        scopeOptions: [{
          id: "user",
          label: "Myself",
          scope: "user"
        }],
        existingServers: [],
        teamMarketplaceOptions: []
      };
    }
  });
import { c as wmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Cmb } from "./workbench.anysphere-ui-automations.js";
import { isHiddenNoRepoAutomationEnvironment as Tmb } from "./workbench.anysphere-ui-automations.js";
function dVo(e, t) {
  const n = wmb(22),
    i = Cmb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId;
  let c;
  n[0] !== a || n[1] !== o ? (c = tu.logicalEnvironments(a, o), n[0] = a, n[1] = o, n[2] = c) : c = n[2];
  let l;
  n[3] !== r ? (l = async w => {
    const {
      signal: E
    } = w;
    return (await (await r.backgroundComposerClient()).listEnvironments(new wCt(), {
      signal: E
    })).environments;
  }, n[3] = r, n[4] = l) : l = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== t.enabled ? (u = t.enabled && s.isAuthenticated() && a !== "", n[5] = s, n[6] = a, n[7] = t.enabled, n[8] = u) : u = n[8];
  let h;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2, yqt), n[9] = h) : h = n[9];
  let p;
  n[10] !== c || n[11] !== l || n[12] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: h,
    placeholderData: Imb
  }, n[10] = c, n[11] = l, n[12] = u, n[13] = p) : p = n[13];
  const g = yb(p);
  let f;
  n[14] !== g.data ? (f = g.data ?? [], n[14] = g.data, n[15] = f) : f = n[15];
  const v = f;
  let b;
  n[16] !== v || n[17] !== t.includeHiddenNoRepoAutomationEnvironment ? (b = t.includeHiddenNoRepoAutomationEnvironment ? v : v.filter(Emb), n[16] = v, n[17] = t.includeHiddenNoRepoAutomationEnvironment, n[18] = b) : b = n[18];
  let y;
  return n[19] !== g.isLoading || n[20] !== b ? (y = {
    environments: b,
    isLoading: g.isLoading
  }, n[19] = g.isLoading, n[20] = b, n[21] = y) : y = n[21], y;
}
function Emb(e) {
  return !Tmb(e);
}
function Imb(e) {
  return e;
}
var LIp = W({
  "use-logical-environments-query.react.js"() {
    "use strict";

    I(), mg(), Rp(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as xmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Amb(e) {
  for (const t of e.findDetails(Mb)) {
    const n = t.details?.detail?.trim();
    if (n) return n;
  }
  for (const t of e.details) {
    if (!("debug" in t) || t.debug === void 0) continue;
    const n = t.debug;
    if (typeof n != "object" || n === null || Array.isArray(n)) continue;
    const i = n.details;
    if (typeof i == "object" && i !== null && !Array.isArray(i)) {
      const r = i.detail;
      if (typeof r == "string" && r.trim() !== "") return r.trim();
    }
  }
}
function Rmb(e) {
  const t = Wo.from(e),
    n = Amb(t);
  if (n !== void 0) return new Error(n);
  const i = t.rawMessage.trim();
  return i !== "" && i !== "Error" ? new Error(i) : t.code === ps.InvalidArgument ? new Error("Invalid argument.") : e instanceof Error ? e : t;
}
function Mmb(e) {
  switch (e.case) {
    case "cron":
      return {
        case: "cron",
        value: new oer(e.value)
      };
    case "pullRequest":
      return {
        case: "pullRequest",
        value: new aer(e.value)
      };
    case "push":
      return {
        case: "push",
        value: new cer(e.value)
      };
    case "ciCompleted":
      return {
        case: "ciCompleted",
        value: new der(e.value)
      };
    case "slack":
      return {
        case: "slack",
        value: new ler(e.value)
      };
    case "slackChannelCreated":
      return {
        case: "slackChannelCreated",
        value: new her(e.value)
      };
    case "slackReactionAdded":
      return {
        case: "slackReactionAdded",
        value: new per(e.value)
      };
    case "microsoftTeams":
      return {
        case: "microsoftTeams",
        value: new ver(e.value)
      };
    case "microsoftTeamsChannelCreated":
      return {
        case: "microsoftTeamsChannelCreated",
        value: new _er(e.value)
      };
    case "linear":
      return {
        case: "linear",
        value: new uer(e.value)
      };
    case "webhook":
      return {
        case: "webhook",
        value: new mer(e.value)
      };
    case "pagerduty":
      return {
        case: "pagerduty",
        value: new fer(e.value)
      };
    case "sentry":
      return {
        case: "sentry",
        value: new ger(e.value)
      };
    default:
      return e;
  }
}
function hVo(e) {
  return e.samplePayload.case ?? "none";
}
function NIp(e) {
  const t = xmb(14),
    n = HF(e),
    i = dE(),
    r = Ou(e, Yo);
  let s;
  t[0] !== n ? (s = async u => {
    const h = await n();
    try {
      return await h.testAutomation(new eTo({
        automationId: u.automationId,
        samplePayload: Mmb(u.samplePayload),
        triggerIndex: u.triggerIndex,
        testRepo: u.testRepo,
        testBranch: u.testBranch
      }));
    } catch (p) {
      throw Rmb(p);
    }
  }, t[0] = n, t[1] = s) : s = t[1];
  let o;
  t[2] !== r ? (o = u => {
    r.trackEvent("glass.automations.test_run.submitted", {
      automation_id: u.automationId,
      trigger_type: hVo(u),
      has_test_repo: (u.testRepo?.trim() ?? "") !== "",
      has_test_branch: (u.testBranch?.trim() ?? "") !== "",
      ...(u.triggerIndex !== void 0 ? {
        trigger_index: u.triggerIndex
      } : {})
    });
  }, t[2] = r, t[3] = o) : o = t[3];
  let a;
  t[4] !== r || t[5] !== i ? (a = (u, h) => {
    r.trackEvent("glass.automations.test_run.succeeded", {
      automation_id: h.automationId,
      trigger_type: hVo(h)
    }), i.invalidateQueries({
      queryKey: tu.allRuns()
    });
  }, t[4] = r, t[5] = i, t[6] = a) : a = t[6];
  let c;
  t[7] !== r ? (c = (u, h) => {
    r.trackEvent("glass.automations.test_run.failed", {
      automation_id: h.automationId,
      trigger_type: hVo(h)
    });
  }, t[7] = r, t[8] = c) : c = t[8];
  let l;
  return t[9] !== s || t[10] !== o || t[11] !== a || t[12] !== c ? (l = {
    mutationFn: s,
    onMutate: o,
    onSuccess: a,
    onError: c
  }, t[9] = s, t[10] = o, t[11] = a, t[12] = c, t[13] = l) : l = t[13], WN(l);
}
var OIp = W({
  "use-test-automation-mutation.react.js"() {
    "use strict";

    I(), mg(), fm(), Fx(), Su(), ea(), Ec(), my(), CB();
  }
});
import { c as Dmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { PlatformTestModalShell as Pmb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as Lmb } from "./workbench.anysphere-ui-automations.js";
import { SharedBranchPicker as Nmb, SharedRepositoryPicker as Omb } from "./workbench.anysphere-ui-automations.js";
import { jsx as pVo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fmb(e) {
  const t = Dmb(30);
  let n, i, r, s, o;
  t[0] !== e ? ({
    workspace: o,
    maxMultiRepoSelectionCount: n,
    workflowEnvironmentRefs: s,
    workflowEnvironmentOptions: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = NIp(o),
    c = Lmb(),
    {
      usePlatformTestPrivateWorkerState: l
    } = W2e(),
    u = r === void 0 && s !== void 0;
  let h;
  t[6] !== u ? (h = {
    enabled: u,
    includeHiddenNoRepoAutomationEnvironment: !0
  }, t[6] = u, t[7] = h) : h = t[7];
  const {
    environments: p
  } = dVo(o, h);
  let g;
  e: {
    if (r !== void 0) {
      let D;
      t[8] !== r ? (D = [...r], t[8] = r, t[9] = D) : D = t[9], g = D;
      break e;
    }
    if (s === void 0) {
      g = void 0;
      break e;
    }
    let M;
    if (t[10] !== p || t[11] !== s) {
      let D;
      t[13] !== p ? (D = L => {
        const O = p.find(F => L.publicId !== "" && F.publicId === L.publicId || F.id.toString() === L.id);
        return O === void 0 ? [] : [L$n(O)];
      }, t[13] = p, t[14] = D) : D = t[14], M = s.flatMap(D), t[10] = p, t[11] = s, t[12] = M;
    } else M = t[12];
    g = M;
  }
  const f = g;
  let v;
  t[15] !== n ? (v = M => pVo(Omb, {
    ...M,
    maxMultiRepoSelectionCount: n
  }), t[15] = n, t[16] = v) : v = t[16];
  const b = v,
    y = Umb;
  let w;
  t[17] !== c ? (w = M => {
    const {
      workflowId: D
    } = M;
    c({
      kind: "automation-runs",
      automationId: D
    });
  }, t[17] = c, t[18] = w) : w = t[18];
  let E;
  t[19] !== b || t[20] !== a.isPending || t[21] !== a.mutateAsync || t[22] !== n || t[23] !== w || t[24] !== l ? (E = {
    RepositoryPickerComponent: b,
    BranchPickerComponent: y,
    maxMultiRepoSelectionCount: n,
    runAutomationTest: a.mutateAsync,
    isAutomationTestPending: a.isPending,
    usePrivateWorkerState: l,
    shouldHideBranchForPrivateWorker: Bmb,
    onPostRun: w
  }, t[19] = b, t[20] = a.isPending, t[21] = a.mutateAsync, t[22] = n, t[23] = w, t[24] = l, t[25] = E) : E = t[25];
  const x = E;
  let A;
  return t[26] !== x || t[27] !== i || t[28] !== f ? (A = pVo(Pmb, {
    ...i,
    workflowEnvironments: f,
    deps: x
  }), t[26] = x, t[27] = i, t[28] = f, t[29] = A) : A = t[29], A;
}
function Bmb(e) {
  return e.useCursordCluster;
}
function Umb(e) {
  return pVo(Nmb, {
    ...e,
    allowFreeTextBranch: !0
  });
}
var $mb = W({
  "glass-platform-test-modal.react.js"() {
    "use strict";

    I(), N$n(), Ost(), LIp(), OIp();
  }
});
import { c as Hmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Wmb } from "./workbench.anysphere-ui-automations.js";
function Gmb(e) {
  const t = Hmb(20),
    n = Ou(e, ju),
    i = qi(Xs),
    s = Wmb().user.authId;
  let o;
  t[0] !== s ? (o = [...tu.all, "availableModels", "automations", s], t[0] = s, t[1] = o) : o = t[1];
  let a;
  t[2] !== n ? (a = async b => {
    const {
      signal: y
    } = b;
    return (await (await n.aiClient()).availableModels(new Qji({
      useModelParameters: !0,
      useParameterizedAutomationsModels: !0,
      scope: aro.AUTOMATIONS
    }), {
      signal: y
    })).models;
  }, t[2] = n, t[3] = a) : a = t[3];
  let c;
  t[4] !== i || t[5] !== s ? (c = i.isAuthenticated() && s !== "", t[4] = i, t[5] = s, t[6] = c) : c = t[6];
  let l;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (l = XE(2), t[7] = l) : l = t[7];
  let u;
  t[8] !== o || t[9] !== a || t[10] !== c ? (u = {
    queryKey: o,
    queryFn: a,
    enabled: c,
    staleTime: FIp,
    refetchOnWindowFocus: !1,
    retry: l
  }, t[8] = o, t[9] = a, t[10] = c, t[11] = u) : u = t[11];
  const h = yb(u);
  let p, g, f;
  t[12] !== h.data ? (p = BD_(h.data ?? [], {
    excludeRoutedModels: !0
  }), g = O3h(p.standardModels), f = O3h(p.allAvailableAndMigratedModels), t[12] = h.data, t[13] = p, t[14] = g, t[15] = f) : (p = t[13], g = t[14], f = t[15]);
  let v;
  return t[16] !== p.parameterizedModels || t[17] !== g || t[18] !== f ? (v = {
    standardModels: g,
    allAvailableAndMigratedModels: f,
    parameterizedModels: p.parameterizedModels
  }, t[16] = p.parameterizedModels, t[17] = g, t[18] = f, t[19] = v) : v = t[19], v;
}
var FIp,
  jmb = W({
    "use-automations-models-query.react.js"() {
      "use strict";

      I(), irr(), mg(), RA(), eh(), Bv(), wo(), Ec(), my(), FIp = 300 * 1e3;
    }
  });
import { c as Vmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qmb(e) {
  const t = Vmb(2),
    n = Ou(e, ju);
  let i;
  return t[0] !== n ? (i = {
    mutationFn: async r => {
      const {
        automationId: s,
        name: o
      } = r;
      return {
        apiKey: (await (await n.dashboardClient()).createAutomationWebhookApiKey(new sco({
          automationId: s,
          ...(o !== void 0 ? {
            name: o
          } : {})
        }))).apiKey
      };
    }
  }, t[0] = n, t[1] = i) : i = t[1], WN(i);
}
var zmb = W({
  "use-create-automation-webhook-api-key-mutation.react.js"() {
    "use strict";

    I(), mg(), $u(), eh(), Ec();
  }
});
import { c as Kmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Ymb } from "./workbench.anysphere-ui-automations.js";
import { normalizeSlackConversationIds as Xmb } from "./workbench.anysphere-ui-automations.js";
import { getSlackConversationIdsFromFormState as Zmb } from "./workbench.anysphere-ui-automations.js";
function Qmb(e, t, n, i) {
  const r = Kmb(26);
  let s;
  r[0] !== n ? (s = n === void 0 ? [] : n, r[0] = n, r[1] = s) : s = r[1];
  const o = s;
  let a;
  r[2] !== i ? (a = i === void 0 ? [] : i, r[2] = i, r[3] = a) : a = r[3];
  const c = a,
    l = Ymb(),
    u = Ou(e, ju),
    h = qi(Xs),
    p = l.user.authId,
    g = l.team.teamId,
    f = t?.access === "full" ? t.workflow : void 0;
  let v;
  if (r[4] !== o || r[5] !== f || r[6] !== c) {
    const L = f === void 0 ? [] : [...f.triggers.flatMap(tgb), ...f.actions.flatMap(egb)],
      O = Zmb(o, c);
    v = Xmb([...L, ...O]), r[4] = o, r[5] = f, r[6] = c, r[7] = v;
  } else v = r[7];
  const b = v;
  let y;
  r[8] !== p || r[9] !== b || r[10] !== g ? (y = tu.editingSlackConversations(p, g, b), r[8] = p, r[9] = b, r[10] = g, r[11] = y) : y = r[11];
  let w;
  r[12] !== u || r[13] !== b ? (w = async L => {
    const {
      signal: O
    } = L;
    return await (await u.dashboardClient()).getSlackConversationsByIds(new uqi({
      conversationIds: [...b]
    }), {
      signal: O
    });
  }, r[12] = u, r[13] = b, r[14] = w) : w = r[14];
  let E;
  r[15] !== h || r[16] !== p || r[17] !== b.length ? (E = b.length > 0 && h.isAuthenticated() && p !== "", r[15] = h, r[16] = p, r[17] = b.length, r[18] = E) : E = r[18];
  let x;
  r[19] === Symbol.for("react.memo_cache_sentinel") ? (x = XE(2), r[19] = x) : x = r[19];
  let A;
  r[20] !== y || r[21] !== w || r[22] !== E ? (A = {
    queryKey: y,
    queryFn: w,
    enabled: E,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: x
  }, r[20] = y, r[21] = w, r[22] = E, r[23] = A) : A = r[23];
  const M = yb(A);
  M.data?.conversations;
  let D;
  e: {
    const L = M.data?.conversations;
    if (L === void 0 || L.length === 0) {
      D = BIp;
      break e;
    }
    let O;
    r[24] !== L ? (O = new Map(L.map(Jmb)), r[24] = L, r[25] = O) : O = r[25], D = O;
  }
  return D;
}
function Jmb(e) {
  return [e.id, kjo(e)];
}
function egb(e) {
  return e.kind === "slack" ? e.channels : [];
}
function tgb(e) {
  return e.kind === "slackMessage" || e.kind === "slackReactionAdded" ? e.channels : [];
}
var BIp,
  ngb = W({
    "use-editing-agent-slack-conversations.react.js"() {
      "use strict";

      I(), N$n(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), BIp = new Map();
    }
  });
import { c as igb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { findReusableNoRepoAutomationEnvironment as rgb } from "./workbench.anysphere-ui-automations.js";
async function mVo(e, t) {
  const n = await e.listEnvironments(new wCt({
    includeEnvironmentJson: !0
  }));
  return rgb({
    environments: n.environments,
    scope: t
  });
}
async function sgb(e, t, n) {
  const i = await mVo(e, n);
  if (i !== void 0) return i;
  const r = new dZ({
      repos: []
    }),
    s = "{}";
  if (n === "personal") {
    const c = await e.setPersonalEnvironmentJson(new Sho({
      environmentJson: s,
      repoUrl: "",
      writeSource: pTe.DASHBOARD,
      repoConfig: r
    }));
    await t.invalidateQueries({
      queryKey: tu.logicalEnvironmentsRoot()
    });
    const l = c.environment ?? (await mVo(e, n));
    if (l === void 0) throw new Error("No-repo automation environment was not returned by the server after creation.");
    return l;
  }
  const o = await e.setTeamEnvironmentJson(new Iho({
    environmentJson: s,
    repoUrl: "",
    writeSource: pTe.DASHBOARD,
    repoConfig: r
  }));
  await t.invalidateQueries({
    queryKey: tu.logicalEnvironmentsRoot()
  });
  const a = o.environment ?? (await mVo(e, n));
  if (a === void 0) throw new Error("No-repo team automation environment was created but could not be located in the refetched list.");
  return a;
}
function ogb(e) {
  const t = igb(3),
    n = Ou(e, ju),
    i = dE();
  let r;
  return t[0] !== n || t[1] !== i ? (r = {
    mutationFn: async s => {
      const {
        scope: o
      } = s;
      return sgb(await n.backgroundComposerClient(), i, o);
    }
  }, t[0] = n, t[1] = i, t[2] = r) : r = t[2], WN(r);
}
var agb = W({
  "use-ensure-no-repo-environment-mutation.react.js"() {
    "use strict";

    I(), mg(), Rp(), eh(), Ec(), my();
  }
});
import { c as cgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as lgb } from "./workbench.anysphere-ui-automations.js";
function $mr(e, t = {}) {
  const n = lgb(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.user.authId,
    o = n.team.teamId,
    a = t.isTeamAdmin ?? n.team.isTeamAdmin,
    c = t.includeTeamOwnedRepos === !0 && a === !0,
    l = dE(),
    u = tu.githubInstallations(s, o, c);
  return yb({
    queryKey: u,
    queryFn: async ({
      signal: h
    }) => {
      const p = await i.dashboardClient(),
        g = l.getQueryData(u)?.partitions ?? [],
        {
          partitions: f,
          githubDotcomError: v,
          firstError: b
        } = await Lyp(p, {
          includeTeamOwnedRepos: c,
          signal: h,
          previous: g
        });
      if (h.aborted) throw new DOMException("The operation was aborted.", "AbortError");
      if (v !== void 0) throw v instanceof Error ? v : new Error(String(v));
      if (f.length === 0 && b !== void 0) throw b instanceof Error ? b : new Error(String(b));
      return {
        partitions: f,
        githubUsernames: f.flatMap(y => [...y.githubUsernames]),
        repoUrlToScmProvider: new Map(sib(f)),
        installations: f.flatMap(y => y.repoResponses.map(w => new dlo({
          hasMoreRepos: !1,
          installationId: t$n(y.installation) ? w.installationId : 0n,
          repos: [...w.repos]
        })))
      };
    },
    enabled: t.enabled !== !1 && r.isAuthenticated() && s !== "",
    staleTime: 3600 * 1e3,
    gcTime: 3600 * 1e3,
    refetchOnWindowFocus: !1
  });
}
function ugb(e, t) {
  const n = cgb(10);
  let i;
  n[0] !== t ? (i = t === void 0 ? {} : t, n[0] = t, n[1] = i) : i = n[1];
  const s = $mr(e, i),
    o = s.data?.installations;
  let a;
  n[2] !== s.data?.githubUsernames ? (a = s.data?.githubUsernames ?? [], n[2] = s.data?.githubUsernames, n[3] = a) : a = n[3];
  let c;
  n[4] !== s.data?.repoUrlToScmProvider ? (c = s.data?.repoUrlToScmProvider ?? new Map(), n[4] = s.data?.repoUrlToScmProvider, n[5] = c) : c = n[5];
  let l;
  return n[6] !== o || n[7] !== a || n[8] !== c ? (l = {
    installations: o,
    githubUsernames: a,
    repoUrlToScmProvider: c
  }, n[6] = o, n[7] = a, n[8] = c, n[9] = l) : l = n[9], l;
}
var Hmr = W({
  "use-github-installations-query.react.js"() {
    "use strict";

    I(), mg(), $u(), Byp(), eh(), wo(), Ec(), my();
  }
});
import { useAutomationsRuntime as dgb } from "./workbench.anysphere-ui-automations.js";
import { useDeferredValue as hgb, useMemo as gVo } from "./react-runtime/react/esm-index-production.js";
function pgb(e) {
  const t = e?.trim();
  return t === "" ? void 0 : t;
}
function mgb(e, t) {
  const n = t?.toLowerCase(),
    i = new Set(),
    r = [];
  for (const s of e) {
    const o = s.login.trim();
    if (o === "" || n !== void 0 && !o.toLowerCase().includes(n)) continue;
    const a = o.toLowerCase();
    i.has(a) || (i.add(a), r.push(s));
  }
  return r;
}
function ggb(e, t, n, i = {}) {
  const r = dgb(),
    s = Ou(e, ju),
    o = qi(Xs),
    a = hgb(pgb(n)),
    c = r.user.authId,
    l = $mr(e, {
      enabled: i.enabled !== !1 && t === void 0,
      includeTeamOwnedRepos: !1
    }),
    u = gVo(() => [...new Set(l.data?.installations?.map(v => v.installationId).filter(v => v !== 0n) ?? [])], [l.data?.installations]),
    h = gVo(() => u.map(v => v.toString()), [u]),
    p = i.enabled !== !1 && o.isAuthenticated() && c !== "" && (t !== void 0 || u.length > 0),
    g = yb({
      queryKey: tu.githubUsers(c, t, h),
      queryFn: async ({
        signal: v
      }) => {
        const b = await s.dashboardClient();
        return t !== void 0 ? {
          githubUsers: (await b.getTeamGithubUsers(new flo({
            teamId: t
          }), {
            signal: v
          })).users,
          isLoading: !1
        } : {
          githubUsers: (await Promise.all(u.map(E => b.getInstallationGithubUsers(new glo({
            installationId: E
          }), {
            signal: v
          })))).flatMap(E => E.githubUsers),
          isLoading: !1
        };
      },
      enabled: p,
      staleTime: 3600 * 1e3,
      gcTime: 3600 * 1e3,
      refetchOnWindowFocus: !1,
      retry: XE(2)
    });
  return {
    githubUsers: gVo(() => mgb(g.data?.githubUsers ?? [], a), [a, g.data?.githubUsers]),
    isLoading: g.isLoading || t === void 0 && l.isLoading === !0
  };
}
var fgb = W({
  "use-github-users-query.react.js"() {
    "use strict";

    I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), Hmr();
  }
});
import { c as vgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as _gb } from "./workbench.anysphere-ui-automations.js";
import { isInternalEmail as bgb, isInternalTeam as ygb } from "./workbench.anysphere-ui-automations.js";
function Sgb() {
  const e = vgb(3),
    t = _gb();
  let n;
  return e[0] !== t.team || e[1] !== t.user.email ? (n = bgb(t.user.email) || ygb(t.team.teamId), e[0] = t.team, e[1] = t.user.email, e[2] = n) : n = e[2], n;
}
var kgb = W({
  "use-glass-is-internal-user.react.js"() {
    "use strict";

    I();
  }
});
import { c as wgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Cgb } from "./workbench.anysphere-ui-automations.js";
function Tgb(e) {
  const t = wgb(16),
    n = Cgb(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.user.authId,
    o = n.team.teamId;
  let a;
  t[0] !== s || t[1] !== o ? (a = tu.globalCommands(s, o, "glass"), t[0] = s, t[1] = o, t[2] = a) : a = t[2];
  let c;
  t[3] !== i ? (c = async v => {
    const {
      signal: b
    } = v;
    return (await (await i.dashboardClient()).getGlobalCommands(new nqi({
      surface: hjt.GLASS
    }), {
      signal: b
    })).commands.filter(Egb);
  }, t[3] = i, t[4] = c) : c = t[4];
  let l;
  t[5] !== r || t[6] !== s ? (l = r.isAuthenticated() && s !== "", t[5] = r, t[6] = s, t[7] = l) : l = t[7];
  let u;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[8] = u) : u = t[8];
  let h;
  t[9] !== a || t[10] !== c || t[11] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 72e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, t[9] = a, t[10] = c, t[11] = l, t[12] = h) : h = t[12];
  const p = yb(h),
    g = p.data ?? UIp;
  let f;
  return t[13] !== p.isLoading || t[14] !== g ? (f = {
    commands: g,
    isLoading: p.isLoading
  }, t[13] = p.isLoading, t[14] = g, t[15] = f) : f = t[15], f;
}
function Egb(e) {
  return e.availability !== iCt.LOCAL_ONLY;
}
var UIp,
  Igb = W({
    "use-global-commands-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), UIp = [];
    }
  });
import { c as xgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Agb } from "./workbench.anysphere-ui-automations.js";
function Rgb(e) {
  const t = xgb(17),
    n = Agb(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  t[0] !== o || t[1] !== s ? (a = tu.teamCommands(o, s), t[0] = o, t[1] = s, t[2] = a) : a = t[2];
  let c;
  t[3] !== i ? (c = async v => {
    const {
      signal: b
    } = v;
    return (await (await i.dashboardClient()).getTeamCommands(new tqi({}), {
      signal: b
    })).commands;
  }, t[3] = i, t[4] = c) : c = t[4];
  let l;
  t[5] !== r || t[6] !== o || t[7] !== s ? (l = r.isAuthenticated() && o !== "" && s !== void 0, t[5] = r, t[6] = o, t[7] = s, t[8] = l) : l = t[8];
  let u;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[9] = u) : u = t[9];
  let h;
  t[10] !== a || t[11] !== c || t[12] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, t[10] = a, t[11] = c, t[12] = l, t[13] = h) : h = t[13];
  const p = yb(h),
    g = p.data ?? $Ip;
  let f;
  return t[14] !== p.isLoading || t[15] !== g ? (f = {
    commands: g,
    isLoading: p.isLoading
  }, t[14] = p.isLoading, t[15] = g, t[16] = f) : f = t[16], f;
}
var $Ip,
  Mgb = W({
    "use-team-commands-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), $Ip = [];
    }
  });
import { c as Dgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function HIp(e) {
  const t = Dgb(3),
    {
      commands: n
    } = Rgb(e),
    {
      commands: i
    } = Tgb(e);
  let r;
  if (t[0] !== i || t[1] !== n) {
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
    t[0] = i, t[1] = n, t[2] = r;
  } else r = t[2];
  return r;
}
var Pgb = W({
  "use-glass-merged-commands.react.js"() {
    "use strict";

    I(), Igb(), Mgb();
  }
});
import { c as Lgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { triggerTypeFromDraft as Ngb } from "./workbench.anysphere-ui-automations.js";
function WIp(e) {
  return "workflow" in e;
}
function GIp(e) {
  const t = Lgb(2),
    n = HF(e);
  let i;
  return t[0] !== n ? (i = {
    mutationFn: async r => {
      const s = WIp(r) ? r.workflow.prompts.map(Bgb).join(`

`).trim() : r.prompt.trim(),
        o = WIp(r) ? r.workflow.triggers.map(Fgb).filter(Ogb) : r.triggerTypes ?? [],
        a = await n(),
        c = r.requestId,
        l = new yTo({
          prompt: s,
          triggerTypes: o
        });
      return c !== void 0 ? a.validateAutomationTools(l, {
        headers: od(c)
      }) : a.validateAutomationTools(l);
    }
  }, t[0] = n, t[1] = i) : i = t[1], WN(i);
}
function Ogb(e) {
  return e !== null;
}
function Fgb(e) {
  return Ngb(ujo(e));
}
function Bgb(e) {
  return e.prompt;
}
var jIp = W({
  "use-validate-automation-tools-mutation.react.js"() {
    "use strict";

    I(), Cmr(), mg(), Fx(), Cw(), CB();
  }
});
import { c as Ugb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useValidateAutomationToolsStateMachine as $gb } from "./workbench.anysphere-ui-automations.js";
function Hgb(e) {
  const t = Ugb(2),
    {
      mutateAsync: n
    } = GIp(e);
  let i;
  return t[0] !== n ? (i = async s => ({
    suggestions: (await n({
      prompt: s.prompt,
      requestId: s.requestId,
      triggerTypes: s.triggerTypes
    })).suggestions.map(Wgb),
    requestId: s.requestId
  }), t[0] = n, t[1] = i) : i = t[1], $gb(i);
}
function Wgb(e) {
  return {
    slug: e.slug,
    label: e.label,
    evidence: [...e.evidence],
    configNote: e.configNote !== "" ? e.configNote : void 0
  };
}
var Ggb = W({
  "use-glass-validate-automation-tools.react.js"() {
    "use strict";

    I(), jIp();
  }
});
import { c as jgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Vgb } from "./workbench.anysphere-ui-automations.js";
function qgb(e) {
  const t = jgb(16),
    n = Vgb(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.team.teamId,
    o = n.user.authId;
  let a;
  t[0] !== o || t[1] !== s ? (a = tu.linearTeams(o, s), t[0] = o, t[1] = s, t[2] = a) : a = t[2];
  let c;
  t[3] !== i ? (c = async v => {
    const {
      signal: b
    } = v;
    return {
      teams: (await (await i.dashboardClient()).getLinearTeams(new Llo({}), {
        signal: b
      })).teams
    };
  }, t[3] = i, t[4] = c) : c = t[4];
  let l;
  t[5] !== r || t[6] !== o || t[7] !== n.integrationAuth ? (l = r.isAuthenticated() && o !== "" && n.integrationAuth.linearConnected, t[5] = r, t[6] = o, t[7] = n.integrationAuth, t[8] = l) : l = t[8];
  let u;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[9] = u) : u = t[9];
  let h;
  t[10] !== a || t[11] !== c || t[12] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 24e4,
    refetchOnWindowFocus: !1,
    retry: u
  }, t[10] = a, t[11] = c, t[12] = l, t[13] = h) : h = t[13];
  const g = yb(h).data?.teams ?? VIp;
  let f;
  return t[14] !== g ? (f = {
    teams: g
  }, t[14] = g, t[15] = f) : f = t[15], f;
}
var VIp,
  zgb = W({
    "use-linear-teams-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), VIp = [];
    }
  });
import { c as Kgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Ygb } from "./workbench.anysphere-ui-automations.js";
function Xgb(e, t, n) {
  const i = `${e}:${t ?? "personal"}`,
    r = Date.now(),
    s = G$n.get(i);
  if (s !== void 0 && r - s.startedAt < qIp) return s.promise;
  const o = (async () => (await (await n.dashboardClient()).listMarketplacePlugins(new Ltt({
      excludeCloudAgentPlugins: !0
    }))).plugins.filter(u => u.status === Cte.APPROVED).filter(u => u.mcpServers.length > 0).map(u => ({
      displayName: u.displayName,
      ...(u.logoUrl !== void 0 && u.logoUrl !== "" ? {
        logoUrl: u.logoUrl
      } : {}),
      ...(u.publisher?.logoUrl !== void 0 && u.publisher.logoUrl !== "" ? {
        publisher: {
          logoUrl: u.publisher.logoUrl
        }
      } : {}),
      mcpServers: u.mcpServers.map(h => ({
        name: h.name
      }))
    })))(),
    a = {
      startedAt: r,
      promise: o
    };
  return G$n.set(i, a), o.catch(() => {
    G$n.get(i) === a && G$n.delete(i);
  }), o;
}
function Zgb(e) {
  const t = Kgb(15),
    n = qi(Xs),
    i = Ou(e, ju),
    r = Ygb(),
    s = r.user.authId,
    o = r.team.teamId;
  let a;
  t[0] !== s || t[1] !== o ? (a = tu.marketplacePlugins(s, o), t[0] = s, t[1] = o, t[2] = a) : a = t[2];
  let c;
  t[3] !== i || t[4] !== s || t[5] !== o ? (c = () => Xgb(s, o, i), t[3] = i, t[4] = s, t[5] = o, t[6] = c) : c = t[6];
  let l;
  t[7] !== n || t[8] !== s ? (l = n.isAuthenticated() && s !== "", t[7] = n, t[8] = s, t[9] = l) : l = t[9];
  let u;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), t[10] = u) : u = t[10];
  let h;
  return t[11] !== a || t[12] !== c || t[13] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: u
  }, t[11] = a, t[12] = c, t[13] = l, t[14] = h) : h = t[14], yb(h);
}
var qIp,
  G$n,
  Qgb = W({
    "use-marketplace-plugins-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), qIp = 3e4, G$n = new Map();
    }
  });
import { c as Jgb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { matchMcpServersByAuthRefs as efb } from "./workbench.anysphere-ui-automations.js";
function tfb(e, t, n, i, r) {
  const s = Jgb(12),
    o = n === void 0 ? "current_user" : n,
    {
      servers: a
    } = Pmr(e),
    l = o !== "creator_user" && (o !== "service_account" || r !== void 0 || i !== void 0),
    u = o === "service_account";
  let h;
  e: {
    if (!l) {
      let w;
      s[0] === Symbol.for("react.memo_cache_sentinel") ? (w = [], s[0] = w) : w = s[0], h = w;
      break e;
    }
    let y;
    s[1] !== a || s[2] !== t ? (y = efb(a, t), s[1] = a, s[2] = t, s[3] = y) : y = s[3], h = y;
  }
  const p = h;
  let g;
  s[4] !== p ? (g = new Set(p.map(nfb)), s[4] = p, s[5] = g) : g = s[5];
  const v = vIp(e, p, g, u ? r : void 0, u ? i : void 0, o);
  let b;
  e: {
    if (!l) {
      let E;
      s[6] === Symbol.for("react.memo_cache_sentinel") ? (E = [], s[6] = E) : E = s[6], b = E;
      break e;
    }
    let y;
    if (s[7] !== v || s[8] !== p) {
      y = new Set();
      for (const E of p) {
        const x = v[E.id];
        x !== void 0 && x.phase === "needs_auth" && !x.hasAccessToken && x.authUrl && y.add(E.name);
      }
      s[7] = v, s[8] = p, s[9] = y;
    } else y = s[9];
    let w;
    s[10] !== y ? (w = [...y], s[10] = y, s[11] = w) : w = s[11], b = w;
  }
  return b;
}
function nfb(e) {
  return e.id;
}
var ifb = W({
  "use-mcp-server-names-needing-auth.react.js"() {
    "use strict";

    I(), rVo(), _Ip();
  }
});