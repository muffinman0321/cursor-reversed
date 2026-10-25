var _7l = L({
    "use-glass-agent-metadata-tooltip-rows.react.js"() {
      "use strict";

      E(), sp(), vb(), Bh(), GG(), kd(), Yn(), w_(), MAt(), PCs(), UH0();
    }
  }),
  jC,
  fTs,
  _I = L({
    "glass-environment-service.js"() {
      "use strict";

      E(), Un(), kt(), ao(), jC = Qn("glassEnvironmentService"), fTs = class {
        constructor(t) {
          this._environmentService = t;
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
      }, fTs = Ae([F(0, cs)], fTs), Cn(jC, fTs, 1);
    }
  }),
  Sb,
  gTs,
  S1 = L({
    "glass-clipboard-service.js"() {
      "use strict";

      E(), M_(), Un(), kt(), Sb = gl("glassClipboardService"), gTs = class {
        constructor(t) {
          this._clipboardService = t;
        }
        get vscodeService() {
          return this._clipboardService;
        }
        writeText(t, e) {
          return this._clipboardService.writeText(t, e);
        }
        readText(t) {
          return this._clipboardService.readText(t);
        }
        writeResources(t) {
          return this._clipboardService.writeResources(t);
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
        writeImage(t) {
          return this._clipboardService.writeImage(t);
        }
      }, gTs = Ae([F(0, Wf)], gTs), Cn(Sb, gTs, 1, 1);
    }
  }),
  el,
  vTs,
  xc = L({
    "glass-notification-service.js"() {
      "use strict";

      E(), Un(), kt(), Gs(), Gs(), el = Qn("glassNotificationService"), vTs = class {
        constructor(t) {
          this._notificationService = t;
        }
        get vscodeService() {
          return this._notificationService;
        }
        notify(t) {
          return this._notificationService.notify(t);
        }
        info(t) {
          this._notificationService.info(t);
        }
        warn(t) {
          this._notificationService.warn(t);
        }
        error(t) {
          this._notificationService.error(t);
        }
        prompt(t, e, n, i) {
          return this._notificationService.prompt(t, e, n, i);
        }
      }, vTs = Ae([F(0, $r)], vTs), Cn(el, vTs, 1);
    }
  });
function $H0(t) {
  switch (t) {
    case "merge":
      return "Merge failed";
    case "create_pr":
      return "Failed to create pull request";
    case "create_draft_pr":
      return "Failed to create draft pull request";
    case "mark_ready":
      return "Failed to mark pull request as ready";
    case "enable_auto_merge":
      return "Failed to enable auto-merge";
    case "disable_auto_merge":
      return "Failed to disable auto-merge";
    case "remove_from_merge_queue":
      return "Failed to remove from merge queue";
    case "close_pr":
      return "Failed to close pull request";
    case "reopen_pr":
      return "Failed to reopen pull request";
    default:
      return "Pull request action failed";
  }
}
function eGg(t) {
  const e = Ts.from(t).rawMessage.trim();
  return e !== "" && e !== "Error" ? e : Gg(t);
}
function HH0(t, e) {
  return `${$H0(t)}: ${eGg(e)}`;
}
function b7l(t, e, n) {
  t.notify({
    id: lm.prActionFailed,
    severity: ii.Error,
    message: HH0(e, n),
    toastDurationMs: S7l,
    closeNotificationOnToastDismiss: !0
  });
}
function tGg(t, {
  action: e,
  error: n
}) {
  const i = e === "enqueue" ? mPn.addFailed : mPn.removeFailed;
  t.notify({
    id: lm.prActionFailed,
    severity: ii.Error,
    message: `${i}: ${eGg(n)}`,
    toastTitle: i,
    toastDescription: mPn.tryAgain,
    toastDurationMs: S7l,
    closeNotificationOnToastDismiss: !0
  });
}
function nGg(t, e) {
  t.notify({
    id: lm.mergeQueueUpdated,
    severity: ii.Info,
    message: e === "enqueue" ? mPn.queued : mPn.removed,
    toastDurationMs: aGg,
    closeNotificationOnToastDismiss: !0
  });
}
function KNn(t, e, n) {
  t.notify({
    id: lm.newProjectCreateFailed,
    severity: ii.Error,
    message: e,
    toastDurationMs: 6e3,
    closeNotificationOnToastDismiss: !0,
    actions: n
  });
}
function y7l(t, e, n) {
  e.warn(`[GlassPinning] Pin blocked because the pin limit was reached (source=${n.source}, targetAgentId=${n.targetAgentId}, pinnedAgentCount=${n.pinnedAgentCount}, maxPinnedAgentCount=${sEn})`), t.notify({
    id: lm.pinAgentLimitReached,
    severity: ii.Info,
    message: "Pin limit reached. Unpin an agent to pin another.",
    toastDurationMs: 5e3,
    closeNotificationOnToastDismiss: !0
  });
}
function WH0(t) {
  t.notify({
    id: lm.remoteControlRequiredForCloudProject,
    severity: ii.Info,
    message: "Adding a local agent to a cloud project requires Remote Control",
    toastDurationMs: 5e3,
    closeNotificationOnToastDismiss: !0
  });
}
function iGg(t) {
  return `Couldn't open ${pNo(t)?.relativeSegments.at(-1) ?? t}. It may not have synced to Context yet, or it was moved or deleted.`;
}
function rGg(t, e, n) {
  t.notify({
    id: lm.agentStoreFileUnavailable,
    severity: ii.Info,
    message: iGg(e),
    actions: {
      primary: [Cf({
        id: "glass.agentStoreFileUnavailable.retry",
        label: "Try Again",
        run: n
      })]
    },
    toastDurationMs: sGg,
    closeNotificationOnToastDismiss: !0
  });
}
var S7l,
  sGg,
  lm,
  oGg,
  aGg,
  dy = L({
    "glass-toast.js"() {
      "use strict";

      E(), _a(), fPn(), Gd(), gu(), nT(), TFe(), xc(), S7l = 8e3, sGg = 8e3, lm = {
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
      }, oGg = "glass.machine-pressure:", aGg = 4e3;
    }
  }),
  eb,
  _Ts,
  Bb = L({
    "glass-opener-service.js"() {
      "use strict";

      E(), Un(), kt(), kc(), kc(), eb = Qn("glassOpenerService"), _Ts = class {
        constructor(t) {
          this._openerService = t;
        }
        get vscodeService() {
          return this._openerService;
        }
        registerOpener(t) {
          return this._openerService.registerOpener(t);
        }
        open(t, e) {
          return this._openerService.open(t, e);
        }
      }, _Ts = Ae([F(0, oc)], _Ts), Cn(eb, _Ts, 1);
    }
  });
import { c as lGg } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DOi() {
  const t = Qe(jC),
    n = Qe(Fy).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
  return !t.isBuilt || t.isExtensionDevelopment || n;
}
function YAt() {
  const t = lGg(3),
    e = Qe(Sb),
    n = Qe(el);
  let i;
  return t[0] !== e || t[1] !== n ? (i = r => {
    e.writeText(r).then(() => {
      n.notify({
        severity: ii.Info,
        message: "Copied to clipboard",
        id: lm.copyGeneric
      });
    });
  }, t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
function k7l() {
  const t = lGg(2),
    e = Qe(eb);
  let n;
  return t[0] !== e ? (n = i => {
    e.open(i, {
      openExternal: !0
    });
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
var vKe = L({
  "use-glass-panel-actions.react.js"() {
    "use strict";

    E(), _I(), Lk(), S1(), xc(), dy(), Bb(), Yn();
  }
});
import { c as GH0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as qH0, useRef as cGg, useState as zH0 } from "./react-runtime/react/esm-index-production.js";
function Yie(t) {
  const e = GH0(9),
    [n, i] = zH0(!1),
    r = cGg(void 0),
    s = cGg(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    r.current !== void 0 && (clearTimeout(r.current), r.current = void 0);
  }, e[0] = o) : o = e[0];
  const a = o;
  let l;
  e[1] !== t ? (l = () => {
    s.current || (a(), i(!0), r.current = setTimeout(() => {
      r.current = void 0, i(!1);
    }, t));
  }, e[1] = t, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a(), i(!1);
  }, e[3] = u) : u = e[3];
  const d = u;
  let h, p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = () => (s.current = !1, () => {
    s.current = !0, a();
  }), p = [a], e[4] = h, e[5] = p) : (h = e[4], p = e[5]), qH0(h, p);
  let f;
  return e[6] !== n || e[7] !== c ? (f = [n, c, d], e[6] = n, e[7] = c, e[8] = f) : f = e[8], f;
}
var NOi = L({
    "use-timed-flag.react.js"() {
      "use strict";

      E();
    }
  }),
  _Be = L({
    "use-timed-flag.react.js"() {
      "use strict";

      E(), NOi();
    }
  });
import { createElement as YNn } from "./react-runtime/react/esm-index-production.js";
function uGg(t) {
  const e = t.toLowerCase();
  return pGg.find(n => n.matchers.some(i => i(e)));
}
function VH0(t) {
  return [...(uGg(t)?.keywords ?? [])];
}
function w7l(t, e = dGg) {
  const n = uGg(t);
  return n ? n.iconFactory(e) : YNn($t, {
    name: hGg,
    size: e
  });
}
var dGg,
  hGg,
  pGg,
  C7l = L({
    "model-provider-utils.js"() {
      "use strict";

      E(), Rt(), dGg = 16, hGg = "cube-transparent", pGg = [{
        matchers: [t => t.includes("claude"), t => t === "opus" || t.startsWith("opus-"), t => t === "sonnet" || t.startsWith("sonnet-"), t => t === "haiku" || t.startsWith("haiku-")],
        keywords: ["anthropic", "claude"],
        iconFactory: t => YNn(gjp, {
          size: t
        })
      }, {
        matchers: [t => t.includes("gpt"), t => t === "o1" || t.startsWith("o1-"), t => t === "o3" || t.startsWith("o3-")],
        keywords: ["openai", "gpt"],
        iconFactory: t => YNn(Fjp, {
          size: t
        })
      }, {
        matchers: [t => t.includes("gemini")],
        keywords: ["google", "gemini"],
        iconFactory: t => YNn(Rjp, {
          size: t
        })
      }, {
        matchers: [t => t.includes("cursor"), t => t.includes("composer"), t => t.startsWith("grok-4.5"), t => t.startsWith("grok-4.6")],
        keywords: ["cursor"],
        iconFactory: t => YNn(Fjr, {
          size: t
        })
      }, {
        matchers: [t => t.includes("grok")],
        keywords: ["xai", "x.ai", "grok"],
        iconFactory: t => YNn(zjp, {
          size: t
        })
      }];
    }
  });
import { c as KH0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as mGg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YH0(t) {
  const e = KH0(16);
  let n, i, r, s, o;
  e[0] !== t ? ({
    viewBox: o,
    paths: r,
    fillRule: i,
    className: n,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  let a;
  if (e[6] !== i || e[7] !== r) {
    let c;
    e[9] !== i ? (c = u => mGg("path", {
      d: u,
      fill: "currentColor",
      fillRule: i
    }, u), e[9] = i, e[10] = c) : c = e[10], a = r.map(c), e[6] = i, e[7] = r, e[8] = a;
  } else a = e[8];
  let l;
  return e[11] !== n || e[12] !== s || e[13] !== a || e[14] !== o ? (l = mGg("svg", {
    "aria-hidden": !0,
    className: n,
    fill: "none",
    focusable: "false",
    viewBox: o,
    xmlns: "http://www.w3.org/2000/svg",
    ...s,
    children: a
  }), e[11] = n, e[12] = s, e[13] = a, e[14] = o, e[15] = l) : l = e[15], l;
}
var XH0 = L({
  "brand-svg-icon.react.js"() {
    "use strict";

    E();
  }
});
import { c as QH0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bTs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fGg(t) {
  const e = QH0(4),
    {
      source: n
    } = t,
    i = lZt[n];
  if (i.brandIcon) {
    let o;
    return e[0] !== i.brandIcon ? (o = bTs("span", {
      "data-component": "glass-source-icon",
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-1lbmi28",
      children: bTs(YH0, {
        ...i.brandIcon,
        className: "glass-1lliihq glass-h8yej3 glass-5yr21d"
      })
    }), e[0] = i.brandIcon, e[1] = o) : o = e[1], o;
  }
  const r = i.icon ?? "globe";
  let s;
  return e[2] !== r ? (s = bTs("span", {
    "data-component": "glass-source-icon",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-1lbmi28",
    children: bTs($t, {
      color: "tertiary",
      name: r,
      size: "sm"
    })
  }), e[2] = r, e[3] = s) : s = e[3], s;
}
var gGg = L({
  "source-icon.react.js"() {
    "use strict";

    E(), Rt(), zO(), XH0();
  }
});
function ZH0(t) {
  const e = t.copyText?.trim();
  if (e) return e;
  switch (t.id) {
    case "branch":
      return t.text.trim() || void 0;
    case "repo":
      {
        const n = t.secondaryText?.trim();
        return n || t.text.trim() || void 0;
      }
    case "folder":
      return t.text.trim() || void 0;
    case "worktree":
      return t.text.trim() || void 0;
    case "remote":
      return t.text.trim() || void 0;
    case "cloud":
      return t.secondaryText?.trim() && t.text.trim() || void 0;
    case "model":
    case "draft":
    case "remoteControl":
    case "selfHosted":
    case "scheduledTask":
    case "source":
      return;
    default:
      return t.id;
  }
}
var JH0 = L({
  "agent-metadata-tooltip-types.js"() {
    "use strict";

    E();
  }
});
import { c as fut } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as KG, jsxs as LOi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createElement as eW0 } from "./react-runtime/react/esm-index-production.js";
function T7l(t) {
  const e = fut(2),
    {
      title: n
    } = t;
  let i;
  return e[0] !== n ? (i = KG(Jt, {
    as: "div",
    color: "primary",
    rootStyle: XAt.title,
    size: "sm",
    weight: "medium",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function E7l(t) {
  const e = fut(12),
    {
      children: n,
      hasSecondary: i,
      icon: r
    } = t,
    s = i === void 0 ? !1 : i;
  let o;
  e[0] !== s ? (o = s ? {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z"
  } : {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4"
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = s || void 0;
  let l;
  e[2] !== s ? (l = s ? {
    className: "glass-78zum5 glass-l56j7k glass-493x5y"
  } : {
    className: "glass-78zum5 glass-l56j7k glass-exx8yu"
  }, e[2] = s, e[3] = l) : l = e[3];
  let c;
  e[4] !== r || e[5] !== l ? (c = KG("span", {
    ...l,
    "aria-hidden": !0,
    children: r
  }), e[4] = r, e[5] = l, e[6] = c) : c = e[6];
  let u;
  return e[7] !== n || e[8] !== o || e[9] !== a || e[10] !== c ? (u = LOi("div", {
    ...o,
    "data-has-secondary": a,
    children: [c, n]
  }), e[7] = n, e[8] = o, e[9] = a, e[10] = c, e[11] = u) : u = e[11], u;
}
function tW0(t) {
  return t === "branch" || t === "folder" || t === "repo";
}
function nW0(t) {
  const e = new Map();
  return t.map(n => {
    const i = e.get(n.id) ?? 0;
    return e.set(n.id, i + 1), i === 0 ? n.id : `${n.id}:${i}`;
  });
}
function vGg(t) {
  const e = fut(11),
    {
      row: n
    } = t,
    i = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let r;
  e[0] !== n.id || e[1] !== n.sourceShowValue ? (r = n.id === "source" && n.sourceShowValue !== void 0 ? KG(fGg, {
    source: n.sourceShowValue
  }) : null, e[0] = n.id, e[1] = n.sourceShowValue, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== s || e[4] !== n.icon ? (o = s ?? (typeof n.icon == "string" ? KG($t, {
    color: "tertiary",
    name: n.icon,
    size: "sm"
  }) : KG("span", {
    className: "glass-1lbmi28 glass-78zum5",
    children: w7l(n.icon.modelName, SGg)
  })), e[3] = s, e[4] = n.icon, e[5] = o) : o = e[5];
  const a = o;
  let l;
  e[6] !== i ? (l = i ? {
    className: "glass-78zum5 glass-l56j7k glass-493x5y"
  } : {
    className: "glass-78zum5 glass-l56j7k glass-exx8yu"
  }, e[6] = i, e[7] = l) : l = e[7];
  let c;
  return e[8] !== a || e[9] !== l ? (c = KG("span", {
    ...l,
    "aria-hidden": !0,
    children: a
  }), e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function _Gg(t) {
  const e = fut(7),
    {
      row: n
    } = t;
  let i;
  e[0] !== n.text ? (i = KG(Jt, {
    color: "secondary",
    rootStyle: XAt.rowText,
    size: "sm",
    truncate: !0,
    children: n.text
  }), e[0] = n.text, e[1] = i) : i = e[1];
  let r;
  e[2] !== n.secondaryText ? (r = n.secondaryText !== void 0 && n.secondaryText.length > 0 ? KG(Jt, {
    color: "tertiary",
    rootStyle: XAt.rowText,
    size: "sm",
    truncate: !0,
    children: n.secondaryText
  }) : null, e[2] = n.secondaryText, e[3] = r) : r = e[3];
  let s;
  return e[4] !== i || e[5] !== r ? (s = LOi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
    children: [i, r]
  }), e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function I7l(t) {
  const e = fut(13),
    {
      ariaLabel: n,
      icon: i,
      onActivate: r,
      text: s,
      title: o
    } = t;
  let a;
  e[0] !== r ? (a = h => {
    h.key !== "Enter" && h.key !== " " || (h.preventDefault(), h.stopPropagation(), r());
  }, e[0] = r, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== i ? (c = KG("span", {
    className: "glass-78zum5 glass-l56j7k",
    "aria-hidden": !0,
    children: i
  }), e[2] = i, e[3] = c) : c = e[3];
  let u;
  e[4] !== s ? (u = KG("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
    children: KG(Jt, {
      color: "secondary",
      rootStyle: XAt.rowText,
      size: "sm",
      truncate: !0,
      children: s
    })
  }), e[4] = s, e[5] = u) : u = e[5];
  let d;
  return e[6] !== n || e[7] !== l || e[8] !== r || e[9] !== c || e[10] !== u || e[11] !== o ? (d = LOi("div", {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r",
    "aria-label": n,
    "data-actionable": !0,
    onClick: r,
    onKeyDown: l,
    role: "link",
    tabIndex: 0,
    title: o,
    children: [c, u]
  }), e[6] = n, e[7] = l, e[8] = r, e[9] = c, e[10] = u, e[11] = o, e[12] = d) : d = e[12], d;
}
function iW0(t) {
  const e = fut(24),
    {
      row: n,
      copyText: i,
      copyToClipboard: r,
      showCopyIcon: s
    } = t,
    [o, a] = Yie(yGg);
  let l;
  e[0] !== i || e[1] !== r || e[2] !== a ? (l = () => {
    r(i), a();
  }, e[0] = i, e[1] = r, e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== c ? (u = function (I) {
    I.key !== "Enter" && I.key !== " " || (I.preventDefault(), I.stopPropagation(), c());
  }, e[4] = c, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = D("glass.agentMetadataTooltip.clickToCopy", "Click to copy"), e[6] = h) : h = e[6];
  const p = h,
    f = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let g;
  e[7] !== f || e[8] !== s ? (g = s ? f ? {
    className: "glass-rvj5dj glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z glass-6dcyay glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : {
    className: "glass-rvj5dj glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-6dcyay glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : f ? {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  } : {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4 glass-1ypdohk glass-1e1y6u3 glass-1y3gkto glass-4xl6zf glass-9v5kkp glass-1725o6r glass--default-marker"
  }, e[7] = f, e[8] = s, e[9] = g) : g = e[9];
  const _ = g,
    b = f || void 0;
  let y, S;
  e[10] !== n ? (y = KG(vGg, {
    row: n
  }), S = KG(_Gg, {
    row: n
  }), e[10] = n, e[11] = y, e[12] = S) : (y = e[11], S = e[12]);
  let k;
  e[13] !== o || e[14] !== s ? (k = s ? KG("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-80aoqz glass-13a6bvl",
    children: KG($t, {
      color: "tertiary",
      name: o ? "check" : "copy",
      rootStyle: o ? [XAt.rowCopyIcon, XAt.rowCopyIconVisible] : XAt.rowCopyIcon
    })
  }) : null, e[13] = o, e[14] = s, e[15] = k) : k = e[15];
  let w;
  return e[16] !== d || e[17] !== _ || e[18] !== b || e[19] !== y || e[20] !== S || e[21] !== k || e[22] !== c ? (w = LOi("div", {
    ..._,
    "data-copyable": !0,
    "data-has-secondary": b,
    onClick: c,
    onKeyDown: d,
    role: "button",
    tabIndex: 0,
    title: p,
    children: [y, S, k]
  }), e[16] = d, e[17] = _, e[18] = b, e[19] = y, e[20] = S, e[21] = k, e[22] = c, e[23] = w) : w = e[23], w;
}
function bGg(t) {
  const e = fut(11),
    {
      row: n,
      rowKey: i
    } = t,
    r = n.secondaryText !== void 0 && n.secondaryText.length > 0;
  let s;
  e[0] !== r ? (s = r ? {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-7a106z"
  } : {
    className: "glass-rvj5dj glass-1gyi8pe glass-h8yej3 glass-lg1q0c glass-vptqrk glass-6s0dn4"
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = r || void 0;
  let a, l;
  e[2] !== n ? (a = KG(vGg, {
    row: n
  }), l = KG(_Gg, {
    row: n
  }), e[2] = n, e[3] = a, e[4] = l) : (a = e[3], l = e[4]);
  let c;
  return e[5] !== i || e[6] !== s || e[7] !== o || e[8] !== a || e[9] !== l ? (c = eW0("div", {
    ...s,
    "data-has-secondary": o,
    key: i
  }, a, l), e[5] = i, e[6] = s, e[7] = o, e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function rW0(t) {
  const e = fut(7),
    {
      detailRows: n,
      rowKeys: i
    } = t,
    r = YAt();
  let s;
  if (e[0] !== r || e[1] !== n || e[2] !== i) {
    let o;
    e[4] !== r || e[5] !== i ? (o = (a, l) => {
      const c = i[l] ?? `${a.id}:${l}`,
        u = ZH0(a);
      return u === void 0 ? KG(bGg, {
        row: a,
        rowKey: c
      }, c) : KG(iW0, {
        copyText: u,
        copyToClipboard: r,
        row: a,
        showCopyIcon: tW0(a.id)
      }, c);
    }, e[4] = r, e[5] = i, e[6] = o) : o = e[6], s = n.map(o), e[0] = r, e[1] = n, e[2] = i, e[3] = s;
  } else s = e[3];
  return s;
}
function yTs(t) {
  const e = fut(10),
    {
      detailRows: n,
      copyableMetadata: i,
      leading: r,
      trailing: s
    } = t;
  let o;
  e[0] !== n ? (o = nW0(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== i || e[3] !== n || e[4] !== a ? (l = i === !0 ? KG(rW0, {
    detailRows: n,
    rowKeys: a
  }) : n.map((u, d) => {
    const h = a[d] ?? `${u.id}:${d}`;
    return KG(bGg, {
      row: u,
      rowKey: h
    }, h);
  }), e[2] = i, e[3] = n, e[4] = a, e[5] = l) : l = e[5];
  let c;
  return e[6] !== r || e[7] !== l || e[8] !== s ? (c = LOi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli glass-193iq5w",
    "data-component": "glass-agent-metadata-tooltip-body",
    children: [r, l, s]
  }), e[6] = r, e[7] = l, e[8] = s, e[9] = c) : c = e[9], c;
}
var yGg,
  SGg,
  XAt,
  STs = L({
    "glass-agent-metadata-tooltip-body.react.js"() {
      "use strict";

      E(), Rt(), Lt(), vKe(), _Be(), C7l(), gGg(), JH0(), yGg = 2e3, SGg = 12, XAt = {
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
    }
  });
function XNn() {
  return Qe(qEt);
}
var OOi = L({
  "use-branch-metadata-service.react.js"() {
    "use strict";

    E(), Hze(), Yn();
  }
});
import { useState as sW0 } from "./react-runtime/react/esm-index-production.js";
function QNn(t) {
  const [e, n] = sW0(t);
  return Jh(e, t) || n(t), e;
}
var FOi = L({
  "use-stable-object.react.js"() {
    "use strict";

    E(), sp();
  }
});
import { c as oW0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as aW0, useSyncExternalStore as lW0 } from "./react-runtime/react/esm-index-production.js";
function VO(t, e, n) {
  const i = oW0(3),
    r = n === void 0 ? Jh : n,
    s = aW0(void 0);
  let o;
  return i[0] !== e || i[1] !== r ? (o = () => {
    const l = e(),
      c = s.current;
    return c && r(c.value, l) ? c.value : (s.current = {
      value: l
    }, l);
  }, i[0] = e, i[1] = r, i[2] = o) : o = i[2], lW0(t, o);
}
var YG = L({
  "use-stable-sync-external-store.react.js"() {
    "use strict";

    E(), sp();
  }
});
import { c as QAt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as kGg, useMemo as cW0, useRef as uW0, useSyncExternalStore as wGg } from "./react-runtime/react/esm-index-production.js";
function ZAt(t) {
  const e = QAt(11),
    n = Qe(xle),
    i = kGg(iOi);
  let r, s;
  e[0] !== t ? (r = t?.trim() || void 0, s = ap(r), e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  const o = s;
  let a;
  e[3] !== i || e[4] !== r || e[5] !== o || e[6] !== n ? (a = d => {
    if (!r) return dW0;
    const h = i ? [n.subscribe(r)] : [],
      p = n.onDidChangeLifecycle(f => {
        f === o && d();
      });
    return () => x1(p, ...h);
  }, e[3] = i, e[4] = r, e[5] = o, e[6] = n, e[7] = a) : a = e[7];
  const l = a;
  let c;
  e[8] !== r || e[9] !== n ? (c = () => r ? n.getLifecycle(r) : vkl, e[8] = r, e[9] = n, e[10] = c) : c = e[10];
  const u = c;
  return wGg(l, u, u);
}
function dW0() {}
function hW0(t) {
  const e = QAt(2),
    n = QNn(t);
  let i;
  return e[0] !== n ? (i = [...new Set(n.map(pW0).filter(Boolean))].sort(), e[0] = n, e[1] = i) : i = e[1], i;
}
function pW0(t) {
  return t.trim();
}
function CGg(t, e) {
  const n = QAt(8),
    i = Qe(xle),
    r = kGg(iOi) && e,
    s = hW0(t);
  let o;
  n[0] !== r || n[1] !== s || n[2] !== i ? (o = c => {
    if (s.length === 0) return mW0;
    const u = new Set(s.map(ap)),
      d = r ? s.map(p => i.subscribe(p)) : [],
      h = i.onDidChangeLifecycle(p => {
        u.has(p) && c();
      });
    return () => x1(h, ...d);
  }, n[0] = r, n[1] = s, n[2] = i, n[3] = o) : o = n[3];
  const a = o;
  let l;
  return n[4] !== s || n[5] !== i || n[6] !== a ? (l = {
    store: i,
    normalizedUrls: s,
    subscribe: a
  }, n[4] = s, n[5] = i, n[6] = a, n[7] = l) : l = n[7], l;
}
function mW0() {}
function TGg(t, e) {
  const n = QAt(9),
    {
      store: i,
      normalizedUrls: r,
      subscribe: s
    } = CGg(t, e);
  let o;
  n[0] !== i ? (o = h => i.getLifecycle(h), n[0] = i, n[1] = o) : o = n[1];
  const a = o;
  let l;
  n[2] !== r || n[3] !== i ? (l = () => r.map(h => sme(i.getLifecycle(h))), n[2] = r, n[3] = i, n[4] = l) : l = n[4];
  const u = VO(s, l);
  let d;
  return n[5] !== a || n[6] !== r || n[7] !== u ? (d = {
    normalizedUrls: r,
    statuses: u,
    getPrLifecycle: a
  }, n[5] = a, n[6] = r, n[7] = u, n[8] = d) : d = n[8], d;
}
function fW0(t, e) {
  const n = QAt(3),
    {
      statuses: i,
      getPrLifecycle: r
    } = TGg(t, e);
  let s;
  return n[0] !== r || n[1] !== i ? (s = {
    statusKey: i,
    getPrLifecycle: r
  }, n[0] = r, n[1] = i, n[2] = s) : s = n[2], s;
}
function EGg(t, e) {
  const n = QAt(5),
    {
      normalizedUrls: i,
      statuses: r
    } = TGg(t, e);
  let s;
  if (n[0] !== i || n[1] !== r) {
    let o;
    n[3] !== r ? (o = (a, l) => [a, r[l]], n[3] = r, n[4] = o) : o = n[4], s = new Map(i.map(o)), n[0] = i, n[1] = r, n[2] = s;
  } else s = n[2];
  return s;
}
function x7l(t) {
  return EGg(t, !0);
}
function IGg(t) {
  return EGg(t, !1);
}
function gW0(t) {
  const e = QAt(3),
    {
      store: n,
      normalizedUrls: i,
      subscribe: r
    } = CGg(t, !0);
  let s;
  return e[0] !== i || e[1] !== n ? (s = () => new Map(i.map(o => [o, n.getLifecycle(o)])), e[0] = i, e[1] = n, e[2] = s) : s = e[2], VO(r, s, vW0);
}
function vW0(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r === void 0 || !_W0(i, r)) return !1;
  }
  return !0;
}
function _W0(t, e) {
  if (t === e) return !0;
  switch (t.kind) {
    case "none":
    case "loading":
      return e.kind === t.kind;
    case "known":
      return e.kind === "known" && e.status === t.status && e.title === t.title && e.source === t.source;
    case "stale":
      return e.kind === "stale" && e.status === t.status && e.title === t.title && e.reason === t.reason;
    default:
      return t;
  }
}
function bW0(t) {
  return fW0(t, !1);
}
function kTs(t, e = t?.prUrl) {
  const n = ZAt(e);
  return cW0(() => t && J2i(t, n), [t, n]);
}
function A7l() {
  const t = QAt(7),
    e = Qe(xle),
    n = XNn(),
    i = uW0(0);
  let r;
  t[0] !== n || t[1] !== e ? (r = c => {
    const u = () => {
        i.current = i.current + 1, c();
      },
      d = e.onDidChangeLifecycle(u),
      h = n.onDidChangeBranchMetadata(u);
    return () => x1(d, h);
  }, t[0] = n, t[1] = e, t[2] = r) : r = t[2];
  const s = r;
  let o;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (o = () => i.current, t[3] = o) : o = t[3];
  const a = wGg(s, o);
  let l;
  return t[4] !== n || t[5] !== e ? (l = c => {
    const u = Okl(c, n);
    return {
      prUrl: u,
      status: u ? sme(e.getLifecycle(u)) : void 0
    };
  }, t[4] = n, t[5] = e, t[6] = l) : l = t[6], l;
}
var KV = L({
  "use-pr-lifecycle.react.js"() {
    "use strict";

    E(), Ve(), Alt(), R9l(), nS(), dTe(), xlt(), i7(), OOi(), Yn(), FOi(), YG();
  }
});
import { useMemo as R7l, useLayoutEffect as yW0, useEffect as xGg, useRef as ZNn, useCallback as wTs } from "./react-runtime/react/esm-index-production.js";
function SW0() {
  for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
  return R7l(() => i => {
    e.forEach(r => r(i));
  }, e);
}
function JNn(t) {
  const e = Object.prototype.toString.call(t);
  return e === "[object Window]" || e === "[object global]";
}
function P7l(t) {
  return "nodeType" in t;
}
function wme(t) {
  var e, n;
  return t ? JNn(t) ? t : P7l(t) && (e = (n = t.ownerDocument) == null ? void 0 : n.defaultView) != null ? e : window : window;
}
function M7l(t) {
  const {
    Document: e
  } = wme(t);
  return t instanceof e;
}
function BOi(t) {
  return JNn(t) ? !1 : t instanceof wme(t).HTMLElement;
}
function AGg(t) {
  return t instanceof wme(t).SVGElement;
}
function eLn(t) {
  return t ? JNn(t) ? t.document : P7l(t) ? M7l(t) ? t : BOi(t) || AGg(t) ? t.ownerDocument : document : document : document;
}