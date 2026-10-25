function wjy(e, t, n) {
  if (!(UJp(t) || n?.worktreeInfo?.isWorktree === !0)) return;
  const r = k("glass.agentMetadataTooltip.worktree", "Worktree"),
    s = kjy(t.environment.value);
  e.push({
    id: "worktree",
    icon: "fork",
    text: s || r,
    secondaryText: s ? r : void 0
  });
}
function Cjy(e, t, n, i) {
  const r = s1_(n),
    s = r.length > 0 ? r : [igh(t) ?? ""];
  for (const o of s) GJp(e, o, i);
}
function jJp(e) {
  if (e) switch (e.type) {
    case "local":
      return gkr();
    case "remote-ssh":
    case "remote-wsl":
      return e.host.trim() || void 0;
    case "dev-container":
      return e.name.trim() || void 0;
    case "background-agent":
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function Tjy(e) {
  switch (e.type) {
    case "remote-ssh":
      return k("glass.agentMetadataTooltip.protocolSsh", "SSH");
    case "remote-wsl":
      return k("glass.agentMetadataTooltip.protocolWsl", "WSL");
    case "dev-container":
      return k("glass.agentMetadataTooltip.protocolDevContainer", "Dev Container");
    case "local":
    case "background-agent":
      return;
    default:
      {
        const t = e;
        return;
      }
  }
}
function Ejy(e, t) {
  if (e.targetEnvironment.type !== "new" || e.targetEnvironment.environment.usePrivateWorker !== !0) return;
  const n = e.privateWorkerDisplayName?.value?.trim();
  if (n) return n;
  const i = e.targetEnvironment.environment,
    r = i.selectedPrivateWorkerCanonicalName?.trim(),
    s = i.privateWorkspaceIdentifier ?? (F8(e.environment.value) ? void 0 : e.environment.value);
  if (s) {
    const o = t.getMetadata(s)?.workerName?.trim();
    if (o) return o;
    const a = Jte(t, s),
      c = a ? sVn(a) : void 0;
    if (c) switch (c.type) {
      case "remote-ssh":
      case "remote-wsl":
      case "dev-container":
        {
          const l = jJp(c);
          if (l) return l;
          break;
        }
      case "local":
        return gkr();
      case "background-agent":
        break;
      default:
        {
          const l = c;
          break;
        }
    }
  }
  return r || void 0;
}
function VJp(e, t, n, i, r) {
  const s = r?.trim();
  e.push(s ? {
    id: t,
    icon: n,
    text: s,
    secondaryText: i
  } : {
    id: t,
    icon: n,
    text: i
  });
}
function Ijy(e, t, n) {
  const i = Boa(t);
  VJp(e, i ? "remoteControl" : "selfHosted", i ? BJp : "device-desktop", i ? k("glass.agentMetadataTooltip.remoteControl", "Remote Control") : vjy(t), Ejy(t, n));
}
function xjy(e, t) {
  const n = t ? sVn(t) : void 0,
    i = n ? Tjy(n) : void 0;
  if (i) {
    VJp(e, "remote", "server", i, jJp(n));
    return;
  }
  e.push({
    id: "remote",
    icon: "server",
    text: k("glass.agentMetadataTooltip.remote", "Remote")
  });
}
function Ajy(e, t, n, i) {
  if (t.source === "draft") {
    e.push({
      id: "draft",
      icon: "pencil",
      text: k("glass.agentMetadataTooltip.draft", "Draft")
    });
    return;
  }
  if (t.source === "claude-code") return;
  const r = i?.workspaceMetadataService ?? yjy,
    s = t.environment.value,
    o = s ? Jte(r, s) : void 0,
    a = Sjy(o);
  if (pjy(t)) {
    Ijy(e, t, r);
    return;
  }
  if (HJp({
    header: t,
    isRemote: a,
    workspaceMetadataService: r
  }).icon === "cloud" || F8(s)) {
    const l = k("glass.agentMetadataTooltip.cloud", "Cloud"),
      u = tjy(t.targetEnvironment);
    e.push(u ? {
      id: "cloud",
      icon: "cloud",
      text: u,
      secondaryText: l
    } : {
      id: "cloud",
      icon: "cloud",
      text: l
    });
    return;
  }
  if (wjy(e, t, n), a) {
    xjy(e, o);
    return;
  }
  Cjy(e, s, n, i?.userHomePath);
}
function qJp(e) {
  return e ? e.replace(/\\/g, "/").includes("/.cursor/worktrees/") : !1;
}
function Rjy(e, t, n) {
  const i = t.trackedGitRepos.value,
    r = new Map(),
    s = new Map();
  for (const p of i) {
    r.set(p.repoPath, p);
    const g = p.repoUrl.value?.trim().toLowerCase();
    g && !s.has(g) && s.set(g, p);
  }
  const o = n?.trackedGitRepos ?? [],
    a = n?.worktreeInfo?.cursorManagedWorktreeRepoUrl?.trim() || n?.worktreeInfo?.spawnedFromRepo?.trim() || void 0,
    c = new Set();
  let l = !1;
  const u = ({
      repoPath: p,
      repoUrl: g,
      allowSingleRepoFallback: f = !1
    }) => {
      const v = p ? r.get(p) : void 0;
      if (v !== void 0) return v;
      const b = g?.trim().toLowerCase();
      if (b) {
        const y = s.get(b);
        if (y !== void 0) return y;
      }
      return f && i.length === 1 ? i[0] : void 0;
    },
    h = (p, g, f) => {
      const v = f?.trim().toLowerCase();
      if (v && c.has(v)) return;
      v && c.add(v);
      const b = g?.trim();
      e.push({
        id: "repo",
        icon: "git-branch",
        text: p,
        secondaryText: b && b.length > 0 ? b : void 0
      }), l = !0;
    };
  if (o.length > 0) {
    for (const p of o) {
      const g = u({
          repoPath: p.repoPath,
          repoUrl: p.repoUrl
        }),
        f = p.repoUrl?.trim() || g?.repoUrl.value?.trim() || a;
      if (f && Ooa(f) || qJp(p.repoPath) && f === void 0) continue;
      const v = g ?? u({
          repoPath: p.repoPath,
          repoUrl: f
        }),
        b = v?.activeBranchName.value;
      let y = "";
      f && f.length > 0 ? y = iTt(f) : p.repoPath ? y = du(p.repoPath) : v?.repoPath && (y = du(v.repoPath));
      const w = y.trim();
      w.length !== 0 && h(w, b, f);
    }
    if (l) return;
  }
  for (const p of i) {
    const g = p.repoUrl.value?.trim() || a;
    if (g && Ooa(g) || qJp(p.repoPath) && g === void 0) continue;
    const v = (g && g.length > 0 ? iTt(g) : p.repoPath ? du(p.repoPath) : "").trim();
    v.length !== 0 && h(v, p.activeBranchName.value, g);
  }
  if (!l && a) {
    if (Ooa(a)) return;
    const p = iTt(a).trim();
    if (p.length > 0) {
      const g = u({
        repoPath: void 0,
        repoUrl: a,
        allowSingleRepoFallback: !0
      })?.activeBranchName.value;
      h(p, g, a);
    }
  }
}
function Mjy(e, t, n) {
  if (t.source !== "claude-code") return;
  const r = (Yxo(t) ? t.claudeCodeMetadata.value : void 0)?.projectDirectoryPath.trim();
  GJp(e, r || igh(t.environment.value) || "", n);
}
function Djy(e, t, n) {
  if (t.source !== "claude-code" || n?.includeClaudeCodeTranscriptPath !== !0) return;
  const r = (Yxo(t) ? t.claudeCodeMetadata.value : void 0)?.transcriptFilePath.trim();
  r && e.push({
    id: "folder",
    icon: "file",
    text: WJp(r, n?.userHomePath),
    copyText: r,
    secondaryText: k("glass.agentMetadataTooltip.claudeCodeTranscript", "Transcript")
  });
}
function Pjy(e) {
  if (e.source === "draft") return;
  const t = TJp(e);
  if (t !== "source:desktop") switch (t) {
    case "source:third_party":
      return {
        sourceShowValue: t,
        text: k("glass.agentMetadataTooltip.sourceClaudeCode", "Imported from Claude Code")
      };
    case "source:automations":
      return {
        sourceShowValue: t,
        text: k("glass.agentMetadataTooltip.sourceAutomations", "Automation Run")
      };
    case "source:bugbot_autofix":
      return {
        sourceShowValue: t,
        text: k("glass.agentMetadataTooltip.sourceBugbotAutofix", "Bugbot Autofix Run")
      };
    case "source:setup":
      return {
        sourceShowValue: t,
        text: k("glass.agentMetadataTooltip.sourceEnvironmentSetup", "Environment Setup Agent")
      };
    default:
      return {
        sourceShowValue: t,
        text: k("glass.agentMetadataTooltip.source", "From {0}", NGy(e))
      };
  }
}
function Ljy(e, t) {
  const n = Pjy(t);
  if (n === void 0) return;
  const i = hkr[n.sourceShowValue];
  e.push({
    id: "source",
    icon: i.icon ?? "globe",
    text: n.text,
    sourceShowValue: n.sourceShowValue
  });
}
function Njy(e, t) {
  t.createdFromLocalScheduledTask !== void 0 && e.push({
    id: "scheduledTask",
    icon: "clock",
    text: k("glass.agentMetadataTooltip.localScheduledTask", "Scheduled task")
  });
}
function Ojy(e, t, n) {
  const i = [];
  return Rjy(i, e, t), Ajy(i, e, t, n), Mjy(i, e, n?.userHomePath), Njy(i, e), Ljy(i, e), Djy(i, e, n), i;
}
function Fjy(e, t) {
  const n = gGy(14),
    i = rVn(e.environment),
    r = qi(G2);
  let s;
  n[0] !== i || n[1] !== r ? (s = () => r.getMetadata(i), n[0] = i, n[1] = r, n[2] = s) : s = n[2];
  let o;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    isEqual: Wd
  }, n[3] = o) : o = n[3];
  const a = zx(r.onDidChangeMetadata, s, o),
    {
      activeBranchLabels: c,
      repoUrls: l
    } = kJp(e),
    u = lme(Yxo(e) ? e.claudeCodeMetadata : void 0),
    h = wGy();
  let p;
  n[4] !== c || n[5] !== u || n[6] !== i || n[7] !== e || n[8] !== t?.includeClaudeCodeTranscriptPath || n[9] !== l || n[10] !== h || n[11] !== a || n[12] !== r ? (p = CGy(Ojy(e, a, {
    includeClaudeCodeTranscriptPath: t?.includeClaudeCodeTranscriptPath,
    userHomePath: h,
    workspaceMetadataService: r
  }), c, l, i, u), n[4] = c, n[5] = u, n[6] = i, n[7] = e, n[8] = t?.includeClaudeCodeTranscriptPath, n[9] = l, n[10] = h, n[11] = a, n[12] = r, n[13] = p) : p = n[13];
  const g = p;
  return g.length > 0 ? g : void 0;
}
I(), mi(), ut();
import { c as dat } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
import { c as Bjy } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), Mn(), nt(), jr();
var Hoa = vn("glassEnvironmentService"),
  Woa = class {
    constructor(e) {
      this._environmentService = e;
    }
    get vscodeService() {
      return this._environmentService;
    }
    get isBuilt() {
      return this._environmentService.isBuilt;
    }
    get isExtensionDevelopment() {
      return this._environmentService.isExtensionDevelopment;
    }
    get userDataSyncHome() {
      return this._environmentService.userDataSyncHome;
    }
    get workspaceStorageHome() {
      return this._environmentService.workspaceStorageHome;
    }
    get cacheHome() {
      return this._environmentService.cacheHome;
    }
    get argvResource() {
      return this._environmentService.argvResource;
    }
    get extHostLogsPath() {
      return this._environmentService.extHostLogsPath;
    }
    get remoteAuthority() {
      return this._environmentService.remoteAuthority;
    }
    get shadowWindowForWorkspaceId() {
      return this._environmentService.shadowWindowForWorkspaceId;
    }
    get enableSmokeTestDriver() {
      return this._environmentService.enableSmokeTestDriver;
    }
    get devLabel() {
      return this._environmentService.devLabel;
    }
    get cdpPort() {
      return this._environmentService.cdpPort;
    }
    get isGlass() {
      return this._environmentService.isGlass;
    }
    get isInitialStartup() {
      return this._environmentService.window?.isInitialStartup;
    }
    get wasRestarted() {
      return this._environmentService.window?.wasRestarted;
    }
    get glassLaunchIntent() {
      return this._environmentService.glassLaunchIntent;
    }
    get glassWorkspaceRole() {
      return this._environmentService.glassWorkspaceRole;
    }
    get isGlassCursorWorktreeAgentWorkspace() {
      return this._environmentService.isGlassCursorWorktreeAgentWorkspace;
    }
  };
Woa = re([C(0, nr)], Woa), un(Hoa, Woa, 1), O0(), I(), Lp(), Mn(), nt();
var zJp = Zu("glassClipboardService"),
  Goa = class {
    constructor(e) {
      this._clipboardService = e;
    }
    get vscodeService() {
      return this._clipboardService;
    }
    writeText(e, t) {
      return this._clipboardService.writeText(e, t);
    }
    readText(e) {
      return this._clipboardService.readText(e);
    }
    writeResources(e) {
      return this._clipboardService.writeResources(e);
    }
    readResources() {
      return this._clipboardService.readResources();
    }
    hasResources() {
      return this._clipboardService.hasResources();
    }
    readImage() {
      return this._clipboardService.readImage();
    }
    writeImage(e) {
      return this._clipboardService.writeImage(e);
    }
  };
Goa = re([C(0, Fu)], Goa), un(zJp, Goa, 1, 1), I(), Mn(), nt(), tr(), tr();
var Uen = vn("glassNotificationService"),
  joa = class {
    constructor(e) {
      this._notificationService = e;
    }
    get vscodeService() {
      return this._notificationService;
    }
    notify(e) {
      return this._notificationService.notify(e);
    }
    info(e) {
      this._notificationService.info(e);
    }
    warn(e) {
      this._notificationService.warn(e);
    }
    error(e) {
      this._notificationService.error(e);
    }
    prompt(e, t, n, i) {
      return this._notificationService.prompt(e, t, n, i);
    }
  };
joa = re([C(0, pi)], joa), un(Uen, joa, 1), I(), Sc(), ujh(), fm(), zo(), GS(), Aet();
var Ujy = 8e3,
  KJp = {
    copyPrUrl: "glass.copy-pr-url",
    copyCommitSha: "glass.copy-commit-sha",
    copyBranchName: "glass.copy-branch-name",
    copyDiffPath: "glass.copy-diff-path",
    copyMessages: "glass.copy-messages",
    copyRemoteUrl: "glass.copy-remote-url",
    copyBrowserUrl: "glass.copy-browser-url",
    copyPlanMarkdown: "glass.copy-plan-markdown",
    copyAgentDeeplink: "glass.copy-agent-deeplink",
    copyExtensionId: "glass.copy-extension-id",
    copyExtensionIdFailed: "glass.copy-extension-id-failed",
    copyAuthId: "glass.copy-auth-id",
    copyAuthIdFailed: "glass.copy-auth-id-failed",
    copyMessagesEmpty: "glass.copy-messages-empty",
    copyCursorComLink: "glass.copy-cursor-com-link",
    copyOutputPath: "glass.copy-output-path",
    copyGeneric: "glass.copy-generic",
    copyProjectInviteLink: "glass.copy-project-invite-link",
    projectJoinFailed: "glass.project-join-failed",
    projectRemoveFailed: "glass.project-remove-failed",
    agentRenameRefused: "glass.agent-rename-refused",
    cloudDraftGoToFile: "glass.cloud-draft-go-to-file",
    cloudNonImageAttachmentRejected: "glass.cloud-non-image-attachment-rejected",
    cloudUnsupportedAttachmentRejected: "glass.cloud-unsupported-attachment-rejected",
    cloudFolderTruncated: "glass.cloud-folder-truncated",
    cloudPluginSkillLocalRetarget: "glass.cloud-plugin-skill-local-retarget",
    designNoteNotSent: "glass.design-note-not-sent",
    devBackendSwitchProdGuard: "glass.dev-backend-switch-prod-guard",
    devDynamicConfigsProdGuard: "glass.dev-dynamic-configs-prod-guard",
    devExperimentsProdGuard: "glass.dev-experiments-prod-guard",
    statsigRefreshing: "glass.statsig-refreshing",
    statsigRefreshed: "glass.statsig-refreshed",
    statsigRefreshFailed: "glass.statsig-refresh-failed",
    fileTreePasteAncestor: "glass.file-tree-paste-ancestor",
    fileTreeReadonlyParent: "glass.file-tree-readonly-parent",
    fileTreeAlreadyExists: "glass.file-tree-already-exists",
    fileTreeDeleteMissing: "glass.file-tree-delete-missing",
    prActionFailed: "glass.pr-action-failed",
    mergeQueueUpdated: "glass.merge-queue-updated",
    ciInvestigationFailed: "glass.ci-investigation-failed",
    editPrTitleUpdated: "glass.edit-pr-title-updated",
    editPrTitleFailed: "glass.edit-pr-title-failed",
    spendLimitEmpty: "glass.spend-limit-empty",
    spendLimitInvalidNumber: "glass.spend-limit-invalid-number",
    spendLimitTeamNotFound: "glass.spend-limit-team-not-found",
    spendLimitFailed: "glass.spend-limit-failed",
    queuedMessageRemoveFailed: "glass.queued-message-remove-failed",
    queuedMessageSendFailed: "glass.queued-message-send-failed",
    queuedMessageMultitaskFailed: "glass.queued-message-multitask-failed",
    queuedMessageUpdateFailed: "glass.queued-message-update-failed",
    queuedMessageMoveToNewChatFailed: "glass.queued-message-move-to-new-chat-failed",
    goalUpdateFailed: "glass.goal-update-failed",
    followupSubmitFailed: "glass.followup-submit-failed",
    mainBotSendFailed: "glass.main-bot-send-failed",
    mcpAuthUrlUnavailable: "glass.mcp-auth-url-unavailable",
    mcpAuthOpenFailed: "glass.mcp-auth-open-failed",
    remoteControlWaitingForWorker: "glass.remote-control-waiting-for-worker",
    agentConfetti: "glass.agent-confetti",
    agentHeavyLoad: "glass.agent-heavy-load",
    agentHeavyLoadProcessKilled: "glass.agent-heavy-load-process-killed",
    newProjectCreateFailed: "glass.new-project-create-failed",
    newProjectOriginReady: "glass.new-project-origin-ready",
    pinAgentLimitReached: "glass.pin-agent-limit-reached",
    remoteControlRequiredForCloudProject: "glass.remote-control-required-for-cloud-project",
    unifiedSkuCreditsPurchased: "glass.unified-sku-credits-purchased",
    unifiedSkuBuyCreditsUnavailable: "glass.unified-sku-buy-credits-unavailable",
    agentStoreFileUnavailable: "glass.agent-store-file-unavailable"
  };
function YJp(e) {
  return `Couldn't open ${hcl(e)?.relativeSegments.at(-1) ?? e}. It may not have synced to Context yet, or it was moved or deleted.`;
}
function $jy(e, t, n) {
  e.notify({
    id: KJp.agentStoreFileUnavailable,
    severity: _i.Info,
    message: YJp(t),
    actions: {
      primary: [uh({
        id: "glass.agentStoreFileUnavailable.retry",
        label: "Try Again",
        run: n
      })]
    },
    toastDurationMs: Ujy,
    closeNotificationOnToastDismiss: !0
  });
}
I(), Mn(), nt(), lo(), lo();
var vkr = vn("glassOpenerService"),
  Voa = class {
    constructor(e) {
      this._openerService = e;
    }
    get vscodeService() {
      return this._openerService;
    }
    registerOpener(e) {
      return this._openerService.registerOpener(e);
    }
    open(e, t) {
      return this._openerService.open(e, t);
    }
  };
Voa = re([C(0, zs)], Voa), un(vkr, Voa, 1);
function Hjy() {
  const e = Bjy(3),
    t = qi(zJp),
    n = qi(Uen);
  let i;
  return e[0] !== t || e[1] !== n ? (i = r => {
    t.writeText(r).then(() => {
      n.notify({
        severity: _i.Info,
        message: "Copied to clipboard",
        id: KJp.copyGeneric
      });
    });
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
I(), I();
import { c as Wjy } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Gjy, useRef as XJp, useState as jjy } from "./react-runtime/react/esm-index-production.js";
function vAt(e) {
  const t = Wjy(9),
    [n, i] = jjy(!1),
    r = XJp(void 0),
    s = XJp(!1);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    r.current !== void 0 && (clearTimeout(r.current), r.current = void 0);
  }, t[0] = o) : o = t[0];
  const a = o;
  let c;
  t[1] !== e ? (c = () => {
    s.current || (a(), i(!0), r.current = setTimeout(() => {
      r.current = void 0, i(!1);
    }, e));
  }, t[1] = e, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a(), i(!1);
  }, t[3] = u) : u = t[3];
  const h = u;
  let p, g;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = () => (s.current = !1, () => {
    s.current = !0, a();
  }), g = [a], t[4] = p, t[5] = g) : (p = t[4], g = t[5]), Gjy(p, g);
  let f;
  return t[6] !== n || t[7] !== l ? (f = [n, l, h], t[6] = n, t[7] = l, t[8] = f) : f = t[8], f;
}
I(), mi();
import { createElement as $en } from "./react-runtime/react/esm-index-production.js";
var Vjy = 16,
  qjy = "cube-transparent",
  zjy = [{
    matchers: [e => e.includes("claude"), e => e === "opus" || e.startsWith("opus-"), e => e === "sonnet" || e.startsWith("sonnet-"), e => e === "haiku" || e.startsWith("haiku-")],
    keywords: ["anthropic", "claude"],
    iconFactory: e => $en(f2v, {
      size: e
    })
  }, {
    matchers: [e => e.includes("gpt"), e => e === "o1" || e.startsWith("o1-"), e => e === "o3" || e.startsWith("o3-")],
    keywords: ["openai", "gpt"],
    iconFactory: e => $en(I2v, {
      size: e
    })
  }, {
    matchers: [e => e.includes("gemini")],
    keywords: ["google", "gemini"],
    iconFactory: e => $en(C2v, {
      size: e
    })
  }, {
    matchers: [e => e.includes("cursor"), e => e.includes("composer"), e => e.startsWith("grok-4.5"), e => e.startsWith("grok-4.6")],
    keywords: ["cursor"],
    iconFactory: e => $en(tuu, {
      size: e
    })
  }, {
    matchers: [e => e.includes("grok")],
    keywords: ["xai", "x.ai", "grok"],
    iconFactory: e => $en(L2v, {
      size: e
    })
  }];
function Kjy(e) {
  const t = e.toLowerCase();
  return zjy.find(n => n.matchers.some(i => i(t)));
}
function Yjy(e, t = Vjy) {
  const n = Kjy(e);
  return n ? n.iconFactory(t) : $en(ki, {
    name: qjy,
    size: t
  });
}
I(), mi();
import { c as Xjy } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
import { c as Zjy } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ZJp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Qjy(e) {
  const t = Zjy(16);
  let n, i, r, s, o;
  t[0] !== e ? ({
    viewBox: o,
    paths: r,
    fillRule: i,
    className: n,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  let a;
  if (t[6] !== i || t[7] !== r) {
    let l;
    t[9] !== i ? (l = u => ZJp("path", {
      d: u,
      fill: "currentColor",
      fillRule: i
    }, u), t[9] = i, t[10] = l) : l = t[10], a = r.map(l), t[6] = i, t[7] = r, t[8] = a;
  } else a = t[8];
  let c;
  return t[11] !== n || t[12] !== s || t[13] !== a || t[14] !== o ? (c = ZJp("svg", {
    "aria-hidden": !0,
    className: n,
    fill: "none",
    focusable: "false",
    viewBox: o,
    xmlns: "http://www.w3.org/2000/svg",
    ...s,
    children: a
  }), t[11] = n, t[12] = s, t[13] = a, t[14] = o, t[15] = c) : c = t[15], c;
}
import { jsx as _kr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Jjy(e) {
  const t = Xjy(4),
    {
      source: n
    } = e,
    i = hkr[n];
  if (i.brandIcon) {
    let o;
    return t[0] !== i.brandIcon ? (o = _kr("span", {
      "data-component": "glass-source-icon",
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-1lbmi28",
      children: _kr(Qjy, {
        ...i.brandIcon,
        className: "glass-1lliihq glass-h8yej3 glass-5yr21d"
      })
    }), t[0] = i.brandIcon, t[1] = o) : o = t[1], o;
  }
  const r = i.icon ?? "globe";
  let s;
  return t[2] !== r ? (s = _kr("span", {
    "data-component": "glass-source-icon",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-1lbmi28",
    children: _kr(ki, {
      color: "tertiary",
      name: r,
      size: "sm"
    })
  }), t[2] = r, t[3] = s) : s = t[3], s;
}
I();
function eVy(e) {
  const t = e.copyText?.trim();
  if (t) return t;
  switch (e.id) {
    case "branch":
      return e.text.trim() || void 0;
    case "repo":
      {
        const n = e.secondaryText?.trim();
        return n || e.text.trim() || void 0;
      }
    case "folder":
      return e.text.trim() || void 0;
    case "worktree":
      return e.text.trim() || void 0;
    case "remote":
      return e.text.trim() || void 0;
    case "cloud":
      return e.secondaryText?.trim() && e.text.trim() || void 0;
    case "model":
    case "draft":
    case "remoteControl":
    case "selfHosted":
    case "scheduledTask":
    case "source":
      return;
    default:
      return e.id;
  }
}
import { jsx as u7, jsxs as bkr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createElement as tVy } from "./react-runtime/react/esm-index-production.js";
var nVy = 2e3,
  iVy = 12,
  _At = {
    title: {
      k7Eaqz: "glass-euugli",
      kHjlTd: "glass-j0a0fe",
      kGO01o: "glass-b6dno7",
      $$css: !0
    },
    rowText: {
      k7Eaqz: "glass-euugli",
      $$css: !0
    },
    rowCopyIcon: {
      kSiTet: "glass-g01cxk glass-13iku6w",
      k1ekBW: "glass-19991ni",
      kIyJzY: "glass-7pq1vu",
      kAMwcw: "glass-6ekqhr",
      $$css: !0
    },
    rowCopyIconVisible: {
      kSiTet: "glass-1hc1fzr",
      $$css: !0
    }
  };
function rVy(e) {
  const t = dat(2),
    {
      title: n
    } = e;
  let i;
  return t[0] !== n ? (i = u7($s, {
    as: "div",
    color: "primary",
    rootStyle: _At.title,
    size: "sm",
    weight: "medium",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function sVy(e) {
  return e === "branch" || e === "folder" || e === "repo";
}
function oVy(e) {
  const t = new Map();
  return e.map(n => {
    const i = t.get(n.id) ?? 0;
    return t.set(n.id, i + 1), i === 0 ? n.id : `${n.id}:${i}`;
  });
}
function QJp(e) {
  const t = dat(11),
    {
      row: n
    } = e,
    i = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let r;
  t[0] !== n.id || t[1] !== n.sourceShowValue ? (r = n.id === "source" && n.sourceShowValue !== void 0 ? u7(Jjy, {
    source: n.sourceShowValue
  }) : null, t[0] = n.id, t[1] = n.sourceShowValue, t[2] = r) : r = t[2];
  const s = r;
  let o;
  t[3] !== s || t[4] !== n.icon ? (o = s ?? (typeof n.icon == "string" ? u7(ki, {
    color: "tertiary",
    name: n.icon,
    size: "sm"
  }) : u7("span", {
    className: "glass-1lbmi28 glass-78zum5",
    children: Yjy(n.icon.modelName, iVy)
  })), t[3] = s, t[4] = n.icon, t[5] = o) : o = t[5];
  const a = o;
  let c;
  t[6] !== i ? (c = i ? {
    className: "glass-78zum5 glass-l56j7k glass-493x5y"
  } : {
    className: "glass-78zum5 glass-l56j7k glass-exx8yu"
  }, t[6] = i, t[7] = c) : c = t[7];
  let l;
  return t[8] !== a || t[9] !== c ? (l = u7("span", {
    ...c,
    "aria-hidden": !0,
    children: a
  }), t[8] = a, t[9] = c, t[10] = l) : l = t[10], l;
}
function JJp(e) {
  const t = dat(7),
    {
      row: n
    } = e;
  let i;
  t[0] !== n.text ? (i = u7($s, {
    color: "secondary",
    rootStyle: _At.rowText,
    size: "sm",
    truncate: !0,
    children: n.text
  }), t[0] = n.text, t[1] = i) : i = t[1];
  let r;
  t[2] !== n.secondaryText ? (r = n.secondaryText !== void 0 && n.secondaryText.length > 0 ? u7($s, {
    color: "tertiary",
    rootStyle: _At.rowText,
    size: "sm",
    truncate: !0,
    children: n.secondaryText
  }) : null, t[2] = n.secondaryText, t[3] = r) : r = t[3];
  let s;
  return t[4] !== i || t[5] !== r ? (s = bkr("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
    children: [i, r]
  }), t[4] = i, t[5] = r, t[6] = s) : s = t[6], s;
}
function eem(e) {
  const t = dat(13),
    {
      ariaLabel: n,
      icon: i,
      onActivate: r,
      text: s,
      title: o
    } = e;
  let a;
  t[0] !== r ? (a = p => {
    p.key !== "Enter" && p.key !== " " || (p.preventDefault(), p.stopPropagation(), r());
  }, t[0] = r, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] !== i ? (l = u7("span", {
    className: "glass-78zum5 glass-l56j7k",
    "aria-hidden": !0,
    children: i
  }), t[2] = i, t[3] = l) : l = t[3];
  let u;
  t[4] !== s ? (u = u7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
    children: u7($s, {
      color: "secondary",
      rootStyle: _At.rowText,
      size: "sm",
      truncate: !0,
      children: s
    })
  }), t[4] = s, t[5] = u) : u = t[5];
  let h;
  return t[6] !== n || t[7] !== c || t[8] !== r || t[9] !== l || t[10] !== u || t[11] !== o ? (h = bkr("div", {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r",
    "aria-label": n,
    "data-actionable": !0,
    onClick: r,
    onKeyDown: c,
    role: "link",
    tabIndex: 0,
    title: o,
    children: [l, u]
  }), t[6] = n, t[7] = c, t[8] = r, t[9] = l, t[10] = u, t[11] = o, t[12] = h) : h = t[12], h;
}
function aVy(e) {
  const t = dat(24),
    {
      row: n,
      copyText: i,
      copyToClipboard: r,
      showCopyIcon: s
    } = e,
    [o, a] = vAt(nVy);
  let c;
  t[0] !== i || t[1] !== r || t[2] !== a ? (c = () => {
    r(i), a();
  }, t[0] = i, t[1] = r, t[2] = a, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] !== l ? (u = function (D) {
    D.key !== "Enter" && D.key !== " " || (D.preventDefault(), D.stopPropagation(), l());
  }, t[4] = l, t[5] = u) : u = t[5];
  const h = u;
  let p;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = k("glass.agentMetadataTooltip.clickToCopy", "Click to copy"), t[6] = p) : p = t[6];
  const g = p,
    f = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let v;
  t[7] !== f || t[8] !== s ? (v = s ? f ? {
    className: "glass-rvj5dj glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z glass-6dcyay glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : {
    className: "glass-rvj5dj glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-6dcyay glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : f ? {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  }, t[7] = f, t[8] = s, t[9] = v) : v = t[9];
  const b = v,
    y = f || void 0;
  let w, E;
  t[10] !== n ? (w = u7(QJp, {
    row: n
  }), E = u7(JJp, {
    row: n
  }), t[10] = n, t[11] = w, t[12] = E) : (w = t[11], E = t[12]);
  let x;
  t[13] !== o || t[14] !== s ? (x = s ? u7("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-80aoqz glass-13a6bvl",
    children: u7(ki, {
      color: "tertiary",
      name: o ? "check" : "copy",
      rootStyle: o ? [_At.rowCopyIcon, _At.rowCopyIconVisible] : _At.rowCopyIcon
    })
  }) : null, t[13] = o, t[14] = s, t[15] = x) : x = t[15];
  let A;
  return t[16] !== h || t[17] !== b || t[18] !== y || t[19] !== w || t[20] !== E || t[21] !== x || t[22] !== l ? (A = bkr("div", {
    ...b,
    "data-copyable": !0,
    "data-has-secondary": y,
    onClick: l,
    onKeyDown: h,
    role: "button",
    tabIndex: 0,
    title: g,
    children: [w, E, x]
  }), t[16] = h, t[17] = b, t[18] = y, t[19] = w, t[20] = E, t[21] = x, t[22] = l, t[23] = A) : A = t[23], A;
}
function tem(e) {
  const t = dat(11),
    {
      row: n,
      rowKey: i
    } = e,
    r = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let s;
  t[0] !== r ? (s = r ? {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z"
  } : {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4"
  }, t[0] = r, t[1] = s) : s = t[1];
  const o = r || void 0;
  let a, c;
  t[2] !== n ? (a = u7(QJp, {
    row: n
  }), c = u7(JJp, {
    row: n
  }), t[2] = n, t[3] = a, t[4] = c) : (a = t[3], c = t[4]);
  let l;
  return t[5] !== i || t[6] !== s || t[7] !== o || t[8] !== a || t[9] !== c ? (l = tVy("div", {
    ...s,
    "data-has-secondary": o,
    key: i
  }, a, c), t[5] = i, t[6] = s, t[7] = o, t[8] = a, t[9] = c, t[10] = l) : l = t[10], l;
}
function cVy(e) {
  const t = dat(7),
    {
      detailRows: n,
      rowKeys: i
    } = e,
    r = Hjy();
  let s;
  if (t[0] !== r || t[1] !== n || t[2] !== i) {
    let o;
    t[4] !== r || t[5] !== i ? (o = (a, c) => {
      const l = i[c] ?? `${a.id}:${c}`,
        u = eVy(a);
      return u === void 0 ? u7(tem, {
        row: a,
        rowKey: l
      }, l) : u7(aVy, {
        copyText: u,
        copyToClipboard: r,
        row: a,
        showCopyIcon: sVy(a.id)
      }, l);
    }, t[4] = r, t[5] = i, t[6] = o) : o = t[6], s = n.map(o), t[0] = r, t[1] = n, t[2] = i, t[3] = s;
  } else s = t[3];
  return s;
}
function lVy(e) {
  const t = dat(10),
    {
      detailRows: n,
      copyableMetadata: i,
      leading: r,
      trailing: s
    } = e;
  let o;
  t[0] !== n ? (o = oVy(n), t[0] = n, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] !== i || t[3] !== n || t[4] !== a ? (c = i === !0 ? u7(cVy, {
    detailRows: n,
    rowKeys: a
  }) : n.map((u, h) => {
    const p = a[h] ?? `${u.id}:${h}`;
    return u7(tem, {
      row: u,
      rowKey: p
    }, p);
  }), t[2] = i, t[3] = n, t[4] = a, t[5] = c) : c = t[5];
  let l;
  return t[6] !== r || t[7] !== c || t[8] !== s ? (l = bkr("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli glass-193iq5w",
    "data-component": "glass-agent-metadata-tooltip-body",
    children: [r, c, s]
  }), t[6] = r, t[7] = c, t[8] = s, t[9] = l) : l = t[9], l;
}
Il(), I(), we(), pFo();
import { c as oVn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as nem, useSyncExternalStore as uVy } from "./react-runtime/react/esm-index-production.js";
N2(), WTt(), dYt(), yye(), I(), M6n(), I(), bu();
import { useState as dVy } from "./react-runtime/react/esm-index-production.js";
function hVy(e) {
  const [t, n] = dVy(e);
  return Wd(t, e) || n(e), t;
}
I(), bu();
import { c as pVy } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as mVy, useSyncExternalStore as gVy } from "./react-runtime/react/esm-index-production.js";
function Hen(e, t, n) {
  const i = pVy(3),
    r = n === void 0 ? Wd : n,
    s = mVy(void 0);
  let o;
  return i[0] !== t || i[1] !== r ? (o = () => {
    const c = t(),
      l = s.current;
    return l && r(l.value, c) ? l.value : (s.current = {
      value: c
    }, c);
  }, i[0] = t, i[1] = r, i[2] = o) : o = i[2], gVy(e, o);
}
function fVy(e) {
  const t = oVn(11),
    n = qi(x$e),
    i = nem(Aoa);
  let r, s;
  t[0] !== e ? (r = e?.trim() || void 0, s = Sw(r), t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]);
  const o = s;
  let a;
  t[3] !== i || t[4] !== r || t[5] !== o || t[6] !== n ? (a = h => {
    if (!r) return vVy;
    const p = i ? [n.subscribe(r)] : [],
      g = n.onDidChangeLifecycle(f => {
        f === o && h();
      });
    return () => Mk(g, ...p);
  }, t[3] = i, t[4] = r, t[5] = o, t[6] = n, t[7] = a) : a = t[7];
  const c = a;
  let l;
  t[8] !== r || t[9] !== n ? (l = () => r ? n.getLifecycle(r) : JOo, t[8] = r, t[9] = n, t[10] = l) : l = t[10];
  const u = l;
  return uVy(c, u, u);
}
function vVy() {}
function _Vy(e) {
  const t = oVn(2),
    n = hVy(e);
  let i;
  return t[0] !== n ? (i = [...new Set(n.map(bVy).filter(Boolean))].sort(), t[0] = n, t[1] = i) : i = t[1], i;
}
function bVy(e) {
  return e.trim();
}
function yVy(e, t) {
  const n = oVn(8),
    i = qi(x$e),
    r = nem(Aoa) && t,
    s = _Vy(e);
  let o;
  n[0] !== r || n[1] !== s || n[2] !== i ? (o = l => {
    if (s.length === 0) return SVy;
    const u = new Set(s.map(Sw)),
      h = r ? s.map(g => i.subscribe(g)) : [],
      p = i.onDidChangeLifecycle(g => {
        u.has(g) && l();
      });
    return () => Mk(p, ...h);
  }, n[0] = r, n[1] = s, n[2] = i, n[3] = o) : o = n[3];
  const a = o;
  let c;
  return n[4] !== s || n[5] !== i || n[6] !== a ? (c = {
    store: i,
    normalizedUrls: s,
    subscribe: a
  }, n[4] = s, n[5] = i, n[6] = a, n[7] = c) : c = n[7], c;
}
function SVy() {}
function kVy(e, t) {
  const n = oVn(9),
    {
      store: i,
      normalizedUrls: r,
      subscribe: s
    } = yVy(e, t);
  let o;
  n[0] !== i ? (o = p => i.getLifecycle(p), n[0] = i, n[1] = o) : o = n[1];
  const a = o;
  let c;
  n[2] !== r || n[3] !== i ? (c = () => r.map(p => uYt(i.getLifecycle(p))), n[2] = r, n[3] = i, n[4] = c) : c = n[4];
  const u = Hen(s, c);
  let h;
  return n[5] !== a || n[6] !== r || n[7] !== u ? (h = {
    normalizedUrls: r,
    statuses: u,
    getPrLifecycle: a
  }, n[5] = a, n[6] = r, n[7] = u, n[8] = h) : h = n[8], h;
}
function wVy(e, t) {
  const n = oVn(5),
    {
      normalizedUrls: i,
      statuses: r
    } = kVy(e, t);
  let s;
  if (n[0] !== i || n[1] !== r) {
    let o;
    n[3] !== r ? (o = (a, c) => [a, r[c]], n[3] = r, n[4] = o) : o = n[4], s = new Map(i.map(o)), n[0] = i, n[1] = r, n[2] = s;
  } else s = n[2];
  return s;
}
function CVy(e) {
  return wVy(e, !1);
}
mne(), Ec(), lo(), Vqt(), rl(), I(), I();
import UH, { createContext as aVn, useContext as bAt, useEffect as d7, useState as ume, useCallback as KIe, useMemo as h7, useRef as qz, memo as TVy, useReducer as EVy, cloneElement as IVy, forwardRef as xVy } from "./react-runtime/react/esm-index-production.js";
import { createPortal as AVy, unstable_batchedUpdates as ykr } from "./react-runtime/react-dom/esm-index-production.js";
I();
import { useMemo as qoa, useLayoutEffect as RVy, useEffect as iem, useRef as Wen, useCallback as Skr } from "./react-runtime/react/esm-index-production.js";
function MVy() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return qoa(() => i => {
    t.forEach(r => r(i));
  }, t);
}