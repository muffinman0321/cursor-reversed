function jWw(t, e) {
  const n = [];
  for (const [i, r] of t.entries()) {
    const s = e[i] ?? "pending";
    if (s === "pending") return {
      files: [],
      isDetecting: !0
    };
    s !== "missing" && n.push({
      repoUrl: r,
      environmentJson: s.environmentJson
    });
  }
  return {
    files: n,
    isDetecting: !1
  };
}
var V5v,
  $Ww = L({
    "repo-environment-json-files.ts"() {
      "use strict";

      E(), V5v = 5;
    }
  }),
  _2t = L({
    "index.ts"() {
      E(), fWw(), vWw(), yWw(), IWw(), LWw(), UWw(), $Ww();
    }
  });
function K5v(t) {
  const e = t.toolFormerData,
    n = e?.toolCall?.tool;
  if (e === void 0 || n?.case !== "mcpToolCall") return;
  const i = n.value,
    r = i.result?.result;
  return {
    providerIdentifier: i.args?.providerIdentifier ?? "",
    toolName: i.args?.toolName ?? "",
    toolCallId: i.args?.toolCallId?.trim() || e.toolCallId?.trim() || void 0,
    argumentsValue: Object.fromEntries(Object.entries(i.args?.args ?? {}).map(([s, o]) => [s, HWw(o)])),
    succeeded: r?.case === "success" && r.value.isError !== !0
  };
}
function m3s(t) {
  const e = K5v(t);
  if (e !== void 0) return [e];
  const n = [];
  for (const i of t.toolResults ?? []) {
    const r = i?.toolCall?.params;
    if (r?.case !== "mcpParams") continue;
    const s = i?.error === void 0 && i?.result?.result?.case === "mcpResult" ? i.result.result.value.selectedTool : void 0;
    for (const o of r.value.tools) n.push({
      providerIdentifier: o.serverName,
      toolName: o.name,
      toolCallId: i?.toolCallId?.trim() || void 0,
      argumentsValue: WWw(o.parameters),
      succeeded: s === o.name
    });
  }
  return n;
}
function HWw(t) {
  try {
    return t.toJson();
  } catch {
    return;
  }
}
function WWw(t) {
  try {
    return JSON.parse(t);
  } catch {
    return t;
  }
}
var Y5v = L({
  "environment-setup-mcp-call-adapter.js"() {
    "use strict";

    E();
  }
});
function X5v() {
  return "environment";
}
function Q5v(t) {
  return t.requestedTarget === "team" && (!t.hasTeam || t.isTeamEnvironmentWriteRestricted) ? "personal" : t.requestedTarget;
}
async function GWw({
  bcId: t,
  updateBackgroundComposerEnvironment: e
}) {
  await e({
    bcId: t,
    replace: !0
  });
}
function $sc(t) {
  return `Failed to sync saved secrets to the running VM: ${t instanceof Error && t.message.trim().length > 0 ? t.message : "Unknown error"}`;
}
function Z5v(t) {
  if (t === void 0 || t.trim().length === 0) return Hsc;
  const e = YYa(t);
  return e === void 0 ? Hsc : {
    egressAllowlist: dGw(e.egressAllowlist),
    egressMode: typeof e.egressMode == "string" && _jk(e.egressMode) ? e.egressMode : void 0,
    snapshotId: typeof e.snapshot == "string" && e.snapshot.trim().length > 0 ? e.snapshot : void 0,
    installScript: J6n(e.install) ?? "",
    startScript: J6n(e.start) ?? ""
  };
}
function qWw(t) {
  return {
    target: t.target === "team" ? pes.TEAM : pes.PERSONAL,
    bcId: t.bcId,
    repoUrl: t.repoUrl,
    installCommand: t.installCommand,
    startCommand: t.startCommand,
    environmentBuildId: t.environmentBuildId,
    environmentName: t.environmentName,
    repoConfig: t.repoConfig === void 0 ? void 0 : {
      repos: t.repoConfig.repos.map(e => ({
        ...e
      }))
    },
    environmentPublicId: t.environmentPublicId,
    egressConfig: t.egressConfig === void 0 ? void 0 : {
      mode: YWw(t.egressConfig.mode),
      allowlist: [...t.egressConfig.allowlist]
    },
    ...(t.target === "team" ? {
      scmRepoNodeId: t.scmRepoNodeId,
      gitEnterpriseUuid: t.gitEnterpriseUuid
    } : {})
  };
}
async function zWw({
  activeDraftEnvironment: t,
  planArgs: e,
  resolveDraftEnvironment: n
}) {
  const {
    target: i
  } = e;
  let r = j5v({
    ...e,
    draftEnvironmentResolution: t !== void 0 && t.target === i ? {
      kind: "resolved",
      environment: {
        scope: t.target,
        environmentPublicId: t.publicId
      }
    } : {
      kind: "not_resolved"
    }
  });
  if (r.kind === "needs_draft_environment") {
    const s = await n(i);
    r = j5v({
      ...e,
      draftEnvironmentResolution: {
        kind: "resolved",
        environment: s === void 0 ? void 0 : {
          scope: s.target,
          environmentPublicId: s.publicId
        }
      }
    });
  }
  return r.kind === "invalid" ? {
    kind: "error",
    message: bWw(r.reason)
  } : r.kind === "needs_draft_environment" ? {
    kind: "error",
    message: "Failed to resolve environment save target."
  } : {
    kind: "request",
    request: qWw(r.plan)
  };
}
function VWw(t, {
  baselineInstallScript: e,
  baselineStartScript: n,
  bcId: i,
  proposalRevision: r
}) {
  return W5v(H5v(t, {
    bcId: i,
    proposalRevision: r,
    installScript: e
  }), {
    bcId: i,
    proposalRevision: r,
    startScript: n
  });
}
function KWw(t) {
  const e = t.isSaving || t.isInstallScriptLoading || !t.isSavedToTarget && !t.isSaveEnvironmentReady && !(t.generalizedEnvSetupEnabled && t.hasBeenSaveReady);
  return {
    isSaveEnvironmentBusy: e,
    isTabSaveButtonVisible: t.generalizedEnvSetupEnabled ? !0 : !t.isUpToDate,
    isTabSaveButtonDisabled: e || t.generalizedEnvSetupEnabled && t.isUpToDate
  };
}
function YWw(t) {
  switch (t) {
    case "allow_all":
      return vpe.ALLOW_ALL;
    case "default_with_network_settings":
      return vpe.DEFAULT_WITH_NETWORK_SETTINGS;
    case "network_settings_only":
      return vpe.NETWORK_SETTINGS_ONLY;
    case "parent_plus_network_settings":
      return vpe.PARENT_PLUS_NETWORK_SETTINGS;
    default:
      return t;
  }
}
function XWw(t) {
  const e = t.environmentVersionPublicId?.trim() ?? "";
  return t.isEnvironmentVersionDatabaseSaved && e.length > 0 ? e : t.sessionDraftPublicId ?? t.savedPersonalEnvironmentPublicId ?? t.savedTeamEnvironmentPublicId ?? t.serverResolvedSetupDraftPublicId ?? t.environmentVersionPublicId;
}
function QWw({
  hasBeenSaveReady: t,
  isAgentRunning: e,
  isEnvironmentSaved: n,
  isSaveEnvironmentReady: i
}) {
  return e && !n && !i && !t;
}
function J5v(t) {
  try {
    const e = new URL(t);
    return `${e.hostname}${e.pathname}`.replace(/\.git$/, "");
  } catch {
    return t.replace(/\.git$/, "");
  }
}
function eFv(t) {
  return FVt(nFv(t.level));
}
function ZWw({
  ownerKind: t,
  repoUrls: e,
  requestedSecretNames: n,
  scopedToRepos: i,
  secretName: r
}) {
  if (!new Set(DPe(n)).has(r.trim())) return !1;
  if (t === "environment") return !0;
  const o = Z9i(i);
  if (o.length === 0) return !0;
  const a = new Set(Z9i(e));
  return o.some(l => a.has(l));
}
function tFv({
  requestedSecretNames: t,
  rows: e
}) {
  let n = e.length > 0 ? [...e] : BAn();
  if (t.length > 0) {
    const i = e.filter(o => o.name.trim().length > 0 || o.value.trim().length > 0),
      r = new Set(i.map(o => o.name.trim()).filter(Boolean)),
      s = t.filter(o => !r.has(o));
    n = s.length > 0 ? [...i, ...BAn(s)] : i.length === e.length ? n : i;
  }
  return bal(n);
}
function nFv(t) {
  switch (t) {
    case gpe.ENVIRONMENT_VARIABLE:
      return oEt;
    case gpe.INJECTED_SECRET:
    case gpe.UNSPECIFIED:
      return g4e;
    case gpe.BUILD_SECRET:
      return Fat;
    default:
      return t;
  }
}
function iFv(t) {
  switch (t) {
    case oEt:
      return gpe.ENVIRONMENT_VARIABLE;
    case g4e:
      return gpe.INJECTED_SECRET;
    case Fat:
      return gpe.BUILD_SECRET;
    default:
      return t;
  }
}
function JWw({
  activeScope: t,
  environmentSecrets: e,
  personalSecrets: n,
  repoUrls: i,
  teamSecrets: r
}) {
  const s = t === "all_repos" ? () => !0 : l => hGw({
      repoUrls: i,
      secret: l
    }),
    o = new Map(),
    a = (l, c, u) => l.filter(s).map(d => {
      const h = `${c}:${d.id}:${d.name}`,
        p = o.get(h) ?? 0;
      return o.set(h, p + 1), {
        ownerKind: u,
        rowKey: p === 0 ? h : `${h}:${p}`,
        scopeLabel: c,
        secret: d
      };
    });
  return [...a(n, "Personal", "personal"), ...a(r, "Team", "team"), ...a(e, "Environment", "environment")];
}
function eGw({
  repos: t,
  repoUrls: e
}) {
  const n = new Set(Z9i(e));
  return t.some(i => i.fileExists && n.has(tf(i.repoUrl)));
}
function tGw(t, e) {
  let n;
  for (const i of t ?? []) {
    if (e.generalizedEnvSetupEnabled) {
      const r = rGw(i);
      if (r !== void 0) {
        n = r;
        continue;
      }
    }
    for (const r of i.toolResults) {
      if (r.toolName !== "setup_vm_environment" && r.toolCall?.name !== "setup_vm_environment") continue;
      const s = oFv(r.rawArgs) ?? oFv(r.args);
      s !== void 0 && (n = s);
    }
  }
  return n;
}
function nGw(t) {
  return t?.some(e => e.toolResults.some(n => n.toolName === "setup_vm_environment" || n.toolCall?.name === "setup_vm_environment")) ?? !1;
}
function rFv(t, e) {
  return e.generalizedEnvSetupEnabled || nGw(t) ? "complete" : "interrupted";
}
function iGw(t) {
  return (t ?? []).flatMap(e => m3s(e));
}
function rGw(t) {
  let e;
  for (const n of m3s(t)) {
    const i = Fsc(n);
    i !== null && (e = i.installScript);
  }
  return e;
}
function sFv(t, e) {
  const {
      generalizedEnvSetupEnabled: n
    } = e,
    i = [];
  let r = !1,
    s = !1;
  const {
    conversationMap: o,
    fullConversationHeadersOnly: a
  } = t;
  for (let l = 0, c = a.length; l < c; l++) {
    const u = a[l];
    if (!u) continue;
    const d = o[u.bubbleId];
    if (!d) continue;
    if (n && !s) {
      for (const p of m3s(d)) if (N5v(p)) {
        s = !0;
        break;
      }
    }
    const h = lGw(d);
    r = r || h, i.push({
      bubbleId: u.bubbleId,
      ...(n ? {
        envSetupMcpActionRequest: cWw(K5v(d))
      } : {}),
      isDone: oGw(d, e),
      isSetupVmEnvironmentToolResult: h,
      richText: d.richText,
      role: sGw(d.type),
      text: d.text
    });
  }
  return {
    ...lWw({
      conversation: i,
      generalizedEnvSetupEnabled: n,
      isActionSubmissionPersisted: l => cGw(t.composerId, l),
      isAgentRunning: e.isAgentRunning,
      isEnvironmentSetupAgent: !0,
      parseActionsFromMessageText: l => QHw(l)?.actions ?? null
    }),
    hasSetupVmEnvironmentToolResult: r,
    hasSuccessfulEnvironmentJsonProposal: s
  };
}
function sGw(t) {
  return t === qr.AI ? "ai" : t === qr.HUMAN ? "human" : "other";
}
function oGw(t, e) {
  return t.isDone !== void 0 || t.type !== qr.AI ? t.isDone : e.isAgentRunning ? !1 : aGw(t).includes("<env_setup_actions");
}
function aGw(t) {
  return t.text.trim().length > 0 ? t.text : t.richText ?? "";
}
function lGw(t) {
  return t.agentMessageType === "toolCall" && t.agentToolCall?.tool?.case === "setupVmEnvironmentToolCall" ? !0 : t.toolResults?.some(e => e.toolName === "setup_vm_environment" || e.toolCall?.name === "setup_vm_environment") ?? !1;
}
function cGw(t, e) {
  try {
    return JHw({
      actionSignatureHash: e,
      getStorageItem: n => Ut.localStorage.getItem(n),
      scopeId: t
    });
  } catch {
    return !1;
  }
}
function oFv(t) {
  if (!(t === void 0 || t.trim().length === 0)) try {
    const e = JSON.parse(t);
    return aFv(e);
  } catch {
    return;
  }
}
function aFv(t) {
  if (uGw(t)) return J6n(t.updateCommand) ?? J6n(t.update_command) ?? J6n(t.installCommand) ?? J6n(t.install_command) ?? aFv(t.args ?? null);
}
function J6n(t) {
  if (typeof t == "string") return t.trim().length > 0 ? t : void 0;
}
function uGw(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function dGw(t) {
  return Array.isArray(t) ? DPe(t.filter(e => typeof e == "string")) : [];
}
function hGw({
  repoUrls: t,
  secret: e
}) {
  if (e.scopedToRepos.length === 0) return !0;
  const n = new Set(Z9i(t));
  return Z9i(e.scopedToRepos).some(i => n.has(i));
}
function Z9i(t) {
  return DPe(t.map(e => tf(e)));
}
var Hsc,
  e5n = L({
    "environment-setup-tab-helpers.js"() {
      "use strict";

      E(), _2t(), lp(), D5v(), zo(), Hu(), ju(), Mu(), Ns(), S_(), Y5v(), Hsc = {
        egressAllowlist: [],
        egressMode: void 0,
        snapshotId: void 0,
        installScript: "",
        startScript: ""
      };
    }
  });
function pGw() {
  b7.clear();
}
var lFv,
  b7,
  t5n = L({
    "environment-query-client.js"() {
      "use strict";

      E(), xh(), pf(), lFv = rS(2, Cat), b7 = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: lFv,
            staleTime: 3e4
          }
        }
      });
    }
  });
function f3s(t) {
  return [...new Set(t.map(e => e.trim()).filter(Boolean))].sort();
}
var Hy,
  n5n = L({
    "environment-query-keys.js"() {
      "use strict";

      E(), Hy = {
        all: ["environment"],
        secretsRoot: () => ["environment-secrets"],
        secrets: t => [...Hy.secretsRoot(), t],
        teamBackgroundAgentSettings: t => [...Hy.all, "team-background-agent-settings", t ?? "none"],
        personalEnvironmentWrites: t => [...Hy.all, "personal-environment-writes", t ?? "none"],
        isTeamAdmin: t => [...Hy.all, "is-team-admin", t ?? "none"],
        logical: t => [...Hy.all, "logical", {
          includeEnvironmentJson: t.includeEnvironmentJson === !0,
          limit: t.limit,
          filterRepoUrls: f3s(t.filterRepoUrls ?? [])
        }],
        draft: (t, e) => [...Hy.all, "draft", t, e],
        setupDraftForEgressDisplay: t => [...Hy.all, "setup-draft-egress-display", t],
        reposWithLocalEnvironment: () => [...Hy.all, "repos-with-local-environment"],
        repoEnvironmentJson: (t, e) => [...Hy.all, "repo-environment-json", t, e],
        repoEnvironmentJsonFiles: (t, e) => [...Hy.all, "repo-environment-json-files", [...t], e],
        setupComposersRoot: () => [...Hy.all, "setup-composers"],
        setupComposers: t => [...Hy.setupComposersRoot(), t.limit ?? "default", t.teamId ?? "none"],
        snapshotStatusesByBcId: t => [...Hy.all, "snapshot-statuses-by-bc-id", {
          bcIds: f3s(t.bcIds),
          usePrimary: t.usePrimary === !0
        }],
        environmentByPublicId: (t, e = !1) => [...Hy.all, "by-public-id", t.trim(), {
          includeEnvironmentJson: e
        }],
        environmentBuilds: t => [...Hy.all, "environment-builds", t ?? "none"],
        backgroundComposerEnvironmentVersion: t => [...Hy.all, "background-composer-environment-version", t ?? "none"],
        backgroundComposerConversationSignals: (t, e) => [...Hy.all, "background-composer-conversation-signals", t ?? "none", e],
        draftWrites: () => [...Hy.all, "draft-writes"],
        finalizationWrites: () => [...Hy.all, "finalization-writes"],
        writes: () => [...Hy.all, "writes"],
        secretWrites: () => [...Hy.all, "secret-writes"]
      };
    }
  }),
  $C,
  g3s,
  ux = L({
    "glass-host-service.js"() {
      "use strict";

      E(), Un(), kt(), bd(), $C = gl("glassHostService"), g3s = class {
        constructor(t) {
          this._hostService = t;
        }
        get vscodeService() {
          return this._hostService;
        }
        get onDidChangeFocus() {
          return this._hostService.onDidChangeFocus;
        }
        get hasFocus() {
          return this._hostService.hasFocus;
        }
        focus(t, e) {
          return this._hostService.focus(t, e);
        }
        openWindow(t, e) {
          return Array.isArray(t) ? this._hostService.openWindow(t, e) : this._hostService.openWindow(t);
        }
        getCursorScreenPoint() {
          return this._hostService.getCursorScreenPoint();
        }
        reload(t) {
          return this._hostService.reload(t);
        }
        close() {
          return this._hostService.close();
        }
        quit() {
          return this._hostService.quit();
        }
        restart() {
          return this._hostService.restart();
        }
        cursorOpenWindow(t, e) {
          return this._hostService.cursorOpenWindow(t, e);
        }
        cursorConvertHeicToPng(t) {
          return this._hostService.cursorConvertHeicToPng(t);
        }
        cursorHasWSLFeatureInstalled() {
          return this._hostService.cursorHasWSLFeatureInstalled();
        }
        cursorGetWSLDistros() {
          return this._hostService.cursorGetWSLDistros();
        }
        cursorGetWindowPosition() {
          return this._hostService.cursorGetWindowPosition();
        }
        cursorPositionWindow(t) {
          return this._hostService.cursorPositionWindow(t);
        }
        cursorGetMainWindowId() {
          return this._hostService.cursorGetMainWindowId();
        }
      }, g3s = Ae([F(0, Ec)], g3s), Cn($C, g3s, 1, 1);
    }
  });
import { c as mGw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dee() {
  const t = mGw(2),
    e = Qe(Ql);
  let n;
  return t[0] !== e ? (n = () => e.backgroundComposerClient(), t[0] = e, t[1] = n) : n = t[1], n;
}
var Wsc = L({
  "use-background-composer-client.react.js"() {
    "use strict";

    E(), jc(), Yn();
  }
});
function i5n() {
  return _l("generalized_env_setup");
}
var r5n = L({
  "use-generalized-env-setup-enabled.react.js"() {
    "use strict";

    E(), pu();
  }
});
import { c as fGw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as gGw, useRef as vGw } from "./react-runtime/react/esm-index-production.js";
function _Gw(t) {
  const e = fGw(5),
    {
      enabled: n,
      isAgentRunning: i,
      refetch: r
    } = t,
    s = vGw(i);
  let o, a;
  e[0] !== n || e[1] !== i || e[2] !== r ? (o = () => {
    const l = s.current;
    s.current = i, l && !i && n && r();
  }, a = [n, i, r], e[0] = n, e[1] = i, e[2] = r, e[3] = o, e[4] = a) : (o = e[3], a = e[4]), gGw(o, a);
}
var bGw = L({
  "use-glass-background-conversation-idle-refetch.react.js"() {
    "use strict";

    E();
  }
});
import { c as lre } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as yGw } from "./react-runtime/react/esm-index-production.js";
function SGw() {
  const t = lre(4),
    e = o0();
  let n;
  t[0] !== e ? (n = o => e.getMutationCache().subscribe(o), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e.isMutating({
    mutationKey: Hy.draftWrites()
  }) + e.isMutating({
    mutationKey: Hy.finalizationWrites()
  }) > 0, t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return yGw(i, s, s);
}
function kGw(t) {
  return [...f3s(t ?? [])];
}
function v3s(t, e) {
  if (t === void 0) return;
  const n = [];
  for (const i of t) {
    if (i.scope !== e) continue;
    const r = i.environmentJson;
    if (r === void 0) continue;
    const s = i.repoConfig?.repos.map(o => o.repoUrl) ?? [];
    for (const o of s) o.trim() && n.push({
      repoUrl: o,
      environmentJson: r,
      environmentPublicId: i.publicId || void 0,
      createdAtMs: i.createdAtMs,
      updatedAtMs: i.updatedAtMs
    });
  }
  return n;
}
function wGw(t) {
  const e = lre(8);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = dee();
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = Hy.reposWithLocalEnvironment(), e[2] = s) : s = e[2];
  let o;
  e[3] !== r ? (o = async c => {
    const {
      signal: u
    } = c;
    return (await (await r()).listReposWithLocalEnvironment(new VKa({}), {
      signal: u
    })).repos;
  }, e[3] = r, e[4] = o) : o = e[4];
  const a = i.enabled ?? !0;
  let l;
  return e[5] !== o || e[6] !== a ? (l = {
    queryKey: s,
    queryFn: o,
    enabled: a,
    staleTime: 6e4
  }, e[5] = o, e[6] = a, e[7] = l) : l = e[7], em(l, b7);
}
function cFv({
  getClient: t,
  repoUrl: e,
  ref: n
}) {
  return {
    queryKey: Hy.repoEnvironmentJson(e, n),
    queryFn: async ({
      signal: i
    }) => (await (await t()).getEnvironmentJsonCandidates(new FKa({
      repoUrl: e,
      ref: n
    }), {
      signal: i
    })).repoEnvironmentJson ?? null,
    staleTime: 6e4
  };
}
function CGw(t) {
  const e = lre(9),
    n = dee();
  let i, r, s;
  e[0] !== n || e[1] !== t.ref || e[2] !== t.repoUrl ? (i = t.repoUrl.trim(), s = em, r = cFv({
    getClient: n,
    repoUrl: i,
    ref: t.ref
  }), e[0] = n, e[1] = t.ref, e[2] = t.repoUrl, e[3] = i, e[4] = r, e[5] = s) : (i = e[3], r = e[4], s = e[5]);
  const o = (t.enabled ?? !0) && i.length > 0;
  let a;
  return e[6] !== r || e[7] !== o ? (a = {
    ...r,
    enabled: o
  }, e[6] = r, e[7] = o, e[8] = a) : a = e[8], s(a, b7);
}
function uFv(t) {
  const e = lre(14),
    n = dee();
  let i, r, s, o;
  e[0] !== t.includeEnvironmentJson || e[1] !== t.publicId ? (r = t.publicId?.trim() ?? "", i = t.includeEnvironmentJson === !0, o = em, s = Hy.environmentByPublicId(r, i), e[0] = t.includeEnvironmentJson, e[1] = t.publicId, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (i = e[2], r = e[3], s = e[4], o = e[5]);
  let a;
  e[6] !== n || e[7] !== i || e[8] !== r ? (a = async u => {
    const {
      signal: d
    } = u;
    return (await (await n()).getEnvironment(new ues({
      publicId: r,
      includeEnvironmentJson: i
    }), {
      signal: d
    })).environment ?? null;
  }, e[6] = n, e[7] = i, e[8] = r, e[9] = a) : a = e[9];
  const l = (t.enabled ?? !0) && r.length > 0;
  let c;
  return e[10] !== s || e[11] !== a || e[12] !== l ? (c = {
    queryKey: s,
    queryFn: a,
    enabled: l
  }, e[10] = s, e[11] = a, e[12] = l, e[13] = c) : c = e[13], o(c, b7);
}
function Gsc(t) {
  const e = lre(9),
    n = t === void 0 ? {} : t,
    i = dee(),
    r = f3s(n.filterRepoUrls ?? []),
    s = Hy.logical({
      includeEnvironmentJson: n.includeEnvironmentJson,
      limit: n.limit,
      filterRepoUrls: r
    });
  let o;
  e[0] !== r || e[1] !== i || e[2] !== n.includeEnvironmentJson || e[3] !== n.limit ? (o = async c => {
    const {
      signal: u
    } = c;
    return await (await i()).listEnvironments(new zot({
      includeEnvironmentJson: n.includeEnvironmentJson,
      limit: n.limit,
      filterRepoUrls: [...r]
    }), {
      signal: u
    });
  }, e[0] = r, e[1] = i, e[2] = n.includeEnvironmentJson, e[3] = n.limit, e[4] = o) : o = e[4];
  const a = n.enabled ?? !0;
  let l;
  return e[5] !== s || e[6] !== o || e[7] !== a ? (l = {
    queryKey: s,
    queryFn: o,
    enabled: a
  }, e[5] = s, e[6] = o, e[7] = a, e[8] = l) : l = e[8], em(l, b7);
}
function qsc(t) {
  t.invalidateQueries({
    queryKey: Hy.all
  }), b7.invalidateQueries({
    queryKey: Hy.all
  });
}
function dFv(t, e) {
  for (const n of ["personal", "team"]) t.removeQueries({
    queryKey: Hy.draft(e, n),
    exact: !0
  });
}
function TGw() {
  b7.invalidateQueries({
    queryKey: Hy.setupComposersRoot()
  });
}
function EGw(t) {
  const e = lre(13);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = dee(),
    s = Qe(ts);
  let o, a, l;
  e[2] !== s ? (l = s.getTeamId(), a = em, o = Hy.setupComposers({
    limit: 100,
    teamId: l
  }), e[2] = s, e[3] = o, e[4] = a, e[5] = l) : (o = e[3], a = e[4], l = e[5]);
  let c;
  e[6] !== r || e[7] !== l ? (c = async h => {
    const {
      signal: p
    } = h;
    return (await (await r()).listBackgroundComposers(IGw({
      limit: 100,
      teamId: l
    }), {
      signal: p
    })).composers;
  }, e[6] = r, e[7] = l, e[8] = c) : c = e[8];
  const u = i.enabled ?? !0;
  let d;
  return e[9] !== o || e[10] !== c || e[11] !== u ? (d = {
    queryKey: o,
    queryFn: c,
    enabled: u
  }, e[9] = o, e[10] = c, e[11] = u, e[12] = d) : d = e[12], a(d, b7);
}
function IGw({
  limit: t,
  teamId: e
}) {
  return new izt({
    includeSources: [Ll.ENVIRONMENT_SETUP_WEB, Ll.ENVIRONMENT_SETUP_GLASS, Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO],
    includeStatus: !0,
    includeArchived: !1,
    n: t,
    teamId: e
  });
}
function zsc(t, e, n) {
  const i = lre(8),
    r = e === void 0 ? {} : e,
    s = dee(),
    o = kGw(t),
    a = Hy.snapshotStatusesByBcId({
      bcIds: o,
      usePrimary: r.usePrimary
    });
  let l;
  i[0] !== s || i[1] !== r.usePrimary || i[2] !== o ? (l = async d => {
    const {
        signal: h
      } = d,
      f = await (await s()).listBackgroundComposerSnapshotStatusesByBcIds(new XVa({
        bcIds: o,
        usePrimary: r.usePrimary
      }), {
        signal: h
      }),
      g = new Map();
    for (const _ of f.snapshotStatuses) _.snapshotId && g.set(_.bcId, {
      createdAtMs: _.createdAtMs,
      snapshotId: _.snapshotId
    });
    return g;
  }, i[0] = s, i[1] = r.usePrimary, i[2] = o, i[3] = l) : l = i[3];
  const c = (r.enabled ?? !0) && o.length > 0;
  let u;
  return i[4] !== a || i[5] !== l || i[6] !== c ? (u = {
    queryKey: a,
    queryFn: l,
    enabled: c,
    gcTime: 0
  }, i[4] = a, i[5] = l, i[6] = c, i[7] = u) : u = i[7], em(u, n);
}
function xGw(t, e) {
  const n = lre(13);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i;
  let s;
  n[2] !== t ? (s = t.filter(RGw).map(AGw), n[2] = t, n[3] = s) : s = n[3];
  const o = s;
  let a;
  n[4] !== o ? (a = new Set(o), n[4] = o, n[5] = a) : a = n[5];
  const l = a,
    c = r.enabled ?? !0;
  let u;
  n[6] !== c ? (u = {
    enabled: c
  }, n[6] = c, n[7] = u) : u = n[7];
  const h = zsc(o, u, b7).data;
  let p;
  n[8] !== l || n[9] !== h ? (p = _ => {
    if (l.has(_) && h !== void 0) return h.has(_);
  }, n[8] = l, n[9] = h, n[10] = p) : p = n[10];
  const f = p;
  let g;
  return n[11] !== f ? (g = {
    getHasSnapshot: f
  }, n[11] = f, n[12] = g) : g = n[12], g;
}
function AGw(t) {
  return t.bcId;
}
function RGw(t) {
  return t.source !== Ll.ENVIRONMENT_SETUP_WEB && t.source !== Ll.ENVIRONMENT_SETUP_GLASS && t.source !== Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO ? !1 : (t.status === Io.FINISHED || t.status === Io.EXPIRED) && !t.isArchived && !t.isKilled;
}
function PGw(t) {
  const e = lre(11),
    n = dee();
  let i, r, s;
  e[0] !== t.environmentPublicId ? (i = t.environmentPublicId.trim(), s = em, r = Hy.environmentBuilds(i), e[0] = t.environmentPublicId, e[1] = i, e[2] = r, e[3] = s) : (i = e[1], r = e[2], s = e[3]);
  let o;
  e[4] !== i || e[5] !== n ? (o = async c => {
    const {
      signal: u
    } = c;
    return {
      latestBootBuildId: (await (await n()).listEnvironmentBuilds(new $Ka({
        environmentPublicId: i
      }), {
        signal: u
      })).latestBootBuildId
    };
  }, e[4] = i, e[5] = n, e[6] = o) : o = e[6];
  const a = (t.enabled ?? !0) && i.length > 0;
  let l;
  return e[7] !== r || e[8] !== o || e[9] !== a ? (l = {
    queryKey: r,
    queryFn: o,
    enabled: a,
    staleTime: 3e4
  }, e[7] = r, e[8] = o, e[9] = a, e[10] = l) : l = e[10], s(l, b7);
}
function _3s(t, e) {
  const n = lre(14);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i,
    s = dee();
  let o;
  n[2] !== t ? (o = Hy.backgroundComposerEnvironmentVersion(t), n[2] = t, n[3] = o) : o = n[3];
  let a;
  n[4] !== t || n[5] !== s ? (a = async u => {
    const {
      signal: d
    } = u;
    return (await (await s()).getBackgroundComposerEnvironmentVersion(new qKa({
      bcId: t ?? ""
    }), {
      signal: d
    })).environmentVersionHistory[0] ?? null;
  }, n[4] = t, n[5] = s, n[6] = a) : a = n[6];
  let l;
  n[7] !== t || n[8] !== r.enabled ? (l = (r.enabled ?? !0) && !!t?.trim(), n[7] = t, n[8] = r.enabled, n[9] = l) : l = n[9];
  let c;
  return n[10] !== o || n[11] !== a || n[12] !== l ? (c = {
    queryKey: o,
    queryFn: a,
    select: MGw,
    enabled: l,
    gcTime: 0,
    staleTime: 3e4
  }, n[10] = o, n[11] = a, n[12] = l, n[13] = c) : c = n[13], em(c, b7);
}
function MGw(t) {
  return t ?? void 0;
}
function DGw(t, e) {
  return {
    saveReadyTrayVariant: rFv(t, {
      generalizedEnvSetupEnabled: e.generalizedEnvSetupEnabled
    }),
    latestLegacyInstallScript: tGw(t, {
      generalizedEnvSetupEnabled: !1
    }),
    mcpCalls: iGw(t)
  };
}
function hFv(t, e) {
  const n = lre(24);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i,
    s = dee(),
    o = i5n();
  let a;
  n[2] !== t || n[3] !== r.enabled ? (a = (r.enabled ?? !0) && !!t?.trim(), n[2] = t, n[3] = r.enabled, n[4] = a) : a = n[4];
  const l = a,
    c = r.isAgentRunning === !0,
    u = l && c,
    d = yb(fFv, u),
    h = jh($C),
    p = d && h !== void 0,
    f = yFi(h ?? Ksc);
  let g;
  n[5] !== t || n[6] !== o ? (g = Hy.backgroundComposerConversationSignals(t, {
    generalizedEnvSetupEnabled: o
  }), n[5] = t, n[6] = o, n[7] = g) : g = n[7];
  const _ = g;
  let b;
  n[8] !== t || n[9] !== o || n[10] !== s ? (b = async A => {
    const {
        signal: P
      } = A,
      N = await (await s()).getBackgroundComposerConversation(new DKa({
        bcId: t ?? ""
      }), {
        signal: P
      });
    return DGw(N.conversation, {
      generalizedEnvSetupEnabled: o
    });
  }, n[8] = t, n[9] = o, n[10] = s, n[11] = b) : b = n[11];
  const y = u && (!p || f) ? Vsc : !1;
  let S;
  n[12] !== l || n[13] !== _ || n[14] !== b || n[15] !== y ? (S = {
    queryKey: _,
    queryFn: b,
    enabled: l,
    gcTime: 0,
    refetchInterval: y,
    staleTime: 3e4
  }, n[12] = l, n[13] = _, n[14] = b, n[15] = y, n[16] = S) : S = n[16];
  const k = em(S, b7),
    w = k.refetch;
  let T;
  n[17] !== _ || n[18] !== w ? (T = () => {
    const A = b7.getQueryState(_),
      P = A !== void 0 && A.dataUpdatedAt > 0 ? A.dataUpdatedAt : void 0;
    qvv({
      lastFetchedAtMs: P,
      staleThresholdMs: Vsc
    }) && w({
      cancelRefetch: !1
    });
  }, n[17] = _, n[18] = w, n[19] = T) : T = n[19], zvv(h ?? Ksc, T, p && u);
  let I;
  return n[20] !== l || n[21] !== c || n[22] !== k.refetch ? (I = {
    enabled: l,
    isAgentRunning: c,
    refetch: k.refetch
  }, n[20] = l, n[21] = c, n[22] = k.refetch, n[23] = I) : I = n[23], _Gw(I), k;
}
function b3s(t) {
  switch (t.scope) {
    case iV.PERSONAL:
      return "personal";
    case iV.TEAM:
      return "team";
    default:
      throw new Error("Draft environment has an unsupported scope");
  }
}
async function pFv(t, e) {
  const i = await (await t()).resolveOrCreateDraftEnvironment(new WKa({
    bcId: e.bcId,
    repoConfig: e.repoConfig,
    repoUrl: e.repoUrl,
    targetScope: e.target === "team" ? iV.TEAM : iV.PERSONAL
  }));
  if (i.environment === void 0) throw new Error("Draft environment was not returned");
  return i.environment;
}
function mFv(t) {
  const e = lre(5);
  let n;
  e[0] !== t.bcId || e[1] !== t.target ? (n = Hy.draft(t.bcId, t.target), e[0] = t.bcId, e[1] = t.target, e[2] = n) : n = e[2];
  let i;
  return e[3] !== n ? (i = {
    queryKey: n,
    queryFn: xNn
  }, e[3] = n, e[4] = i) : i = e[4], em(i);
}
function NGw(t) {
  const e = lre(14),
    n = dee();
  let i;
  e[0] !== t.bcId ? (i = Hy.setupDraftForEgressDisplay(t.bcId), e[0] = t.bcId, e[1] = i) : i = e[1];
  let r;
  e[2] !== t.bcId || e[3] !== t.repoConfig || e[4] !== t.repoUrl || e[5] !== n ? (r = () => pFv(n, {
    bcId: t.bcId,
    repoConfig: t.repoConfig,
    repoUrl: t.repoUrl,
    target: "personal"
  }), e[2] = t.bcId, e[3] = t.repoConfig, e[4] = t.repoUrl, e[5] = n, e[6] = r) : r = e[6];
  let s;
  e[7] !== t.bcId || e[8] !== t.enabled ? (s = t.enabled && t.bcId.trim().length > 0, e[7] = t.bcId, e[8] = t.enabled, e[9] = s) : s = e[9];
  let o;
  return e[10] !== i || e[11] !== r || e[12] !== s ? (o = {
    queryKey: i,
    queryFn: r,
    enabled: s,
    staleTime: 0
  }, e[10] = i, e[11] = r, e[12] = s, e[13] = o) : o = e[13], em(o);
}
function LGw() {
  const t = lre(8),
    e = dee(),
    n = o0();
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Hy.draftWrites(), t[0] = i) : i = t[0];
  let r;
  t[1] !== e ? (r = a => pFv(e, a), t[1] = e, t[2] = r) : r = t[2];
  let s;
  t[3] !== n ? (s = (a, l) => {
    const c = b3s(a);
    dFv(n, l.bcId), n.setQueryData(Hy.draft(l.bcId, c), a);
  }, t[3] = n, t[4] = s) : s = t[4];
  let o;
  return t[5] !== r || t[6] !== s ? (o = {
    mutationKey: i,
    mutationFn: r,
    onSuccess: s
  }, t[5] = r, t[6] = s, t[7] = o) : o = t[7], _T(o);
}
function OGw() {
  const t = lre(8),
    e = dee(),
    n = o0();
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Hy.draftWrites(), t[0] = i) : i = t[0];
  let r;
  t[1] !== e ? (r = async a => {
    const l = await e(),
      c = {
        environmentJson: a.environmentJson,
        environmentPublicId: a.environmentPublicId,
        repoConfig: a.repoConfig,
        repoUrl: a.repoUrl,
        sourceBcId: a.sourceBcId,
        writeSource: dCe.SETUP_FLOW
      };
    return {
      liveEgressReapply: (a.target === "team" ? await l.setTeamEnvironmentJson(new fCi(c)) : await l.setPersonalEnvironmentJson(new mCi(c))).liveEgressReapply
    };
  }, t[1] = e, t[2] = r) : r = t[2];
  let s;
  t[3] !== n ? (s = (a, l) => {
    qsc(n), FGw(n, l);
  }, t[3] = n, t[4] = s) : s = t[4];
  let o;
  return t[5] !== r || t[6] !== s ? (o = {
    mutationKey: i,
    mutationFn: r,
    onSuccess: s
  }, t[5] = r, t[6] = s, t[7] = o) : o = t[7], _T(o);
}
function FGw(t, e) {
  const n = Hy.draft(e.sourceBcId, e.target),
    i = t.getQueryData(n);
  if (i === void 0 || i.publicId !== e.environmentPublicId) return;
  const r = i.clone();
  r.environmentJson = e.environmentJson, t.setQueryData(n, r);
}
function BGw() {
  const t = lre(10),
    e = dee(),
    n = o0(),
    i = Qe($1),
    r = Qe(Lc);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Hy.finalizationWrites(), t[0] = s) : s = t[0];
  let o;
  t[1] !== e ? (o = async c => (await (await e()).snapshotAndSaveEnvironment(new zKa(c))).snapshotId, t[1] = e, t[2] = o) : o = t[2];
  let a;
  t[3] !== i || t[4] !== r || t[5] !== n ? (a = async (c, u) => {
    qsc(n), dFv(n, u.bcId ?? "");
    try {
      await i.refresh();
    } catch (d) {
      const h = d;
      r.warn("[Glass] Failed to refresh cloud environments after saving", h);
    }
  }, t[3] = i, t[4] = r, t[5] = n, t[6] = a) : a = t[6];
  let l;
  return t[7] !== o || t[8] !== a ? (l = {
    mutationKey: s,
    mutationFn: o,
    onSuccess: a
  }, t[7] = o, t[8] = a, t[9] = l) : l = t[9], _T(l);
}
function UGw() {
  const t = lre(8),
    e = dee(),
    n = o0();
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Hy.writes(), t[0] = i) : i = t[0];
  let r;
  t[1] !== e ? (r = async a => {
    const c = await (await e()).updateBackgroundComposerEnvironment(new TVa(a));
    return {
      applied: c.applied,
      removed: c.removed
    };
  }, t[1] = e, t[2] = r) : r = t[2];
  let s;
  t[3] !== n ? (s = () => {
    qsc(n);
  }, t[3] = n, t[4] = s) : s = t[4];
  let o;
  return t[5] !== r || t[6] !== s ? (o = {
    mutationKey: i,
    mutationFn: r,
    onSuccess: s
  }, t[5] = r, t[6] = s, t[7] = o) : o = t[7], _T(o);
}
var Vsc,
  fFv,
  Ksc,
  vdt = L({
    "use-glass-environments.react.js"() {
      "use strict";

      E(), xh(), Hu(), qt(), xS(), Rs(), lRs(), e5n(), t5n(), n5n(), ux(), Cu(), Wsc(), pu(), r5n(), bGw(), Yn(), Vsc = 3e3, fFv = "glass_env_setup_conversation_focus_aware_poll", Ksc = {
        hasFocus: !0,
        onDidChangeFocus: sn.None
      };
    }
  });
function gFv(t, e) {
  const n = t.trim().replace(/\/+$/, "") || "https://cursor.com",
    i = e?.trim();
  return i ? new URL(`/dashboard/cloud-agents/environments/e/${encodeURIComponent(i)}`, `${n}/`).toString() : new URL(vFv, `${n}/`).toString();
}
var vFv,
  _Fv = L({
    "cloud-environment-dashboard.js"() {
      "use strict";

      E(), vFv = "/dashboard/cloud-agents#environments";
    }
  });
function J9i(t) {
  switch (t) {
    case Ot.Terminal:
    case Ot.Output:
      return "console";
    case Ot.Browser:
    case Ot.Vnc:
    case Ot.AgentVnc:
      return "preview";
    case Ot.AgentChat:
    case Ot.SideChat:
      return "conversation";
    case Ot.File:
    case Ot.Gallery:
    case Ot.ColorReference:
    case Ot.Plan:
    case Ot.EnvironmentSetup:
    case Ot.Diff:
    case Ot.AgentChanges:
    case Ot.AgentFiles:
    case Ot.Pr:
    case Ot.Canvas:
    case Ot.Context:
    case Ot.MainBotTasks:
    case Ot.AgentContext:
    case Ot.Machine:
    case Ot.VoiceCallTranscript:
      return "document";
  }
}