function NOI(t) {
  return [`Start this Project from the existing agent "${t.title}" (${t.agentId}).`, "That agent is joining this Project as its first worker and is still running its task, so do not start, delegate, or redo work.", "End your turn and wait for the user."].join(" ");
}
pu(), IL(), kd(), Yn();
function LOI(t) {
  const e = DOI(3),
    n = _l(NBb),
    i = l6s(),
    r = Qe(ll),
    s = Gm(t?.workspaceFactory.workspace) !== void 0,
    o = t?.header,
    a = n && i && s && o !== void 0 && LBb(o) ? o.id : void 0;
  let l;
  return e[0] !== a || e[1] !== r ? (l = a === void 0 ? void 0 : () => r.emit({
    type: "convertAgentToProjectRequested",
    payload: {
      agentId: a
    }
  }), e[0] = a, e[1] = r, e[2] = l) : l = e[2], l;
}
vBi(), d8i(), pu(), Ltn(), Tce(), E(), zx(), pN();
import { c as OOI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FOI({
  legacyAutomationsEnabled: t,
  rolloutEnabled: e
}) {
  return {
    available: iYt({
      legacyAutomationsEnabled: t,
      rolloutEnabled: e
    }),
    enabled: e
  };
}
function ENt() {
  const t = OOI(3),
    e = _l(blt),
    n = _l(ylt);
  let i;
  return t[0] !== e || t[1] !== n ? (i = FOI({
    legacyAutomationsEnabled: e,
    rolloutEnabled: n
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
HF(), GG(), Uk(), F0(), E(), mp(), Ja(), xS(), ul(), vb(), Bh(), htn(), zgc(), C1e(), uZt(), kme(), Y2t(), I7i(), mm(), n7e(), t1e(), pu(), i7e(), HOs(), Yn();
import { c as BOI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OBb() {
  const t = BOI(22),
    e = Qe(oa),
    n = Qe(Kce),
    i = Qe(tg),
    r = Qe(ia),
    s = Qe($1),
    o = _l("enable_add_local_agent_to_cloud_project"),
    a = x7i(),
    l = A7i(),
    c = !t7e(),
    {
      workers: u
    } = dtn(!0);
  let d;
  t[0] !== s ? (d = {
    cloudEnvService: s
  }, t[0] = s, t[1] = d) : d = t[1];
  const {
    cloudProjects: h
  } = e1e(d);
  let p;
  t[2] !== l || t[3] !== h || t[4] !== c || t[5] !== u || t[6] !== r || t[7] !== a || t[8] !== i ? (p = k => {
    const w = ehc({
        agentHeader: k,
        repoUrls: Fk(k.trackedGitRepos.value),
        cloudProjects: h,
        workspaceMetadataService: i,
        connectedPrivateWorkers: u
      }),
      T = r.applicationUserPersistentStorage.dashboardUserId;
    return jKv({
      remoteControlUserSettingEnabled: a,
      migrationDirections: VNn(k, {
        isOnThisComputersWorker: k.source === "cloud" && lut(k, i)
      }),
      shouldSuppressMissingWorktreeQuickActions: !1,
      hasActiveComputeTargetPill: !1,
      remoteControlTarget: w,
      hasValidDashboardUserId: T !== void 0 && T > 0,
      cloudAgentsAllowed: l,
      privacyModeAllowsRemoteControl: c,
      hasWorkspaceBackedPrivateWorker: w !== void 0
    }) ? w : void 0;
  }, t[2] = l, t[3] = h, t[4] = c, t[5] = u, t[6] = r, t[7] = a, t[8] = i, t[9] = p) : p = t[9];
  const f = p;
  let g;
  t[10] !== o || t[11] !== f ? (g = k => o && f(k) !== void 0, t[10] = o, t[11] = f, t[12] = g) : g = t[12];
  const _ = g;
  let b;
  t[13] !== o || t[14] !== e || t[15] !== n || t[16] !== f ? (b = async (k, w) => {
    if (!o) throw new Error(`Adding a local agent to a cloud Project is not enabled (agent ${k})`);
    const T = e.getAgentHeader(k);
    if (T === void 0) throw new Error(`Agent not found: ${k}`);
    const I = f(T);
    if (I === void 0) throw new Error(`Remote Control is not available for agent ${k}`);
    return hzv(n.migrateAgent({
      sourceAgentId: k,
      targetEnvironment: tce(I),
      targetLabel: a4n,
      entrypoint: "add_to_project",
      promoteMirrorBcId: oMr(k),
      cloudProjectAgentId: w
    }));
  }, t[13] = o, t[14] = e, t[15] = n, t[16] = f, t[17] = b) : b = t[17];
  const y = b;
  let S;
  return t[18] !== o || t[19] !== _ || t[20] !== y ? (S = {
    enabled: o,
    canMove: _,
    move: y
  }, t[18] = o, t[19] = _, t[20] = y, t[21] = S) : S = t[21], S;
}
e7e(), IL(), N6s(), kd(), $X(), Yn(), zf(), s8i(), r6(), E(), Sn(), vv(), Sd(), Av(), rnn(), Yn();
import { useEffect as UOI } from "./react-runtime/react/esm-index-production.js";
function FBb(t) {
  return t.getWorkspace().folders.map(e => st.joinPath(e.uri, ".vscode/tasks.json"));
}
function jOI(t, e) {
  return FBb(e).some(n => t.contains(n));
}
async function $OI(t, e) {
  return (await Promise.all(FBb(e).map(i => t.exists(i).catch(() => !1)))).some(Boolean);
}
function HOI(t) {
  const e = Np(t, a_),
    n = Np(t, J_),
    i = Np(t, lht);
  UOI(() => {
    if (!e || !n || !i) return;
    let r = !1,
      s = 0;
    const o = () => {
      const c = ++s;
      $OI(e, n).then(u => {
        !r && c === s && i.setContext(Gys.key, u);
      }).catch(() => {
        !r && c === s && i.setContext(Gys.key, !1);
      });
    };
    o();
    const a = n.onDidChangeWorkspaceFolders(() => o()),
      l = e.onDidFilesChange(c => {
        jOI(c, n) && o();
      });
    return () => {
      r = !0, a.dispose(), l.dispose(), i.deleteContext(Gys.key);
    };
  }, [e, n, i]);
}
E(), ux(), Ri(), Yn();
import { c as WOI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as GOI, useState as qOI } from "./react-runtime/react/esm-index-production.js";
function Vnu() {
  const t = WOI(3),
    e = Qe($C),
    [n, i] = qOI(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    if (!La) return;
    let o = !1;
    return e.cursorHasWSLFeatureInstalled().then(a => {
      o || i(a);
    }).catch(() => {
      o || i(!1);
    }), () => {
      o = !0;
    };
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), GOI(r, s), La && n;
}
EL(), fme(), vv(), C1e(), xce(), Gme(), rnn(), ax(), TFn(), e3e(), a3(), JG(), $xt(), E(), pAn();
function Knu(t) {
  if (t.agentId === t.projectAgentId || t.agent.isProject?.value === !0 || t.project.source !== "cloud" || bVt(t.project) || t.project.isProject?.value !== !0 || t.project.subagentParentId?.trim() || t.agent.subagentParentId?.trim()) return "ineligible";
  if (t.agent.source === "local") {
    const e = t.canMoveLocalAgentIntoCloudProject;
    return e === void 0 ? "ineligible" : e() ? "ok" : "remote-control-unavailable";
  }
  return t.agent.source === "cloud" ? "ok" : "ineligible";
}
Y2t(), ojs(), RR(), E(), oS();
async function BBb({
  agentId: t,
  projectAgentId: e,
  source: n,
  getAgentHeader: i,
  reparentAgentIntoProject: r,
  moveLocalAgentIntoCloudProject: s,
  promoteAgent: o,
  isAgentPinned: a,
  unpinAgent: l,
  trackAgentAdded: c
}) {
  const u = i(t),
    d = a(t),
    h = (u?.conversationState.value?.turns.length ?? 0) > 0;
  let p = t,
    f = e;
  if (u?.source === "local" && i(e)?.source === "cloud") p = await s(t, e);else {
    const g = await r(t, e);
    f = g.projectRootId;
  }
  return o(p, f), l(p), c({
    projectId: f,
    threadId: p,
    source: n,
    wasPinned: d,
    agentHasMessages: h
  }), p;
}
Fb(), E(), bdt();
function UBb({
  projectAgentId: t,
  header: e,
  openState: n,
  analyticsService: i,
  surface: r
}) {
  const s = !n.getOpenSubagentIds(t).includes(e.id);
  n.open({
    parentAgentId: t,
    subagentId: e.id
  }), i.trackEvent("glass.projects.thread_opened", {
    projectId: t,
    threadId: e.id,
    source: "deeplink_bounce",
    threadKind: "plain",
    childEnvironment: _dt({
      agentId: e.id,
      header: e
    }),
    surface: r,
    forcedSplit: !1,
    firstOpen: s
  });
}
mm(), E(), Rt(), zx(), OE(), Av(), bYe(), pu();
import { c as zOI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AutomationsToolbarPortalContext as VOI } from "./workbench.anysphere-ui-automations.js";
import { useEffect as Ynu, useRef as KOI, useState as hZi } from "./react-runtime/react/esm-index-production.js";
import { createPortal as YOI } from "./react-runtime/react-dom/esm-index-production.js";
Yn(), TFn(), e3e(), E(), lp(), Rt();
import { c as KQe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { StatCard as yJs, StickyToolbar as XOI } from "./workbench.anysphere-ui-automations.js";
import { RunHistoryTable as QOI, RunSummaryOverview as ZOI } from "./workbench.anysphere-ui-automations.js";
import { useEffect as jBb, useState as SJs } from "./react-runtime/react/esm-index-production.js";
MP(), OE(), Ss(), qf(), Av(), k1(), bYe(), Yn(), w_(), S1(), E(), ux(), Xn(), bi(), qt(), Ve(), Yi(), Sn(), ta(), Un(), kt(), qx(), zx(), xV(), iS(), N2n(), ul(), Rs(), bs(), qf(), zd(), Ale(), Bh(), E(), bi(), wr(), E(), bi(), kt();
var kJs = gl("workspaceTrustPromptService"),
  $Bb = class extends Mc {};
function HBb(t, e) {
  const n = t.folders.map(i => i.uri);
  return t.configuration && sti(t.configuration, e) && n.push(t.configuration), n;
}
async function wJs(t, e, n, i) {
  if ((await Promise.all(t.map(o => n.getUriTrustInfo(o)))).every(o => o.trusted)) return;
  if (e === "require-trusted") throw new Error("Unattended agents require a trusted local workspace");
  const s = await i.prompt({
    workspacePaths: t.map(o => o.fsPath)
  });
  if (s === "dismissed") throw new $Bb();
  if (s === "cancel") throw new Mc();
  await n.setUrisTrust([...t], !0);
}
CUs(), E();
import { AUTOMATION_VISIBILITY_SCOPES as JOI } from "./workbench.anysphere-ui-automations.js";
import { normalizeAutomationPrefillWorkflowData as e6I } from "./workbench.anysphere-ui-automations.js";
E(), AP(), Mu(), Hu(), qu(), Ns(), E(), E(), E();
function INt(t, e) {
  const n = (t ?? []).map(i => i.trim()).filter(i => i.length > 0);
  return n.length > 0 ? n : typeof e == "string" && e.trim() !== "" ? [e.trim()] : [];
}
var xNt = Symbol("wireZeroSentinel"),
  t6I = {
    [SJ.UNSPECIFIED]: xNt,
    [SJ.OPENED]: "opened",
    [SJ.PUSHED]: "pushed",
    [SJ.MERGED]: "merged",
    [SJ.COMMENTED]: "commented",
    [SJ.DRAFT_OPENED]: "draftOpened",
    [SJ.LABELED]: "labeled",
    [SJ.UNLABELED]: "unlabeled",
    [SJ.CLOSED]: void 0
  };
function n6I(t) {
  const e = t6I[t];
  return e === void 0 ? null : e === xNt ? void 0 : e;
}
var i6I = {
  [Wat.GIT_CI_COMPLETION_CONDITION_UNSPECIFIED]: xNt,
  [Wat.GIT_CI_COMPLETION_CONDITION_FAILURE]: "failure",
  [Wat.GIT_CI_COMPLETION_CONDITION_SUCCESS]: "success",
  [Wat.GIT_CI_COMPLETION_CONDITION_ANY]: "any"
};
function r6I(t) {
  const e = i6I[t];
  return e === void 0 ? null : e === xNt ? void 0 : e;
}
var s6I = {
  [_4e.UNSPECIFIED]: xNt,
  [_4e.ANY]: "any",
  [_4e.SUCCESS]: "success",
  [_4e.FAILURE]: "failure",
  [_4e.CANCELLED]: "cancelled"
};
function o6I(t) {
  const e = s6I[t];
  return e === void 0 ? null : e === xNt ? void 0 : e;
}
var a6I = {
  [pze.UNSPECIFIED]: xNt,
  [pze.ON]: "on",
  [pze.OFF]: "off",
  [pze.CUSTOM]: "custom"
};
function l6I(t) {
  const e = a6I[t];
  return e === void 0 ? null : e === xNt ? void 0 : e;
}
var Xnu = {
    issueCreated: "issueCreated",
    statusChanged: "statusChanged",
    endOfCycle: "endOfCycle"
  },
  c6I = {
    incidentTriggered: "incidentTriggered",
    incidentAcknowledged: "incidentAcknowledged",
    incidentResolved: "incidentResolved",
    incidentEscalated: "incidentEscalated",
    incidentAny: "incidentAny"
  },
  u6I = {
    issueCreated: "issueCreated",
    issueResolved: "issueResolved",
    issueAssigned: "issueAssigned",
    issueArchived: "issueArchived",
    issueUnresolved: "issueUnresolved",
    issueAny: "issueAny"
  };
function d6I(t) {
  switch (t.case) {
    case "issueCreated":
      return {
        kind: Xnu[t.case]
      };
    case "statusChanged":
      return {
        kind: Xnu[t.case],
        statusIds: [...t.value.statusIds]
      };
    case "endOfCycle":
      return {
        kind: Xnu[t.case],
        cycleIds: [...t.value.cycleIds]
      };
    default:
      return {
        kind: "unrecognized"
      };
  }
}
function h6I(t) {
  return t.case === void 0 ? "unrecognized" : c6I[t.case] ?? "unrecognized";
}
function p6I(t) {
  return t.case === void 0 ? "unrecognized" : u6I[t.case] ?? "unrecognized";
}
var eHn = {
  kind: "unknown"
};
function m6I(t) {
  const e = [...t.userAllowlist],
    n = t.event;
  switch (n.case) {
    case "pullRequest":
      {
        const i = n6I(n.value.prAction);
        return i === null ? eHn : {
          kind: "gitPullRequest",
          repos: INt(n.value.repos, n.value.repo),
          userAllowlist: e,
          orgs: [...n.value.orgs],
          ignoreDraftPrs: n.value.ignoreDraftPrs,
          onlyOnce: n.value.onlyOnce,
          ...(i !== void 0 ? {
            activityFilter: i
          } : {}),
          labelName: n.value.labelName,
          commenterAllowlist: [...n.value.commenterAllowlist],
          commentContains: n.value.commentContains,
          commentContainsIsRegex: n.value.commentContainsIsRegex
        };
      }
    case "push":
      return {
        kind: "gitPush",
        repos: INt(n.value.repos, n.value.repo),
        userAllowlist: e,
        branch: n.value.branch
      };
    case "ciCompleted":
      {
        const i = r6I(n.value.condition);
        return i === null ? eHn : {
          kind: "gitCiCompleted",
          repos: [...n.value.repos],
          userAllowlist: e,
          branch: n.value.branch,
          ...(i !== void 0 ? {
            condition: i
          } : {}),
          ignoreBaseFailures: n.value.ignoreBaseFailures
        };
      }
    case "label":
      return {
        kind: "gitLabel",
        repos: [...n.value.repos],
        userAllowlist: e,
        labelName: n.value.labelName,
        onAdded: n.value.onAdded,
        onRemoved: n.value.onRemoved,
        pullRequests: n.value.pullRequests,
        issues: n.value.issues
      };
    case "issueComment":
      return {
        kind: "gitIssueComment",
        repos: [...n.value.repos],
        userAllowlist: e,
        commenterAllowlist: [...n.value.commenterAllowlist],
        commentContains: n.value.commentContains,
        commentContainsIsRegex: n.value.commentContainsIsRegex
      };
    case "pullRequestReviewComment":
      return {
        kind: "gitPullRequestReviewComment",
        repos: [...n.value.repos],
        userAllowlist: e,
        commenterAllowlist: [...n.value.commenterAllowlist],
        commentContains: n.value.commentContains,
        commentContainsIsRegex: n.value.commentContainsIsRegex
      };
    case "pullRequestReview":
      return {
        kind: "gitPullRequestReview",
        repos: [...n.value.repos],
        userAllowlist: e,
        onApproved: n.value.onApproved,
        onChangesRequested: n.value.onChangesRequested,
        onCommented: n.value.onCommented
      };
    case "reviewThread":
      return {
        kind: "gitReviewThread",
        repos: [...n.value.repos],
        userAllowlist: e,
        onResolved: n.value.onResolved,
        onUnresolved: n.value.onUnresolved
      };
    case "workflowRun":
      {
        const i = o6I(n.value.conclusion);
        return i === null ? eHn : {
          kind: "gitWorkflowRun",
          repos: [...n.value.repos],
          userAllowlist: e,
          workflowNames: [...n.value.workflowNames],
          branch: n.value.branch,
          ...(i !== void 0 ? {
            conclusion: i
          } : {})
        };
      }
    default:
      return eHn;
  }
}
function Qnu(t) {
  const e = f6I(t);
  return e.kind !== "unknown" || t.trigger.case === void 0 ? e : {
    kind: "unknown",
    wireCase: t.trigger.case
  };
}
function f6I(t) {
  const e = t.trigger;
  switch (e.case) {
    case "cron":
      return {
        kind: "cron",
        expression: e.value.cron
      };
    case "git":
      return m6I(e.value);
    case "slackTrigger":
      {
        const n = e.value.slackCompletionReactionMode === void 0 ? void 0 : l6I(e.value.slackCompletionReactionMode);
        return n === null ? eHn : {
          kind: "slackMessage",
          channels: INt(e.value.channels, e.value.channel),
          messageContains: e.value.messageContains,
          messageContainsIsRegex: e.value.messageContainsIsRegex,
          blockUnauthenticatedSlackUsers: e.value.blockUnauthenticatedSlackUsers,
          ...(e.value.topLevelOnly !== void 0 ? {
            topLevelOnly: e.value.topLevelOnly
          } : {}),
          ...(n !== void 0 ? {
            completionReactionMode: n
          } : {}),
          ...(e.value.slackCompletionReactionCustomEmoji !== void 0 ? {
            completionReactionCustomEmoji: e.value.slackCompletionReactionCustomEmoji
          } : {})
        };
      }
    case "slackReactionAdded":
      return {
        kind: "slackReactionAdded",
        channels: INt(e.value.channels, e.value.channel),
        emojiName: e.value.emojiName,
        blockUnauthenticatedSlackUsers: e.value.blockUnauthenticatedSlackUsers,
        onlyOwnerReactions: e.value.onlyOwnerReactions
      };
    case "slackChannelCreated":
      return {
        kind: "slackChannelCreated",
        channelNameContains: e.value.channelNameContains
      };
    case "microsoftTeamsTrigger":
      return {
        kind: "microsoftTeamsMessage",
        tenantId: e.value.tenantId,
        teamIds: INt(e.value.teamIds, e.value.teamId),
        channelIds: [...e.value.channelIds],
        messageContains: e.value.messageContains,
        messageContainsIsRegex: e.value.messageContainsIsRegex,
        blockUnauthenticatedTeamsUsers: e.value.blockUnauthenticatedTeamsUsers
      };
    case "microsoftTeamsChannelCreated":
      return {
        kind: "microsoftTeamsChannelCreated",
        tenantId: e.value.tenantId,
        teamIds: [...e.value.teamIds],
        channelNameContains: e.value.channelNameContains
      };
    case "linear":
      return {
        kind: "linear",
        event: d6I(e.value.event),
        projectIds: [...e.value.projectIds],
        teamIds: [...e.value.teamIds]
      };
    case "webhook":
      return {
        kind: "webhook"
      };
    case "pagerduty":
      return {
        kind: "pagerduty",
        event: h6I(e.value.event),
        serviceIds: [...e.value.serviceIds]
      };
    case "sentry":
      return {
        kind: "sentry",
        event: p6I(e.value.event),
        projectIds: [...e.value.projectIds]
      };
    default:
      return eHn;
  }
}
function g6I(t) {
  return Qnu(t).kind;
}
function v6I(t) {
  if (t !== void 0) return {
    ...(t.id !== void 0 ? {
      id: t.id.toString()
    } : {}),
    name: t.name
  };
}
function WBb(t) {
  const e = t.action;
  switch (e.case) {
    case "gitPr":
      return {
        kind: "gitPr"
      };
    case "prComment":
      return {
        kind: "prComment",
        minimizePreviousComments: e.value.minimizePreviousComments,
        allowInlineComments: e.value.allowInlineComments,
        resolveStaleThreads: e.value.resolveStaleThreads,
        allowApprove: e.value.allowApprove
      };
    case "slack":
      return {
        kind: "slack",
        channels: INt(e.value.channels, e.value.channel),
        generalized: e.value.generalized,
        respondInThread: e.value.respondInThread,
        postAsThread: e.value.postAsThread
      };
    case "microsoftTeams":
      return {
        kind: "microsoftTeams",
        tenantId: e.value.tenantId,
        teamId: e.value.teamId,
        channelIds: INt(e.value.channelIds, e.value.channelId),
        generalized: e.value.generalized,
        respondInThread: e.value.respondInThread,
        postAsThread: e.value.postAsThread
      };
    case "readSlack":
      return {
        kind: "readSlack"
      };
    case "readMicrosoftTeams":
      return {
        kind: "readMicrosoftTeams"
      };
    case "mcp":
      {
        const n = v6I(e.value.server);
        return {
          kind: "mcp",
          ...(n !== void 0 ? {
            server: n
          } : {})
        };
      }
    case "requestReviewers":
      return {
        kind: "requestReviewers"
      };
    default:
      return {
        kind: "unknown",
        ...(e.case !== void 0 ? {
          wireCase: e.case
        } : {})
      };
  }
}
function _6I(t) {
  return WBb(t).kind;
}
var tHn = Symbol("wireZeroSentinel"),
  b6I = {
    [HVt.UNSPECIFIED]: tHn,
    [HVt.STANDARD]: "standard",
    [HVt.HARD]: "hard"
  };
function y6I(t) {
  const e = b6I[t];
  return e === tHn || e === void 0 ? void 0 : e;
}
var S6I = {
  [WVt.UNSPECIFIED]: tHn,
  [WVt.SAME_CHAT]: "sameChat",
  [WVt.NEW_AGENT]: "newAgent"
};
function k6I(t) {
  const e = S6I[t];
  return e === tHn || e === void 0 ? void 0 : e;
}
var w6I = {
  [lxi.UNSPECIFIED]: tHn,
  [lxi.OPEN_GIT_PR]: "openGitPr"
};
function C6I(t) {
  const e = w6I[t];
  return e === tHn || e === void 0 ? void 0 : e;
}
var T6I = {
  [gie.UNSPECIFIED]: "private",
  [gie.USER]: "private",
  [gie.TEAM]: "team",
  [gie.TEAM_VISIBLE]: "team_visible",
  [gie.TEAM_EDITABLE]: "team_editable",
  [gie.TEAM_EDITABLE_USER]: "team_editable_user"
};
function E6I(t) {
  return T6I[t] ?? "private";
}
function GBb(t) {
  if (!(t === void 0 || t.modelId === "")) return {
    modelId: t.modelId,
    parameters: t.parameters.map(e => ({
      id: e.id,
      value: e.value
    })),
    ...(t.maxMode !== void 0 ? {
      maxMode: t.maxMode
    } : {})
  };
}
function I6I(t) {
  const e = y6I(t.effortLevel),
    n = t.runMode === void 0 ? void 0 : k6I(t.runMode),
    i = GBb(t.modelSelection);
  return {
    text: t.prompt,
    ...(e !== void 0 ? {
      effortLevel: e
    } : {}),
    ...(t.model !== void 0 ? {
      model: t.model
    } : {}),
    ...(i !== void 0 ? {
      modelSelection: i
    } : {}),
    ...(t.isFilter !== void 0 ? {
      isFilter: t.isFilter
    } : {}),
    ...(n !== void 0 ? {
      runMode: n
    } : {})
  };
}
function x6I(t) {
  if (t !== void 0) return {
    repos: INt(t.repos, t.repo),
    branch: t.branch
  };
}
function A6I(t) {
  if (t !== void 0) return {
    ...(t.skipInstall !== void 0 ? {
      skipInstall: t.skipInstall
    } : {}),
    ...(t.privateWorker !== void 0 ? {
      privateWorkerLabels: t.privateWorker.labels.map(e => ({
        key: e.key,
        value: e.value
      }))
    } : {}),
    ...(t.environmentPublicId !== void 0 ? {
      environmentPublicId: t.environmentPublicId
    } : {})
  };
}
function pZi(t, e) {
  const n = x6I(t.gitConfig),
    i = A6I(t.agentOptions),
    r = GBb(t.modelSelection),
    s = t.disabledDefaultTools.map(C6I).filter(o => o !== void 0);
  return {
    ...(e?.name !== void 0 ? {
      name: e.name
    } : {}),
    ...(e?.description !== void 0 ? {
      description: e.description
    } : {}),
    ...(e?.templateId !== void 0 ? {
      templateId: e.templateId
    } : {}),
    triggers: t.triggers.map(Qnu),
    actions: t.actions.map(WBb),
    prompts: t.prompts.map(I6I),
    ...(t.model !== void 0 ? {
      model: t.model
    } : {}),
    ...(r !== void 0 ? {
      modelSelection: r
    } : {}),
    ...(n !== void 0 ? {
      gitContext: n
    } : {}),
    ...(i !== void 0 ? {
      agentOptions: i
    } : {}),
    ...(t.memoryEnabled !== void 0 ? {
      memoryEnabled: t.memoryEnabled
    } : {}),
    ...(s.length > 0 ? {
      disabledDefaultTools: s
    } : {}),
    ...(e?.scope !== void 0 ? {
      scope: e.scope
    } : {}),
    ...(t.managedConfig !== void 0 ? {
      managedConfig: t.managedConfig.toJson()
    } : {})
  };
}
E(), hr();
var qBb = class extends Error {
    constructor(t) {
      super(`cannot serialize ${t} to the wire: this arm carries a config this client cannot represent (saving would rewrite its semantics)`), this.name = "AutomationsDraftToWireError";
    }
  },
  R6I = {
    opened: SJ.OPENED,
    pushed: SJ.PUSHED,
    merged: SJ.MERGED,
    commented: SJ.COMMENTED,
    draftOpened: SJ.DRAFT_OPENED,
    labeled: SJ.LABELED,
    unlabeled: SJ.UNLABELED
  },
  P6I = {
    failure: Wat.GIT_CI_COMPLETION_CONDITION_FAILURE,
    success: Wat.GIT_CI_COMPLETION_CONDITION_SUCCESS,
    any: Wat.GIT_CI_COMPLETION_CONDITION_ANY
  },
  M6I = {
    any: _4e.ANY,
    success: _4e.SUCCESS,
    failure: _4e.FAILURE,
    cancelled: _4e.CANCELLED
  },
  D6I = {
    on: pze.ON,
    off: pze.OFF,
    custom: pze.CUSTOM
  },
  N6I = {
    standard: HVt.STANDARD,
    hard: HVt.HARD
  },
  L6I = {
    sameChat: WVt.SAME_CHAT,
    newAgent: WVt.NEW_AGENT
  },
  O6I = {
    openGitPr: lxi.OPEN_GIT_PR
  },
  F6I = {
    private: gie.USER,
    team: gie.TEAM,
    team_visible: gie.TEAM_VISIBLE,
    team_editable: gie.TEAM_EDITABLE,
    team_editable_user: gie.TEAM_EDITABLE_USER
  };
function Znu(t) {
  return F6I[t];
}
function B6I(t) {
  switch (t) {
    case "unspecified":
      return BPe.UNSPECIFIED;
    case "ui":
      return BPe.UI;
    case "deploy":
      return BPe.DEPLOY;
    case "any":
      return BPe.ANY;
    case "unrecognized":
      throw new qBb('managed-by kind "unrecognized"');
  }
}
var U6I = {
  portalWeb: Hat.PORTAL_WEB,
  glassUi: Hat.GLASS_UI,
  skillMcp: Hat.SKILL_MCP,
  configAsCode: Hat.CONFIG_AS_CODE
};
function Jnu(t) {
  return U6I[t];
}
var j6I = {
  executionRuns: qVt.EXECUTION_RUNS,
  filterEvaluations: qVt.FILTER_EVALUATIONS
};
function $6I(t) {
  return t === void 0 ? void 0 : j6I[t];
}
function H6I(t) {
  return t.map(e => {
    const n = e.value;
    switch (n.kind) {
      case "string":
        return new dxi({
          key: e.key,
          value: {
            case: "stringValue",
            value: n.value
          }
        });
      case "stringList":
        return new dxi({
          key: e.key,
          value: {
            case: "stringListValue",
            value: new Yas({
              values: [...n.values]
            })
          }
        });
      case "bool":
        return new dxi({
          key: e.key,
          value: {
            case: "boolValue",
            value: n.value
          }
        });
    }
  });
}
function W6I(t) {
  switch (t.kind) {
    case "issueCreated":
      return {
        case: "issueCreated",
        value: new Hll()
      };
    case "statusChanged":
      return {
        case: "statusChanged",
        value: new Wll({
          statusIds: [...t.statusIds]
        })
      };
    case "endOfCycle":
      return {
        case: "endOfCycle",
        value: new Gll({
          cycleIds: [...t.cycleIds]
        })
      };
    case "unrecognized":
      return {
        case: void 0
      };
  }
}
function G6I(t) {
  switch (t) {
    case "incidentTriggered":
      return {
        case: "incidentTriggered",
        value: new Vll()
      };
    case "incidentAcknowledged":
      return {
        case: "incidentAcknowledged",
        value: new Kll()
      };
    case "incidentResolved":
      return {
        case: "incidentResolved",
        value: new Yll()
      };
    case "incidentEscalated":
      return {
        case: "incidentEscalated",
        value: new Xll()
      };
    case "incidentAny":
      return {
        case: "incidentAny",
        value: new Qll()
      };
    case "unrecognized":
      return {
        case: void 0
      };
  }
}
function q6I(t) {
  switch (t) {
    case "issueCreated":
      return {
        case: "issueCreated",
        value: new Jll()
      };
    case "issueResolved":
      return {
        case: "issueResolved",
        value: new ecl()
      };
    case "issueAssigned":
      return {
        case: "issueAssigned",
        value: new tcl()
      };
    case "issueArchived":
      return {
        case: "issueArchived",
        value: new ncl()
      };
    case "issueUnresolved":
      return {
        case: "issueUnresolved",
        value: new icl()
      };
    case "issueAny":
      return {
        case: "issueAny",
        value: new rcl()
      };
    case "unrecognized":
      return {
        case: void 0
      };
  }
}
function Lmt(t, e) {
  return new UCe({
    trigger: {
      case: "git",
      value: new xll({
        userAllowlist: [...t],
        event: e
      })
    }
  });
}
function z6I(t) {
  switch (t.kind) {
    case "cron":
      return new UCe({
        trigger: {
          case: "cron",
          value: new Ill({
            cron: t.expression
          })
        }
      });
    case "gitPullRequest":
      return Lmt(t.userAllowlist, {
        case: "pullRequest",
        value: new All({
          ...(t.repos.length === 1 ? {
            repo: t.repos[0]
          } : {}),
          repos: [...t.repos],
          orgs: [...t.orgs],
          ignoreDraftPrs: t.ignoreDraftPrs,
          onlyOnce: t.onlyOnce,
          ...(t.activityFilter !== void 0 ? {
            prAction: R6I[t.activityFilter]
          } : {}),
          labelName: t.labelName,
          commenterAllowlist: [...t.commenterAllowlist],
          commentContains: t.commentContains,
          commentContainsIsRegex: t.commentContainsIsRegex
        })
      });
    case "gitPush":
      return Lmt(t.userAllowlist, {
        case: "push",
        value: new Rll({
          repo: t.repos[0] ?? "",
          repos: [...t.repos],
          branch: t.branch
        })
      });
    case "gitCiCompleted":
      return Lmt(t.userAllowlist, {
        case: "ciCompleted",
        value: new Pll({
          repos: [...t.repos],
          branch: t.branch,
          ...(t.condition !== void 0 ? {
            condition: P6I[t.condition]
          } : {}),
          ignoreBaseFailures: t.ignoreBaseFailures
        })
      });
    case "gitLabel":
      return Lmt(t.userAllowlist, {
        case: "label",
        value: new Fll({
          repos: [...t.repos],
          labelName: t.labelName,
          onAdded: t.onAdded,
          onRemoved: t.onRemoved,
          pullRequests: t.pullRequests,
          issues: t.issues
        })
      });
    case "gitIssueComment":
      return Lmt(t.userAllowlist, {
        case: "issueComment",
        value: new Mll({
          repos: [...t.repos],
          commenterAllowlist: [...t.commenterAllowlist],
          commentContains: t.commentContains,
          commentContainsIsRegex: t.commentContainsIsRegex
        })
      });
    case "gitPullRequestReviewComment":
      return Lmt(t.userAllowlist, {
        case: "pullRequestReviewComment",
        value: new Dll({
          repos: [...t.repos],
          commenterAllowlist: [...t.commenterAllowlist],
          commentContains: t.commentContains,
          commentContainsIsRegex: t.commentContainsIsRegex
        })
      });
    case "gitPullRequestReview":
      return Lmt(t.userAllowlist, {
        case: "pullRequestReview",
        value: new Nll({
          repos: [...t.repos],
          onApproved: t.onApproved,
          onChangesRequested: t.onChangesRequested,
          onCommented: t.onCommented
        })
      });
    case "gitReviewThread":
      return Lmt(t.userAllowlist, {
        case: "reviewThread",
        value: new Lll({
          repos: [...t.repos],
          onResolved: t.onResolved,
          onUnresolved: t.onUnresolved
        })
      });
    case "gitWorkflowRun":
      return Lmt(t.userAllowlist, {
        case: "workflowRun",
        value: new Oll({
          repos: [...t.repos],
          workflowNames: [...t.workflowNames],
          branch: t.branch,
          ...(t.conclusion !== void 0 ? {
            conclusion: M6I[t.conclusion]
          } : {})
        })
      });
    case "slackMessage":
      return new UCe({
        trigger: {
          case: "slackTrigger",
          value: new Bll({
            channel: t.channels[0] ?? "",
            channels: [...t.channels],
            messageContains: t.messageContains,
            messageContainsIsRegex: t.messageContainsIsRegex,
            blockUnauthenticatedSlackUsers: t.blockUnauthenticatedSlackUsers,
            ...(t.topLevelOnly !== void 0 ? {
              topLevelOnly: t.topLevelOnly
            } : {}),
            ...(t.completionReactionMode !== void 0 ? {
              slackCompletionReactionMode: D6I[t.completionReactionMode]
            } : {}),
            ...(t.completionReactionCustomEmoji !== void 0 ? {
              slackCompletionReactionCustomEmoji: t.completionReactionCustomEmoji
            } : {})
          })
        }
      });
    case "slackReactionAdded":
      return new UCe({
        trigger: {
          case: "slackReactionAdded",
          value: new jll({
            channel: t.channels[0] ?? "",
            channels: [...t.channels],
            emojiName: t.emojiName,
            blockUnauthenticatedSlackUsers: t.blockUnauthenticatedSlackUsers,
            onlyOwnerReactions: t.onlyOwnerReactions
          })
        }
      });
    case "slackChannelCreated":
      return new UCe({
        trigger: {
          case: "slackChannelCreated",
          value: new Ull({
            channelNameContains: t.channelNameContains
          })
        }
      });
    case "microsoftTeamsMessage":
      return new UCe({
        trigger: {
          case: "microsoftTeamsTrigger",
          value: new scl({
            tenantId: t.tenantId,
            teamId: t.teamIds[0] ?? "",
            teamIds: [...t.teamIds],
            channelIds: [...t.channelIds],
            messageContains: t.messageContains,
            messageContainsIsRegex: t.messageContainsIsRegex,
            blockUnauthenticatedTeamsUsers: t.blockUnauthenticatedTeamsUsers
          })
        }
      });
    case "microsoftTeamsChannelCreated":
      return new UCe({
        trigger: {
          case: "microsoftTeamsChannelCreated",
          value: new ocl({
            tenantId: t.tenantId,
            teamIds: [...t.teamIds],
            channelNameContains: t.channelNameContains
          })
        }
      });
    case "linear":
      return new UCe({
        trigger: {
          case: "linear",
          value: new $ll({
            event: W6I(t.event),
            projectIds: [...t.projectIds],
            teamIds: [...t.teamIds]
          })
        }
      });
    case "webhook":
      return new UCe({
        trigger: {
          case: "webhook",
          value: new qll()
        }
      });
    case "pagerduty":
      return new UCe({
        trigger: {
          case: "pagerduty",
          value: new zll({
            event: G6I(t.event),
            serviceIds: [...t.serviceIds]
          })
        }
      });
    case "sentry":
      return new UCe({
        trigger: {
          case: "sentry",
          value: new Zll({
            event: q6I(t.event),
            projectIds: [...t.projectIds]
          })
        }
      });
    case "unknown":
      throw new qBb('trigger arm "unknown"');
  }
}
function V6I(t) {
  switch (t.kind) {
    case "gitPr":
      return new b4e({
        action: {
          case: "gitPr",
          value: new acl()
        }
      });
    case "prComment":
      return new b4e({
        action: {
          case: "prComment",
          value: new lcl({
            allowInlineComments: t.allowInlineComments,
            resolveStaleThreads: t.resolveStaleThreads || t.minimizePreviousComments,
            allowApprove: t.allowApprove
          })
        }
      });
    case "slack":
      return new b4e({
        action: {
          case: "slack",
          value: new dcl({
            channel: t.channels[0] ?? "",
            channels: [...t.channels],
            generalized: t.generalized,
            respondInThread: t.respondInThread,
            postAsThread: t.postAsThread
          })
        }
      });
    case "microsoftTeams":
      return new b4e({
        action: {
          case: "microsoftTeams",
          value: new hcl({
            tenantId: t.tenantId,
            teamId: t.teamId,
            channelId: t.channelIds[0] ?? "",
            channelIds: [...t.channelIds],
            generalized: t.generalized,
            respondInThread: t.respondInThread,
            postAsThread: t.postAsThread
          })
        }
      });
    case "readSlack":
      return new b4e({
        action: {
          case: "readSlack",
          value: new ucl()
        }
      });
    case "readMicrosoftTeams":
      return new b4e({
        action: {
          case: "readMicrosoftTeams",
          value: new pcl()
        }
      });
    case "mcp":
      return new b4e({
        action: {
          case: "mcp",
          value: new bll({
            ...(t.server !== void 0 ? {
              server: new yll({
                name: t.server.name,
                ...(t.server.id !== void 0 ? {
                  id: BigInt(t.server.id)
                } : {})
              })
            } : {})
          })
        }
      });
    case "requestReviewers":
      return new b4e({
        action: {
          case: "requestReviewers",
          value: new ccl()
        }
      });
    case "unknown":
      return new b4e({});
  }
}