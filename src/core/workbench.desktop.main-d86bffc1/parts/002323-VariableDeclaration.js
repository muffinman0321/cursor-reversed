var Mxp,
  RVo = W({
    "use-version-gated-template-ids.react.js"() {
      "use strict";

      I(), uP(), Mxp = ["triage-github-workflow-failures", "autofix-pr-review-comments"];
    }
  });
import { c as c_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function Dxp({
  getClient: e,
  teamId: t,
  signal: n
}) {
  return (await (await e()).listAutomations(new rer({
    ...(t !== void 0 ? {
      teamId: t
    } : {})
  }), {
    signal: n
  })).workflows;
}
function Jmr(e, t) {
  const n = c_b(13),
    i = HF(e),
    {
      teamId: r,
      disableRefetch: s
    } = t,
    o = F$n();
  let a;
  n[0] !== r ? (a = tu.list(r), n[0] = r, n[1] = a) : a = n[1];
  let c;
  n[2] !== i || n[3] !== r ? (c = f => {
    const {
      signal: v
    } = f;
    return Dxp({
      getClient: i,
      teamId: r,
      signal: v
    });
  }, n[2] = i, n[3] = r, n[4] = c) : c = n[4];
  const l = s ? !1 : 3e4,
    u = s ? !1 : "always",
    h = !s;
  let p;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (p = XE(3), n[5] = p) : p = n[5];
  let g;
  return n[6] !== o || n[7] !== a || n[8] !== c || n[9] !== l || n[10] !== u || n[11] !== h ? (g = {
    queryKey: a,
    queryFn: c,
    enabled: o,
    refetchInterval: l,
    refetchIntervalInBackground: !1,
    refetchOnMount: u,
    staleTime: 1e4,
    refetchOnWindowFocus: h,
    retry: p,
    retryDelay: l_b
  }, n[6] = o, n[7] = a, n[8] = c, n[9] = l, n[10] = u, n[11] = h, n[12] = g) : g = n[12], yb(g);
}
function l_b(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
var q$n = W({
  "use-automations-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), Bv(), my(), rQt(), CB();
  }
});
import { c as Pxp } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function Lxp({
  getClient: e,
  category: t,
  signal: n
}) {
  return (await (await e()).listWorkflowTemplates(new vTo({
    category: t
  }), {
    signal: n
  })).templates;
}
function u_b(e, t) {
  const n = Pxp(9),
    i = HF(e);
  let r;
  n[0] !== t ? (r = bIt.list(t), n[0] = t, n[1] = r) : r = n[1];
  let s;
  n[2] !== t || n[3] !== i ? (s = c => {
    const {
      signal: l
    } = c;
    return Lxp({
      getClient: i,
      category: t,
      signal: l
    });
  }, n[2] = t, n[3] = i, n[4] = s) : s = n[4];
  let o;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (o = XE(2), n[5] = o) : o = n[5];
  let a;
  return n[6] !== r || n[7] !== s ? (a = {
    queryKey: r,
    queryFn: s,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: o
  }, n[6] = r, n[7] = s, n[8] = a) : a = n[8], yb(a);
}
function Nxp(e, t) {
  const n = Pxp(10),
    i = HF(e);
  let r;
  n[0] !== t ? (r = bIt.detail(t ?? ""), n[0] = t, n[1] = r) : r = n[1];
  let s;
  n[2] !== i || n[3] !== t ? (s = async l => {
    const {
      signal: u
    } = l;
    return t === null ? null : (await (await i()).getWorkflowTemplate(new _To({
      templateId: t
    }), {
      signal: u
    })).template ?? null;
  }, n[2] = i, n[3] = t, n[4] = s) : s = n[4];
  const o = t !== null;
  let a;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (a = XE(2), n[5] = a) : a = n[5];
  let c;
  return n[6] !== r || n[7] !== s || n[8] !== o ? (c = {
    queryKey: r,
    queryFn: s,
    enabled: o,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: a
  }, n[6] = r, n[7] = s, n[8] = o, n[9] = c) : c = n[9], yb(c);
}
var MVo = W({
  "use-workflow-templates-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), Bv(), my(), CB();
  }
});
function d_b(e) {
  switch (e.case) {
    case "stringValue":
      return {
        kind: "string",
        value: e.value
      };
    case "stringListValue":
      return {
        kind: "stringList",
        values: [...e.value.values]
      };
    case "boolValue":
      return {
        kind: "bool",
        value: e.value
      };
    default:
      return;
  }
}
function h_b(e) {
  const t = d_b(e.type);
  return {
    key: e.key,
    displayName: e.displayName,
    description: e.description,
    ...(t !== void 0 ? {
      defaultValue: t
    } : {})
  };
}
function Oxp(e) {
  return {
    id: e.id,
    name: e.name,
    description: e.description,
    category: e.category,
    icon: e.icon,
    ...(e.featuredIndex !== void 0 ? {
      featuredIndex: e.featuredIndex
    } : {}),
    ...(e.workflow !== void 0 ? {
      workflow: A$n(e.workflow)
    } : {}),
    ...(e.inputSchema !== void 0 ? {
      inputFields: e.inputSchema.fields.map(h_b)
    } : {}),
    mcpHints: e.mcpHints.map(t => ({
      name: t.name,
      ...(t.url !== void 0 ? {
        url: t.url
      } : {})
    }))
  };
}
var p_b = W({
  "template-view-from-wire.js"() {
    "use strict";

    I(), R$n();
  }
});
import { c as egr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tgr(e, t) {
  return {
    data: t,
    isLoading: e.isLoading,
    isFetching: e.isFetching,
    error: e.error,
    refetch: () => e.refetch()
  };
}
function Fxp(e, t) {
  const n = egr(5),
    i = Jmr(e, t);
  let r;
  n[0] !== i.data ? (r = i.data?.map(M$n).filter(m_b), n[0] = i.data, n[1] = r) : r = n[1];
  const s = r;
  let o;
  return n[2] !== s || n[3] !== i ? (o = tgr(i, s), n[2] = s, n[3] = i, n[4] = o) : o = n[4], o;
}
function m_b(e) {
  return e !== void 0;
}
function g_b(e, t, n) {
  const i = egr(7),
    r = Ljo(e, t, n),
    s = r.data;
  let o;
  e: {
    if (s === void 0) {
      o = void 0;
      break e;
    }
    let l;
    i[0] !== s.kind || i[1] !== s.summary || i[2] !== s.workflow ? (l = s.kind === "full" ? M$n(s.workflow) : Uub(s.summary), i[0] = s.kind, i[1] = s.summary, i[2] = s.workflow, i[3] = l) : l = i[3], o = l;
  }
  const a = o;
  let c;
  return i[4] !== a || i[5] !== r ? (c = tgr(r, a), i[4] = a, i[5] = r, i[6] = c) : c = i[6], c;
}
function f_b(e, t) {
  const n = egr(6),
    i = u_b(e, t),
    r = Qmr();
  let s;
  n[0] !== r || n[1] !== i.data ? (s = i.data?.filter(c => !r.has(c.id)).map(Oxp), n[0] = r, n[1] = i.data, n[2] = s) : s = n[2];
  const o = s;
  let a;
  return n[3] !== o || n[4] !== i ? (a = tgr(i, o), n[3] = o, n[4] = i, n[5] = a) : a = n[5], a;
}
function v_b(e, t) {
  const n = egr(5),
    i = Nxp(e, t),
    r = Qmr();
  let s;
  e: {
    if (i.data === void 0) {
      s = void 0;
      break e;
    }
    if (i.data === null || t !== null && r.has(t)) {
      s = null;
      break e;
    }
    let c;
    n[0] !== i.data ? (c = Oxp(i.data), n[0] = i.data, n[1] = c) : c = n[1], s = c;
  }
  const o = s;
  let a;
  return n[2] !== o || n[3] !== i ? (a = tgr(i, o), n[2] = o, n[3] = i, n[4] = a) : a = n[4], a;
}
var Bxp = W({
  "glass-automations-domain.react.js"() {
    "use strict";

    I(), RVo(), Njo(), q$n(), MVo(), Tmr(), p_b();
  }
});
function Uxp(e) {
  return e.flatMap(t => t.name.trim() === "" ? [] : [{
    name: t.name,
    ...(t.url !== void 0 && t.url !== "" ? {
      url: t.url
    } : {})
  }]);
}
function __b(e) {
  const t = e.workflow;
  if (t === void 0) return null;
  const n = A$n(t, {
      name: e.name,
      description: e.description,
      templateId: e.id
    }),
    i = Uxp(e.mcpHints ?? []);
  return i.length > 0 ? {
    ...n,
    templateMcpHints: i
  } : n;
}
function b_b(e) {
  const t = e.workflow;
  if (t === void 0) return null;
  const n = Uxp(e.mcpHints);
  return {
    ...t,
    name: e.name,
    description: e.description,
    templateId: e.id,
    ...(n.length > 0 ? {
      templateMcpHints: n
    } : {})
  };
}
var $xp = W({
  "glass-automations-template-prefill.js"() {
    "use strict";

    I(), R$n();
  }
});
import { c as y_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
function S_b(e) {
  const t = y_b(7),
    n = Ou(e, Fu),
    i = qi(m0);
  let r;
  t[0] !== n ? (r = a => n.writeText(a), t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = a => TIp(i, a), t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    writeClipboardText: r,
    confirmDeleteAutomation: s,
    persistPrefillWorkflowData: k_b,
    buildTemplatePrefillWorkflowData: b_b
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], o;
}
function k_b(e) {
  return exp(e);
}
var w_b = W({
  "glass-automations-list-platform.react.js"() {
    "use strict";

    I(), WR(), Ec(), IIp(), $xp(), _Vo(), Lp();
  }
});
import { c as C_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isTemplateGalleryCatalogReady as T_b } from "./workbench.anysphere-ui-automations.js";
function Hxp(e) {
  return e === "team" ? "all" : e === "evals" ? "evals" : "mine";
}
function E_b(e) {
  const t = C_b(22),
    {
      tab: n,
      isLoading: i,
      automationsError: r,
      templateCatalog: s
    } = e,
    o = qi(Yo);
  let a;
  t[0] !== s.data || t[1] !== s.error || t[2] !== s.isLoading ? (a = T_b({
    error: s.error,
    isLoading: s.isLoading,
    templates: s.data
  }), t[0] = s.data, t[1] = s.error, t[2] = s.isLoading, t[3] = a) : a = t[3];
  const c = a,
    l = !s.isLoading || s.error !== null || s.data !== void 0;
  let u;
  t[4] !== o || t[5] !== n || t[6] !== c ? (u = () => o.trackEvent("glass.automations.list_page_viewed", {
    scope: Hxp(n),
    templates_section_visible: c
  }), t[4] = o, t[5] = n, t[6] = c, t[7] = u) : u = t[7], fjo(u, !i && r === null && l);
  let h;
  t[8] !== o ? (h = () => {
    o.trackEvent("glass.automations.new_clicked", {
      cta_location: "header"
    });
  }, t[8] = o, t[9] = h) : h = t[9];
  const p = h;
  let g;
  t[10] !== o || t[11] !== n ? (g = x => {
    x === "team" && n !== "team" && o.trackEvent("glass.automations.team_tab_clicked", {
      previous_filter: Hxp(n)
    });
  }, t[10] = o, t[11] = n, t[12] = g) : g = t[12];
  const f = g;
  let v;
  t[13] !== o ? (v = (x, A) => {
    o.trackEvent("glass.automations.template_clicked", {
      template_id: x.id,
      section: A
    });
  }, t[13] = o, t[14] = v) : v = t[14];
  const b = v;
  let y;
  t[15] !== o ? (y = x => {
    o.trackEvent("glass.automations.template_modal.start_building", {
      template_id: x.id
    });
  }, t[15] = o, t[16] = y) : y = t[16];
  const w = y;
  let E;
  return t[17] !== p || t[18] !== f || t[19] !== b || t[20] !== w ? (E = {
    onCreateAgent: p,
    onTabChange: f,
    onTemplateSelected: b,
    onTemplateStartBuilding: w
  }, t[17] = p, t[18] = f, t[19] = b, t[20] = w, t[21] = E) : E = t[21], E;
}
var I_b = W({
    "glass-automations-list-telemetry.react.js"() {
      "use strict";

      I(), ea(), Ec(), vjo();
    }
  }),
  DVo,
  Wxp,
  Gxp = W({
    "change-monitor-card-copy.js"() {
      "use strict";

      I(), DVo = "Rollouts", Wxp = "Automatically monitor changes deployed to production.";
    }
  });
function x_b(e) {
  return jxp[e] ?? "running";
}
function A_b(e) {
  return Vxp[e] ?? "unknown";
}
function R_b(e) {
  return qxp[e] ?? "pending";
}
function M_b(e) {
  return zxp[e] ?? "unrecognized";
}
function D_b(e) {
  return e === void 0 ? "unspecified" : Kxp[e] ?? "unrecognized";
}
function P_b(e) {
  return {
    triggerType: A_b(e.triggerType),
    metadata: {
      ...e.metadata
    }
  };
}
function L_b(e) {
  const t = {
      actionType: e.actionType,
      metadata: {
        ...e.metadata
      },
      timestampSeconds: Number(e.timestamp)
    },
    n = R_b(e.status);
  return n === "error" ? {
    ...t,
    status: n,
    errorMessage: e.errorMessage
  } : {
    ...t,
    status: n
  };
}
function N_b(e) {
  return {
    code: M_b(e.code),
    title: e.title,
    message: e.message,
    ...(e.ctaLabel !== void 0 ? {
      ctaLabel: e.ctaLabel
    } : {}),
    ...(e.ctaPath !== void 0 ? {
      ctaPath: e.ctaPath
    } : {})
  };
}
function O_b(e) {
  return e.canRetry ? {
    kind: "eligible"
  } : {
    kind: "ineligible",
    reason: D_b(e.retryIneligibleReasonCode),
    ...(e.retryIneligibleReason !== void 0 ? {
      legacyReason: e.retryIneligibleReason
    } : {})
  };
}
function F_b(e) {
  const t = e.skipReason;
  if (!(t === void 0 || t === "")) return t.startsWith("mirror_echo_not_primary_forge") ? {
    kind: "mirrorEchoNotPrimaryForge",
    rawReason: t
  } : {
    kind: "other",
    rawReason: t
  };
}
function B_b(e) {
  const t = {
      uuid: e.uuid,
      automationId: e.automationId,
      backgroundComposerId: e.backgroundComposerId,
      createdAtSeconds: Number(e.createdAt),
      updatedAtSeconds: Number(e.updatedAt),
      ...(e.completedAt !== void 0 ? {
        completedAtSeconds: Number(e.completedAt)
      } : {}),
      triggers: (e.triggerMetadata?.entries ?? []).map(P_b),
      actions: (e.platformActions?.actions ?? []).map(L_b)
    },
    n = x_b(e.status);
  switch (n) {
    case "running":
    case "succeeded":
      return {
        ...t,
        status: n
      };
    case "failed":
      {
        const i = e.failureDetails !== void 0 ? N_b(e.failureDetails) : void 0;
        return {
          ...t,
          status: n,
          errorMessage: e.errorMessage,
          ...(i !== void 0 ? {
            failureDetails: i
          } : {}),
          retry: O_b(e)
        };
      }
    case "skipped":
      {
        const i = F_b(e);
        return {
          ...t,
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
var jxp,
  Vxp,
  qxp,
  zxp,
  Kxp,
  U_b = W({
    "automation-run-view-model.js"() {
      "use strict";

      I(), Fx(), jxp = {
        [uit.UNSPECIFIED]: "running",
        [uit.RUNNING]: "running",
        [uit.FAILED]: "failed",
        [uit.SUCCEEDED]: "succeeded",
        [uit.SKIPPED]: "skipped"
      }, Vxp = {
        [jte.UNSPECIFIED]: "unknown",
        [jte.GIT]: "git",
        [jte.SLACK]: "slack",
        [jte.LINEAR]: "linear",
        [jte.CRON]: "cron",
        [jte.WEBHOOK]: "webhook",
        [jte.SLACK_CHANNEL_CREATED]: "slackChannelCreated",
        [jte.PAGERDUTY]: "pagerduty",
        [jte.SENTRY]: "sentry",
        [jte.MICROSOFT_TEAMS]: "microsoftTeams",
        [jte.MICROSOFT_TEAMS_CHANNEL_CREATED]: "microsoftTeamsChannelCreated",
        [jte.SLACK_REACTION_ADDED]: "slackReactionAdded",
        [jte.EMAIL_RECEIVED]: "unknown"
      }, qxp = {
        [c1t.UNSPECIFIED]: "pending",
        [c1t.PENDING]: "pending",
        [c1t.SUCCESS]: "success",
        [c1t.ERROR]: "error",
        [c1t.SKIPPED]: "skipped"
      }, zxp = {
        [PN.UNSPECIFIED]: "unspecified",
        [PN.UNAUTHENTICATED_REPO_ACCESS]: "unauthenticatedRepoAccess",
        [PN.RESOURCE_EXHAUSTED]: "resourceExhausted",
        [PN.UNAVAILABLE]: "unavailable",
        [PN.CI_SIGNAL_FAILURE]: "ciSignalFailure",
        [PN.UNKNOWN]: "unknown",
        [PN.FAILED_TO_START_AGENT]: "failedToStartAgent",
        [PN.CANCELLED_BY_USER]: "cancelledByUser",
        [PN.CANCELLED_AUTOMATION_DISABLED]: "cancelledAutomationDisabled",
        [PN.CONCURRENT_LIMIT_EXCEEDED]: "concurrentLimitExceeded",
        [PN.BRANCH_NOT_FOUND]: "branchNotFound",
        [PN.MODEL_BLOCKED]: "modelBlocked",
        [PN.PRIVATE_WORKERS_DISABLED]: "privateWorkersDisabled",
        [PN.PRIVATE_WORKER_RESOURCE_EXHAUSTED]: "privateWorkerResourceExhausted",
        [PN.GITHUB_IP_ALLOWLIST]: "githubIpAllowlist",
        [PN.INVALID_REQUEST]: "invalidRequest",
        [PN.CLOUD_AGENT_PLAN_RESTRICTED]: "cloudAgentPlanRestricted",
        [PN.PRIVATE_WORKER_MISSING_REPO]: "privateWorkerMissingRepo",
        [PN.ENVIRONMENT_BUILD_FAILED]: "environmentBuildFailed",
        [PN.FORK_PR_UNSUPPORTED]: "forkPrUnsupported",
        [PN.PROTECTED_SCOPE_BLOCKED]: "protectedScopeBlocked",
        [PN.CANCELLED_SUPERSEDED_BY_NEWER_EVENT]: "cancelledSupersededByNewerEvent",
        [PN.USER_BLOCKED]: "userBlocked",
        [PN.PAYLOAD_TOO_LARGE]: "payloadTooLarge"
      }, Kxp = {
        [M5n.UNSPECIFIED]: "unspecified",
        [M5n.LAUNCH_CONTEXT_MISSING]: "launchContextMissing",
        [M5n.PERMISSION_DENIED]: "permissionDenied"
      };
    }
  });
import { c as Yxp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as $_b } from "./react-runtime/react/esm-index-production.js";
function H_b(e) {
  return e <= Qxp ? Zxp : !1;
}
function W_b(e, t) {
  const n = Yxp(15),
    i = HF(e),
    r = t.runKind ?? l1t.EXECUTION_RUNS,
    s = t.automationId,
    o = s === void 0 && t.ownerOnly === !0,
    a = F$n();
  let c;
  n[0] !== s || n[1] !== t.teamId || n[2] !== o || n[3] !== r ? (c = tu.allRunsScope({
    automationId: s,
    teamId: s === void 0 ? t.teamId : void 0,
    runKind: Number(r),
    ownerOnly: o
  }), n[0] = s, n[1] = t.teamId, n[2] = o, n[3] = r, n[4] = c) : c = n[4];
  let l;
  n[5] !== s || n[6] !== i || n[7] !== t.teamId || n[8] !== o || n[9] !== r ? (l = async p => {
    const {
        pageParam: g,
        signal: f
      } = p,
      b = await (await i()).listAllRuns(new iTo({
        ...(s !== void 0 ? {
          automationId: s
        } : {}),
        ...(s === void 0 && t.teamId !== void 0 ? {
          teamId: t.teamId
        } : {}),
        ...(o ? {
          ownerOnly: !0
        } : {}),
        limit: Xxp,
        runKind: r,
        ...(g !== void 0 && g !== "" ? {
          cursor: g
        } : {})
      }), {
        signal: f
      });
    return {
      runs: b.runs.map(V_b),
      nextCursor: b.nextCursor !== void 0 && b.nextCursor !== "" ? b.nextCursor : void 0
    };
  }, n[5] = s, n[6] = i, n[7] = t.teamId, n[8] = o, n[9] = r, n[10] = l) : l = n[10];
  const u = a && (t.enabled ?? !0);
  let h;
  return n[11] !== c || n[12] !== l || n[13] !== u ? (h = {
    queryKey: c,
    queryFn: l,
    getNextPageParam: j_b,
    initialPageParam: void 0,
    enabled: u,
    staleTime: 1e4,
    refetchInterval: G_b,
    refetchIntervalInBackground: !1,
    refetchOnWindowFocus: !0
  }, n[11] = c, n[12] = l, n[13] = u, n[14] = h) : h = n[14], F$o(h);
}
function G_b(e) {
  return H_b(e.state.data?.pages.length ?? 0);
}
function j_b(e) {
  return e.nextCursor;
}
function V_b(e) {
  return {
    runVm: B_b(e),
    workflowName: "Untitled Agent",
    workflowUuid: e.automationId
  };
}
function q_b(e, t) {
  const n = Yxp(22),
    i = t.runKind ?? l1t.EXECUTION_RUNS;
  let r;
  n[0] !== t.automationId || n[1] !== t.enabled || n[2] !== t.ownerOnly || n[3] !== t.teamId || n[4] !== i ? (r = {
    automationId: t.automationId,
    teamId: t.teamId,
    ownerOnly: t.ownerOnly,
    runKind: i,
    enabled: t.enabled
  }, n[0] = t.automationId, n[1] = t.enabled, n[2] = t.ownerOnly, n[3] = t.teamId, n[4] = i, n[5] = r) : r = n[5];
  const s = W_b(e, r),
    {
      data: o,
      hasNextPage: a,
      isFetchingNextPage: c,
      fetchNextPage: l,
      isLoading: u,
      refetch: h
    } = s;
  let p;
  n[6] !== o?.pages ? (p = o?.pages.flatMap(z_b) ?? [], n[6] = o?.pages, n[7] = p) : p = n[7];
  const g = p,
    f = g.length;
  let v, b;
  n[8] !== l || n[9] !== a || n[10] !== c || n[11] !== f ? (v = () => {
    a && !c && f < PVo && l();
  }, b = [a, c, l, f], n[8] = l, n[9] = a, n[10] = c, n[11] = f, n[12] = v, n[13] = b) : (v = n[12], b = n[13]), $_b(v, b);
  const y = f >= PVo && a === !0,
    w = o !== void 0 && (a !== !0 || y) && !c;
  let E;
  n[14] !== h ? (E = () => h(), n[14] = h, n[15] = E) : E = n[15];
  let x;
  return n[16] !== y || n[17] !== w || n[18] !== u || n[19] !== g || n[20] !== E ? (x = {
    runsWithWorkflow: g,
    isFullyLoaded: w,
    budgetReached: y,
    isLoading: u,
    refetch: E
  }, n[16] = y, n[17] = w, n[18] = u, n[19] = g, n[20] = E, n[21] = x) : x = n[21], x;
}
function z_b(e) {
  return e.runs;
}
var Xxp,
  PVo,
  Zxp,
  Qxp,
  K_b = W({
    "use-all-runs-query.react.js"() {
      "use strict";

      I(), mg(), Fx(), my(), U_b(), rQt(), CB(), Xxp = 50, PVo = 2e3, Zxp = 3e4, Qxp = 10;
    }
  });
import { c as Y_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
function X_b(e) {
  const t = Y_b(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => await (await n()).cancelAllAutomationRuns(new pTo({
    automationId: a
  })), t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = (a, c) => {
    i.invalidateQueries({
      queryKey: tu.allRuns()
    }), i.invalidateQueries({
      queryKey: tu.runSummary({
        automationId: c
      })
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var Z_b = W({
  "use-cancel-all-automation-runs-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as Q_b } from "./react-runtime/react/esm-compiler-runtime-production.js";
function J_b(e) {
  const t = Q_b(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => await (await n()).cancelAutomationRun(new hTo({
    backgroundComposerId: a
  })), t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: tu.allRuns()
    }), i.invalidateQueries({
      queryKey: [...tu.all, "runSummary"]
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var ebb = W({
  "use-cancel-automation-run-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as tbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function nbb(e) {
  const t = tbb(8),
    n = HF(e),
    i = dE(),
    {
      creationSource: r
    } = W2e();
  let s;
  t[0] !== r || t[1] !== n ? (s = async c => {
    const u = await (await n()).createWorkflowFromTemplate(new bTo({
      templateId: c.templateId,
      name: c.name,
      description: c.description,
      inputValues: new fTo({
        values: c.inputValues
      }),
      creationSource: c.creationSource ?? r
    }));
    if (u.workflow === void 0) throw new Error("Failed to create automation from template");
    return u.workflow;
  }, t[0] = r, t[1] = n, t[2] = s) : s = t[2];
  let o;
  t[3] !== i ? (o = c => {
    const l = new QTe({
      workflow: c
    });
    i.setQueriesData({
      queryKey: tu.lists()
    }, u => u !== void 0 ? [...u, l] : u), i.invalidateQueries({
      queryKey: tu.lists()
    });
  }, t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, t[5] = s, t[6] = o, t[7] = a) : a = t[7], WN(a);
}
var ibb = W({
  "use-create-workflow-from-template-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), Ost(), CB();
  }
});
import { c as rbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sbb(e) {
  const t = rbb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n()).deleteAutomationMemory(new aTo({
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
      conflict: l.conflict,
      content: l.content,
      version: l.version ?? null,
      files: l.files.map(obb)
    };
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = (a, c) => {
    i.setQueryData(tu.memories(c.automationId), a.files), i.setQueryData(tu.memory({
      workflowUuid: c.automationId,
      file: c.file
    }), a.conflict ? {
      file: c.file,
      content: a.content,
      version: a.version
    } : null), i.invalidateQueries({
      queryKey: tu.memories(c.automationId)
    }), i.invalidateQueries({
      queryKey: tu.memory({
        workflowUuid: c.automationId,
        file: c.file
      })
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
function obb(e) {
  return {
    file: e
  };
}
var abb = W({
  "use-delete-automation-memory-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as cbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lbb(e, t) {
  const n = cbb(12),
    i = HF(e),
    {
      automationId: r,
      file: s,
      enabled: o
    } = t;
  let a;
  n[0] !== r || n[1] !== s ? (a = tu.memory({
    workflowUuid: r ?? "",
    file: s ?? ""
  }), n[0] = r, n[1] = s, n[2] = a) : a = n[2];
  let c;
  n[3] !== r || n[4] !== s || n[5] !== i ? (c = async p => {
    const {
      signal: g
    } = p;
    if (r === null || s === null) return null;
    const v = await (await i()).getAutomationMemory(new sTo({
      automationId: r,
      file: s
    }), {
      signal: g
    });
    return {
      file: v.file,
      content: v.content,
      version: v.version ?? null
    };
  }, n[3] = r, n[4] = s, n[5] = i, n[6] = c) : c = n[6];
  const l = o && r !== null && s !== null;
  let u;
  n[7] === Symbol.for("react.memo_cache_sentinel") ? (u = XE(2), n[7] = u) : u = n[7];
  let h;
  return n[8] !== a || n[9] !== c || n[10] !== l ? (h = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: 0,
    refetchOnWindowFocus: !1,
    retry: u
  }, n[8] = a, n[9] = c, n[10] = l, n[11] = h) : h = n[11], yb(h);
}
var ubb = W({
  "use-get-automation-memory-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), Bv(), my(), CB();
  }
});
import { c as dbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hbb(e, t, n) {
  const i = dbb(10),
    r = HF(e);
  let s;
  i[0] !== t ? (s = tu.memories(t ?? ""), i[0] = t, i[1] = s) : s = i[1];
  let o;
  i[2] !== t || i[3] !== r ? (o = async u => {
    const {
      signal: h
    } = u;
    return t === null ? [] : (await (await r()).listAutomationMemories(new rTo({
      automationId: t
    }), {
      signal: h
    })).files.map(pbb);
  }, i[2] = t, i[3] = r, i[4] = o) : o = i[4];
  const a = n && t !== null;
  let c;
  i[5] === Symbol.for("react.memo_cache_sentinel") ? (c = XE(2), i[5] = c) : c = i[5];
  let l;
  return i[6] !== s || i[7] !== o || i[8] !== a ? (l = {
    queryKey: s,
    queryFn: o,
    enabled: a,
    staleTime: 5e3,
    refetchOnWindowFocus: !0,
    retry: c
  }, i[6] = s, i[7] = o, i[8] = a, i[9] = l) : l = i[9], yb(l);
}
function pbb(e) {
  return {
    file: e
  };
}
var mbb = W({
  "use-list-automation-memories-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), Bv(), my(), CB();
  }
});
import { c as gbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as fbb } from "./workbench.anysphere-ui-automations.js";
import { orderBranchNamesForQuery as vbb, resolvePinnedBranch as _bb, selectOriginBranches as bbb } from "./workbench.anysphere-ui-automations.js";
function ybb(e, t) {
  const n = gbb(31),
    i = fbb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId,
    c = t.owner,
    l = t.name;
  let u, h, p;
  n[0] !== a || n[1] !== l || n[2] !== t.searchQuery || n[3] !== c || n[4] !== o ? (u = t.searchQuery?.trim() ?? "", p = yb, h = tu.originRepositoryBranches({
    authId: a,
    teamId: o,
    owner: c,
    name: l,
    search: u
  }), n[0] = a, n[1] = l, n[2] = t.searchQuery, n[3] = c, n[4] = o, n[5] = u, n[6] = h, n[7] = p) : (u = n[5], h = n[6], p = n[7]);
  let g;
  n[8] !== r || n[9] !== l || n[10] !== c || n[11] !== u ? (g = async D => {
    const {
        signal: L
      } = D,
      O = await r.originClient(),
      F = new Tc({
        org: c,
        name: l
      }),
      [H, B] = await Promise.all([O.getRepo(new c7n({
        identifier: F
      }), {
        signal: L
      }), O.listRefs(new LUo({
        identifier: F,
        filter: $dr.BRANCHES,
        namesOnly: !0
      }), {
        signal: L
      })]),
      G = bbb(B.refs, H.repository?.defaultBranch || void 0),
      j = _bb(G.branches, G.defaultBranch),
      q = u.toLowerCase(),
      z = q.length > 0 ? G.branches.filter(Z => Z.toLowerCase().includes(q)) : G.branches;
    return {
      branches: vbb(z, q, j).map(Z => ({
        name: Z,
        isDefault: G.defaultBranch !== void 0 && G.defaultBranch !== "" && Z === G.defaultBranch
      })),
      defaultBranch: G.defaultBranch,
      isEmptyRepo: G.branches.length === 0
    };
  }, n[8] = r, n[9] = l, n[10] = c, n[11] = u, n[12] = g) : g = n[12];
  let f;
  n[13] !== s || n[14] !== a || n[15] !== l || n[16] !== t.enabled || n[17] !== c ? (f = t.enabled !== !1 && c !== "" && l !== "" && s.isAuthenticated() && a !== "", n[13] = s, n[14] = a, n[15] = l, n[16] = t.enabled, n[17] = c, n[18] = f) : f = n[18];
  let v;
  n[19] === Symbol.for("react.memo_cache_sentinel") ? (v = XE(2), n[19] = v) : v = n[19];
  let b;
  n[20] !== h || n[21] !== g || n[22] !== f ? (b = {
    queryKey: h,
    queryFn: g,
    enabled: f,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: v
  }, n[20] = h, n[21] = g, n[22] = f, n[23] = b) : b = n[23];
  const y = p(b);
  let w;
  n[24] !== y.data?.branches ? (w = y.data?.branches ?? [], n[24] = y.data?.branches, n[25] = w) : w = n[25];
  const E = w,
    x = y.data?.defaultBranch,
    A = y.data?.isEmptyRepo ?? !1;
  let M;
  return n[26] !== E || n[27] !== y || n[28] !== x || n[29] !== A ? (M = {
    ...y,
    branches: E,
    defaultBranch: x,
    isEmptyRepo: A
  }, n[26] = E, n[27] = y, n[28] = x, n[29] = A, n[30] = M) : M = n[30], M;
}
var Sbb = W({
  "use-origin-repository-branches-query.react.js"() {
    "use strict";

    I(), mg(), lZt(), kup(), EH(), D2e(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as kbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as wbb } from "./workbench.anysphere-ui-automations.js";
function Cbb(e, t) {
  const n = kbb(32),
    i = wbb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId,
    c = t.repoUrl ?? "";
  let l, u, h, p;
  if (n[0] !== a || n[1] !== t.onlyUserBranches || n[2] !== t.searchQuery || n[3] !== c || n[4] !== o) {
    l = t.searchQuery?.trim() ?? "";
    const L = t.onlyUserBranches === !0;
    u = L && l === "", p = F$o, h = tu.repositoryBranches({
      authId: a,
      teamId: o,
      repoUrl: c,
      search: l,
      onlyUserBranches: L
    }), n[0] = a, n[1] = t.onlyUserBranches, n[2] = t.searchQuery, n[3] = c, n[4] = o, n[5] = l, n[6] = u, n[7] = h, n[8] = p;
  } else l = n[5], u = n[6], h = n[7], p = n[8];
  let g;
  n[9] !== r || n[10] !== c || n[11] !== l || n[12] !== u || n[13] !== o ? (g = async L => {
    const {
        pageParam: O,
        signal: F
      } = L,
      B = await (await r.backgroundComposerClient()).getRepositoryBranches(new KOn({
        repoUrl: c,
        page: O,
        ...(l !== "" ? {
          query: l
        } : {}),
        onlyUserBranches: u,
        ...(o !== void 0 ? {
          teamId: o
        } : {})
      }), {
        signal: F
      });
    return {
      branches: B.branches.map(Ibb),
      hasMore: B.hasMore,
      page: O,
      isEmptyRepo: B.isEmptyRepo,
      bootstrapBranch: B.bootstrapBranch !== "" ? B.bootstrapBranch : void 0
    };
  }, n[9] = r, n[10] = c, n[11] = l, n[12] = u, n[13] = o, n[14] = g) : g = n[14];
  let f;
  n[15] !== s || n[16] !== a || n[17] !== t.enabled || n[18] !== c ? (f = t.enabled !== !1 && c !== "" && s.isAuthenticated() && a !== "", n[15] = s, n[16] = a, n[17] = t.enabled, n[18] = c, n[19] = f) : f = n[19];
  let v;
  n[20] === Symbol.for("react.memo_cache_sentinel") ? (v = XE(2), n[20] = v) : v = n[20];
  let b;
  n[21] !== h || n[22] !== g || n[23] !== f ? (b = {
    queryKey: h,
    queryFn: g,
    initialPageParam: 1,
    getNextPageParam: Ebb,
    enabled: f,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: v
  }, n[21] = h, n[22] = g, n[23] = f, n[24] = b) : b = n[24];
  const y = p(b);
  let w;
  n[25] !== y.data?.pages ? (w = y.data?.pages.flatMap(Tbb) ?? [], n[25] = y.data?.pages, n[26] = w) : w = n[26];
  const E = w,
    x = y.data?.pages[0],
    A = x?.isEmptyRepo ?? !1,
    M = x?.bootstrapBranch;
  let D;
  return n[27] !== M || n[28] !== E || n[29] !== A || n[30] !== y ? (D = {
    ...y,
    branches: E,
    isEmptyRepo: A,
    bootstrapBranch: M
  }, n[27] = M, n[28] = E, n[29] = A, n[30] = y, n[31] = D) : D = n[31], D;
}
function Tbb(e) {
  return e.branches;
}
function Ebb(e) {
  return e.hasMore ? e.page + 1 : void 0;
}
function Ibb(e) {
  return {
    name: e.name,
    isDefault: e.isDefault
  };
}
var xbb = W({
  "use-repository-branches-query.react.js"() {
    "use strict";

    I(), mg(), Rp(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as Abb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Rbb } from "./workbench.anysphere-ui-automations.js";
function Mbb(e, t) {
  const n = Abb(27),
    i = Rbb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId,
    c = t.repoUrl ?? "",
    l = t.originRepoIdentifier !== void 0,
    u = t.originRepoIdentifier?.owner ?? "",
    h = t.originRepoIdentifier?.name ?? "";
  let p;
  n[0] !== a || n[1] !== l || n[2] !== h || n[3] !== u || n[4] !== c || n[5] !== o ? (p = l ? tu.originRepositoryDefaultBranch({
    authId: a,
    teamId: o,
    owner: u,
    name: h
  }) : tu.repositoryDefaultBranch({
    authId: a,
    teamId: o,
    repoUrl: c
  }), n[0] = a, n[1] = l, n[2] = h, n[3] = u, n[4] = c, n[5] = o, n[6] = p) : p = n[6];
  let g;
  n[7] !== r || n[8] !== l || n[9] !== h || n[10] !== u || n[11] !== c || n[12] !== o ? (g = async w => {
    const {
      signal: E
    } = w;
    if (l) return {
      defaultBranch: (await (await r.originClient()).getRepo(new c7n({
        identifier: new Tc({
          org: u,
          name: h
        })
      }), {
        signal: E
      })).repository?.defaultBranch ?? "",
      isEmptyRepo: !1
    };
    const A = await (await r.backgroundComposerClient()).getRepositoryDefaultBranch(new Pho({
      repoUrl: c,
      ...(o !== void 0 ? {
        teamId: o
      } : {})
    }), {
      signal: E
    });
    return {
      defaultBranch: A.defaultBranch,
      isEmptyRepo: A.isEmptyRepo
    };
  }, n[7] = r, n[8] = l, n[9] = h, n[10] = u, n[11] = c, n[12] = o, n[13] = g) : g = n[13];
  let f;
  n[14] !== s || n[15] !== a || n[16] !== l || n[17] !== h || n[18] !== t.enabled || n[19] !== u || n[20] !== c ? (f = t.enabled !== !1 && (l ? u !== "" && h !== "" : c !== "") && s.isAuthenticated() && a !== "", n[14] = s, n[15] = a, n[16] = l, n[17] = h, n[18] = t.enabled, n[19] = u, n[20] = c, n[21] = f) : f = n[21];
  let v;
  n[22] === Symbol.for("react.memo_cache_sentinel") ? (v = XE(2), n[22] = v) : v = n[22];
  let b;
  return n[23] !== p || n[24] !== g || n[25] !== f ? (b = {
    queryKey: p,
    queryFn: g,
    enabled: f,
    staleTime: 3e5,
    gcTime: 864e5,
    refetchOnWindowFocus: !1,
    retry: v
  }, n[23] = p, n[24] = g, n[25] = f, n[26] = b) : b = n[26], yb(b);
}
var Dbb = W({
  "use-repository-default-branch-query.react.js"() {
    "use strict";

    I(), mg(), Rp(), EH(), D2e(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as Pbb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lbb(e) {
  const t = Pbb(7),
    n = HF(e),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => await (await n()).retryAutomationRun(new mTo({
    runUuid: a
  })), t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = () => {
    i.invalidateQueries({
      queryKey: tu.allRuns()
    }), i.invalidateQueries({
      queryKey: [...tu.all, "runSummary"]
    });
  }, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var Nbb = W({
  "use-retry-automation-run-mutation.react.js"() {
    "use strict";

    I(), mg(), Fx(), my(), CB();
  }
});
import { c as Obb } from "./react-runtime/react/esm-compiler-runtime-production.js";