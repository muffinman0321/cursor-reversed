function qub(e) {
  switch (e.kind) {
    case "cron":
      return new Zhe({
        trigger: {
          case: "cron",
          value: new s1o({
            cron: e.expression
          })
        }
      });
    case "gitPullRequest":
      return LHe(e.userAllowlist, {
        case: "pullRequest",
        value: new a1o({
          ...(e.repos.length === 1 ? {
            repo: e.repos[0]
          } : {}),
          repos: [...e.repos],
          orgs: [...e.orgs],
          ignoreDraftPrs: e.ignoreDraftPrs,
          onlyOnce: e.onlyOnce,
          ...(e.activityFilter !== void 0 ? {
            prAction: ETp[e.activityFilter]
          } : {}),
          labelName: e.labelName,
          commenterAllowlist: [...e.commenterAllowlist],
          commentContains: e.commentContains,
          commentContainsIsRegex: e.commentContainsIsRegex
        })
      });
    case "gitPush":
      return LHe(e.userAllowlist, {
        case: "push",
        value: new c1o({
          repo: e.repos[0] ?? "",
          repos: [...e.repos],
          branch: e.branch
        })
      });
    case "gitCiCompleted":
      return LHe(e.userAllowlist, {
        case: "ciCompleted",
        value: new l1o({
          repos: [...e.repos],
          branch: e.branch,
          ...(e.condition !== void 0 ? {
            condition: ITp[e.condition]
          } : {}),
          ignoreBaseFailures: e.ignoreBaseFailures
        })
      });
    case "gitLabel":
      return LHe(e.userAllowlist, {
        case: "label",
        value: new g1o({
          repos: [...e.repos],
          labelName: e.labelName,
          onAdded: e.onAdded,
          onRemoved: e.onRemoved,
          pullRequests: e.pullRequests,
          issues: e.issues
        })
      });
    case "gitIssueComment":
      return LHe(e.userAllowlist, {
        case: "issueComment",
        value: new u1o({
          repos: [...e.repos],
          commenterAllowlist: [...e.commenterAllowlist],
          commentContains: e.commentContains,
          commentContainsIsRegex: e.commentContainsIsRegex
        })
      });
    case "gitPullRequestReviewComment":
      return LHe(e.userAllowlist, {
        case: "pullRequestReviewComment",
        value: new d1o({
          repos: [...e.repos],
          commenterAllowlist: [...e.commenterAllowlist],
          commentContains: e.commentContains,
          commentContainsIsRegex: e.commentContainsIsRegex
        })
      });
    case "gitPullRequestReview":
      return LHe(e.userAllowlist, {
        case: "pullRequestReview",
        value: new h1o({
          repos: [...e.repos],
          onApproved: e.onApproved,
          onChangesRequested: e.onChangesRequested,
          onCommented: e.onCommented
        })
      });
    case "gitReviewThread":
      return LHe(e.userAllowlist, {
        case: "reviewThread",
        value: new p1o({
          repos: [...e.repos],
          onResolved: e.onResolved,
          onUnresolved: e.onUnresolved
        })
      });
    case "gitWorkflowRun":
      return LHe(e.userAllowlist, {
        case: "workflowRun",
        value: new m1o({
          repos: [...e.repos],
          workflowNames: [...e.workflowNames],
          branch: e.branch,
          ...(e.conclusion !== void 0 ? {
            conclusion: xTp[e.conclusion]
          } : {})
        })
      });
    case "slackMessage":
      return new Zhe({
        trigger: {
          case: "slackTrigger",
          value: new f1o({
            channel: e.channels[0] ?? "",
            channels: [...e.channels],
            messageContains: e.messageContains,
            messageContainsIsRegex: e.messageContainsIsRegex,
            blockUnauthenticatedSlackUsers: e.blockUnauthenticatedSlackUsers,
            ...(e.topLevelOnly !== void 0 ? {
              topLevelOnly: e.topLevelOnly
            } : {}),
            ...(e.completionReactionMode !== void 0 ? {
              slackCompletionReactionMode: ATp[e.completionReactionMode]
            } : {}),
            ...(e.completionReactionCustomEmoji !== void 0 ? {
              slackCompletionReactionCustomEmoji: e.completionReactionCustomEmoji
            } : {})
          })
        }
      });
    case "slackReactionAdded":
      return new Zhe({
        trigger: {
          case: "slackReactionAdded",
          value: new _1o({
            channel: e.channels[0] ?? "",
            channels: [...e.channels],
            emojiName: e.emojiName,
            blockUnauthenticatedSlackUsers: e.blockUnauthenticatedSlackUsers,
            onlyOwnerReactions: e.onlyOwnerReactions
          })
        }
      });
    case "slackChannelCreated":
      return new Zhe({
        trigger: {
          case: "slackChannelCreated",
          value: new v1o({
            channelNameContains: e.channelNameContains
          })
        }
      });
    case "microsoftTeamsMessage":
      return new Zhe({
        trigger: {
          case: "microsoftTeamsTrigger",
          value: new F1o({
            tenantId: e.tenantId,
            teamId: e.teamIds[0] ?? "",
            teamIds: [...e.teamIds],
            channelIds: [...e.channelIds],
            messageContains: e.messageContains,
            messageContainsIsRegex: e.messageContainsIsRegex,
            blockUnauthenticatedTeamsUsers: e.blockUnauthenticatedTeamsUsers
          })
        }
      });
    case "microsoftTeamsChannelCreated":
      return new Zhe({
        trigger: {
          case: "microsoftTeamsChannelCreated",
          value: new B1o({
            tenantId: e.tenantId,
            teamIds: [...e.teamIds],
            channelNameContains: e.channelNameContains
          })
        }
      });
    case "linear":
      return new Zhe({
        trigger: {
          case: "linear",
          value: new b1o({
            event: Gub(e.event),
            projectIds: [...e.projectIds],
            teamIds: [...e.teamIds]
          })
        }
      });
    case "webhook":
      return new Zhe({
        trigger: {
          case: "webhook",
          value: new w1o()
        }
      });
    case "pagerduty":
      return new Zhe({
        trigger: {
          case: "pagerduty",
          value: new C1o({
            event: jub(e.event),
            serviceIds: [...e.serviceIds]
          })
        }
      });
    case "sentry":
      return new Zhe({
        trigger: {
          case: "sentry",
          value: new R1o({
            event: Vub(e.event),
            projectIds: [...e.projectIds]
          })
        }
      });
    case "unknown":
      throw new pjo('trigger arm "unknown"');
  }
}
function zub(e) {
  switch (e.kind) {
    case "gitPr":
      return new ZTe({
        action: {
          case: "gitPr",
          value: new U1o()
        }
      });
    case "prComment":
      return new ZTe({
        action: {
          case: "prComment",
          value: new $1o({
            allowInlineComments: e.allowInlineComments,
            resolveStaleThreads: e.resolveStaleThreads || e.minimizePreviousComments,
            allowApprove: e.allowApprove
          })
        }
      });
    case "slack":
      return new ZTe({
        action: {
          case: "slack",
          value: new G1o({
            channel: e.channels[0] ?? "",
            channels: [...e.channels],
            generalized: e.generalized,
            respondInThread: e.respondInThread,
            postAsThread: e.postAsThread
          })
        }
      });
    case "microsoftTeams":
      return new ZTe({
        action: {
          case: "microsoftTeams",
          value: new j1o({
            tenantId: e.tenantId,
            teamId: e.teamId,
            channelId: e.channelIds[0] ?? "",
            channelIds: [...e.channelIds],
            generalized: e.generalized,
            respondInThread: e.respondInThread,
            postAsThread: e.postAsThread
          })
        }
      });
    case "readSlack":
      return new ZTe({
        action: {
          case: "readSlack",
          value: new W1o()
        }
      });
    case "readMicrosoftTeams":
      return new ZTe({
        action: {
          case: "readMicrosoftTeams",
          value: new V1o()
        }
      });
    case "mcp":
      return new ZTe({
        action: {
          case: "mcp",
          value: new Z0o({
            ...(e.server !== void 0 ? {
              server: new Q0o({
                name: e.server.name,
                ...(e.server.id !== void 0 ? {
                  id: BigInt(e.server.id)
                } : {})
              })
            } : {})
          })
        }
      });
    case "requestReviewers":
      return new ZTe({
        action: {
          case: "requestReviewers",
          value: new H1o()
        }
      });
    case "unknown":
      return new ZTe({});
  }
}
function TTp(e) {
  return new ier({
    modelId: e.modelId,
    parameters: e.parameters.map(t => new i1o({
      id: t.id,
      value: t.value
    })),
    ...(e.maxMode !== void 0 ? {
      maxMode: e.maxMode
    } : {})
  });
}
function Kub(e) {
  return new n1o({
    prompt: e.text,
    ...(e.effortLevel !== void 0 ? {
      effortLevel: RTp[e.effortLevel]
    } : {}),
    ...(e.model !== void 0 ? {
      model: e.model
    } : {}),
    ...(e.modelSelection !== void 0 ? {
      modelSelection: TTp(e.modelSelection)
    } : {}),
    ...(e.isFilter !== void 0 ? {
      isFilter: e.isFilter
    } : {}),
    ...(e.runMode !== void 0 ? {
      runMode: MTp[e.runMode]
    } : {})
  });
}
function D$n(e) {
  const t = (e.disabledDefaultTools ?? []).map(n => DTp[n]);
  return new Ybe({
    triggers: e.triggers.map(qub),
    actions: e.actions.map(zub),
    prompts: e.prompts.map(Kub),
    ...(e.model !== void 0 ? {
      model: e.model
    } : {}),
    ...(e.modelSelection !== void 0 ? {
      modelSelection: TTp(e.modelSelection)
    } : {}),
    ...(e.gitContext !== void 0 ? {
      gitConfig: new r1o({
        repo: e.gitContext.repos[0] ?? "",
        repos: [...e.gitContext.repos],
        branch: e.gitContext.branch
      })
    } : {}),
    ...(e.agentOptions !== void 0 ? {
      agentOptions: new t1o({
        ...(e.agentOptions.skipInstall !== void 0 ? {
          skipInstall: e.agentOptions.skipInstall
        } : {}),
        ...(e.agentOptions.privateWorkerLabels !== void 0 ? {
          privateWorker: new e1o({
            labels: e.agentOptions.privateWorkerLabels.map(n => new J0o({
              key: n.key,
              value: n.value
            }))
          })
        } : {}),
        ...(e.agentOptions.environmentPublicId !== void 0 ? {
          environmentPublicId: e.agentOptions.environmentPublicId
        } : {})
      })
    } : {}),
    ...(e.memoryEnabled !== void 0 ? {
      memoryEnabled: e.memoryEnabled
    } : {}),
    ...(t.length > 0 ? {
      disabledDefaultTools: t
    } : {}),
    ...(e.managedConfig !== void 0 ? {
      managedConfig: rd.fromJson(e.managedConfig)
    } : {})
  });
}
var pjo,
  ETp,
  ITp,
  xTp,
  ATp,
  RTp,
  MTp,
  DTp,
  PTp,
  LTp,
  NTp,
  mjo = W({
    "workflow-draft-to-wire.js"() {
      "use strict";

      I(), yi(), Lst(), pjo = class extends Error {
        constructor(e) {
          super(`cannot serialize ${e} to the wire: this arm carries a config this client cannot represent (saving would rewrite its semantics)`), this.name = "AutomationsDraftToWireError";
        }
      }, ETp = {
        opened: jG.OPENED,
        pushed: jG.PUSHED,
        merged: jG.MERGED,
        commented: jG.COMMENTED,
        draftOpened: jG.DRAFT_OPENED,
        labeled: jG.LABELED,
        unlabeled: jG.UNLABELED
      }, ITp = {
        failure: j7e.GIT_CI_COMPLETION_CONDITION_FAILURE,
        success: j7e.GIT_CI_COMPLETION_CONDITION_SUCCESS,
        any: j7e.GIT_CI_COMPLETION_CONDITION_ANY
      }, xTp = {
        any: XTe.ANY,
        success: XTe.SUCCESS,
        failure: XTe.FAILURE,
        cancelled: XTe.CANCELLED
      }, ATp = {
        on: vNe.ON,
        off: vNe.OFF,
        custom: vNe.CUSTOM
      }, RTp = {
        standard: o1t.STANDARD,
        hard: o1t.HARD
      }, MTp = {
        sameChat: a1t.SAME_CHAT,
        newAgent: a1t.NEW_AGENT
      }, DTp = {
        openGitPr: R5n.OPEN_GIT_PR
      }, PTp = {
        private: nz.USER,
        team: nz.TEAM,
        team_visible: nz.TEAM_VISIBLE,
        team_editable: nz.TEAM_EDITABLE,
        team_editable_user: nz.TEAM_EDITABLE_USER
      }, LTp = {
        portalWeb: G7e.PORTAL_WEB,
        glassUi: G7e.GLASS_UI,
        skillMcp: G7e.SKILL_MCP,
        configAsCode: G7e.CONFIG_AS_CODE
      }, NTp = {
        executionRuns: l1t.EXECUTION_RUNS,
        filterEvaluations: l1t.FILTER_EVALUATIONS
      };
    }
  });
function Yub(e) {
  switch (e) {
    case "team":
    case "team_editable":
    case "team_editable_user":
    case "team_visible":
      return !0;
    case "private":
      return !1;
    default:
      return e;
  }
}
function gjo(e) {
  return djo(e);
}
function OTp(e) {
  const t = M$n(e);
  if (t === void 0) throw new Error("Automation is missing");
  return t;
}
function FTp(e) {
  return D$n(e);
}
function Xub(e, t) {
  const n = e ?? "private";
  return t === void 0 && Yub(n) ? "private" : n;
}
function BTp(e) {
  const {
    name: t
  } = e;
  return t !== void 0 && t !== "" ? t : "Untitled Agent";
}
async function UTp({
  workflowDraft: e,
  options: t,
  teamId: n,
  createMutation: i,
  toast: r
}) {
  const s = Xub(e.scope, n),
    o = gjo(s),
    a = FTp(e),
    c = await i.mutateAsync({
      name: BTp(e),
      description: e.description,
      templateId: e.templateId,
      workflow: a,
      scope: o,
      enabled: t?.enabled,
      ...(n !== void 0 ? {
        teamId: n
      } : {}),
      ...(t?.creationSource !== void 0 ? {
        creationSource: hjo(t.creationSource)
      } : {})
    }),
    l = OTp(c);
  return t?.suppressSuccessToast !== !0 && r.success("Agent created successfully"), l;
}
async function Zub({
  agentId: e,
  workflowDraft: t,
  teamId: n,
  updateMutation: i,
  toast: r
}) {
  const s = gjo(t.scope ?? "private"),
    o = FTp(t);
  await i.mutateAsync({
    automationId: e,
    name: t.name,
    description: t.description,
    workflow: o,
    scope: s
  }), r.success("Agent saved successfully");
}
async function Qub({
  agentId: e,
  deleteMutation: t,
  toast: n
}) {
  await t.mutateAsync(e), n.success("Agent deleted successfully");
}
async function Jub({
  agentId: e,
  enabled: t,
  updateMutation: n
}) {
  await n.mutateAsync({
    automationId: e,
    enabled: t
  });
}
async function edb({
  agentId: e,
  metadata: t,
  updateMetadataMutation: n,
  toast: i,
  options: r
}) {
  const {
      name: s,
      description: o,
      scope: a
    } = t,
    c = a === void 0 ? void 0 : gjo(a);
  await n.mutateAsync({
    automationId: e,
    ...(s !== void 0 ? {
      name: s
    } : {}),
    ...(o !== void 0 ? {
      description: o
    } : {}),
    ...(c !== void 0 ? {
      scope: c
    } : {})
  }), r?.silent !== !0 && i.success("Agent saved successfully");
}
async function tdb({
  agentId: e,
  managedBy: t,
  deployKey: n,
  updateManagedByMutation: i,
  toast: r
}) {
  await i.mutateAsync({
    automationId: e,
    managedBy: $ub(t),
    ...(n !== void 0 ? {
      deployKey: n
    } : {})
  }), r.success(t === "deploy" ? "Automation is now managed in code" : "Automation is now managed in the dashboard");
}
var $Tp = W({
  "agent-operations.js"() {
    "use strict";

    I(), Tmr(), mjo();
  }
});
import { c as ndb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as idb, useEffectEvent as rdb, useRef as sdb } from "./react-runtime/react/esm-index-production.js";
function fjo(e, t) {
  const n = ndb(5),
    i = t === void 0 ? !0 : t,
    r = sdb(!1),
    s = rdb(e);
  let o;
  n[0] !== i || n[1] !== s ? (o = () => {
    r.current || !i || (r.current = !0, s());
  }, n[0] = i, n[1] = s, n[2] = o) : o = n[2];
  let a;
  n[3] !== i ? (a = [i], n[3] = i, n[4] = a) : a = n[4], idb(o, a);
}
var vjo = W({
  "use-track-once.react.js"() {
    "use strict";

    I();
  }
});
import { c as odb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Emr, useEffectEvent as HTp, useRef as adb } from "./react-runtime/react/esm-index-production.js";
function _jo(e, t = bjo) {
  if (!P$n) return Promise.resolve(!0);
  if (tQt !== null) return tQt;
  const n = NHe,
    r = (H2e !== null ? H2e() : e.openDialog({
      title: GTp,
      message: t,
      cancelButton: {
        id: "cancel-discard-changes",
        label: "Cancel"
      },
      primaryButton: {
        id: yjo,
        label: "Discard"
      }
    }).then(o => o === yjo)).then(o => (o && (n?.(), P$n = !1), o));
  tQt = r;
  const s = () => {
    tQt === r && (tQt = null);
  };
  return r.then(s, s), r;
}
function WTp(e, t, n) {
  const i = odb(21),
    r = adb(e);
  let s;
  i[0] !== t ? (s = () => t?.() ?? Promise.resolve(!0), i[0] = t, i[1] = s) : s = i[1];
  const o = HTp(s);
  let a;
  i[2] !== n ? (a = () => {
    r.current = !1, n?.();
  }, i[2] = n, i[3] = a) : a = i[3];
  const c = HTp(a);
  let l, u;
  i[4] !== e ? (l = () => {
    r.current = e, P$n = e;
  }, u = [e], i[4] = e, i[5] = l, i[6] = u) : (l = i[5], u = i[6]), Emr(l, u);
  let h;
  i[7] !== t || i[8] !== o || i[9] !== e || i[10] !== c ? (h = () => {
    if (e) return NHe = c, t !== void 0 && (H2e = o), () => {
      H2e === o && (H2e = null), NHe === c && (NHe = null);
    };
    H2e === o && (H2e = null), NHe === c && (NHe = null);
  }, i[7] = t, i[8] = o, i[9] = e, i[10] = c, i[11] = h) : h = i[11];
  let p;
  i[12] !== t || i[13] !== e ? (p = [t, e], i[12] = t, i[13] = e, i[14] = p) : p = i[14], Emr(h, p);
  let g;
  i[15] !== o || i[16] !== c ? (g = () => () => {
    P$n = !1, H2e === o && (H2e = null), NHe === c && (NHe = null);
  }, i[15] = o, i[16] = c, i[17] = g) : g = i[17];
  let f;
  i[18] === Symbol.for("react.memo_cache_sentinel") ? (f = [], i[18] = f) : f = i[18], Emr(g, f);
  let v, b;
  i[19] === Symbol.for("react.memo_cache_sentinel") ? (v = () => {
    const y = w => {
      r.current && (w.preventDefault(), w.returnValue = bjo);
    };
    return rn.addEventListener("beforeunload", y), () => {
      rn.removeEventListener("beforeunload", y);
    };
  }, b = [], i[19] = v, i[20] = b) : (v = i[19], b = i[20]), Emr(v, b);
}
var GTp,
  bjo,
  yjo,
  P$n,
  H2e,
  NHe,
  tQt,
  Sjo = W({
    "use-glass-automations-unsaved-changes.react.js"() {
      "use strict";

      I(), mi(), ro(), GTp = "Unsaved changes", bjo = "Your edits will be lost if you leave without saving.", yjo = "discard-changes", P$n = !1, H2e = null, NHe = null, tQt = null;
    }
  });
import { c as jTp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as VTp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Imr(e) {
  const t = jTp(9),
    {
      className: n,
      onClick: i,
      children: r,
      navigate: s,
      prettyDialogService: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = "glass-jyslct glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-jbqb8w glass-ln7xf2 glass-16tdsg8 glass-1ypdohk glass-tgyt42 glass-1hl2dhg glass-2lah0s glass-19aaqeu glass-po99wt glass-7gh5u8", t[0] = a) : a = t[0];
  const c = `${a} ${n ?? ""}`;
  let l;
  t[1] !== s || t[2] !== i || t[3] !== o ? (l = h => {
    i !== void 0 && (i(h), h.defaultPrevented) || (async () => (await _jo(o)) && s("list"))();
  }, t[1] = s, t[2] = i, t[3] = o, t[4] = l) : l = t[4];
  let u;
  return t[5] !== r || t[6] !== c || t[7] !== l ? (u = VTp("button", {
    className: c,
    type: "button",
    onClick: l,
    children: r
  }), t[5] = r, t[6] = c, t[7] = l, t[8] = u) : u = t[8], u;
}
function cdb(e) {
  const t = jTp(3),
    n = qi(m0);
  let i;
  return t[0] !== e || t[1] !== n ? (i = r => VTp(Imr, {
    ...r,
    navigate: e,
    prettyDialogService: n
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
var xmr = W({
  "cursor-automations-breadcrumb-navigation-link.react.js"() {
    "use strict";

    I(), WR(), Ec(), Sjo();
  }
});
function qTp(e, t) {
  return {
    installationId: e.installationId.toString(),
    repoNodeId: e.repoNodeId,
    owner: e.owner,
    name: e.name,
    htmlUrl: e.htmlUrl,
    archived: e.archived,
    ...(t !== void 0 ? {
      provider: t
    } : {})
  };
}
function ldb(e) {
  return zTp[e] ?? "unrecognized";
}
function kjo(e) {
  return {
    id: e.id,
    name: e.name,
    conversationType: ldb(e.type),
    isPrivate: e.isPrivate,
    ...(e.isBotInChannel !== void 0 ? {
      isBotInChannel: e.isBotInChannel
    } : {})
  };
}
function udb(e) {
  return KTp[e] ?? "unrecognized";
}
function ddb(e) {
  return {
    ...(e.repoUrl !== "" ? {
      repoUrl: e.repoUrl
    } : {}),
    ...(e.scmRepoNodeId !== "" ? {
      scmRepoNodeId: e.scmRepoNodeId
    } : {}),
    ...(e.gitEnterpriseUuid !== void 0 && e.gitEnterpriseUuid !== "" ? {
      gitEnterpriseUuid: e.gitEnterpriseUuid
    } : {})
  };
}
function hdb(e) {
  return e === void 0 || e.trim() === "" || e.trim() === "{}";
}
function L$n(e) {
  const t = (e.repoConfig?.repos ?? []).map(ddb),
    n = e.repoConfig?.environmentJsonLocation,
    i = Number(e.createdAtMs);
  return {
    id: e.id.toString(),
    publicId: e.publicId,
    name: e.name,
    scope: udb(e.scope),
    ...(e.owningTeam !== void 0 ? {
      owningTeamId: e.owningTeam
    } : {}),
    ...(e.owningUser !== void 0 ? {
      owningUserId: e.owningUser
    } : {}),
    repos: t,
    ...(e.repoConfig !== void 0 ? {
      repoConfig: {
        repos: t,
        ...(n !== void 0 ? {
          environmentJsonLocation: {
            repoUrl: n.repoUrl,
            path: n.path
          }
        } : {})
      }
    } : {}),
    environmentJsonIsBlank: hdb(e.environmentJson),
    ...(e.latestEnvironmentVersionPublicId !== void 0 ? {
      latestVersionPublicId: e.latestEnvironmentVersionPublicId
    } : {}),
    ...(Number.isFinite(i) && i > 0 ? {
      createdAtMs: i
    } : {})
  };
}
var zTp,
  KTp,
  N$n = W({
    "picker-options-from-wire.js"() {
      "use strict";

      I(), Lst(), zTp = {
        [Mtt.UNSPECIFIED]: "unrecognized",
        [Mtt.CHANNEL]: "channel",
        [Mtt.DM]: "dm",
        [Mtt.GROUP_DM]: "groupDm"
      }, KTp = {
        [PLe.UNSPECIFIED]: "unspecified",
        [PLe.PERSONAL]: "personal",
        [PLe.TEAM]: "team",
        [PLe.REPOSITORY]: "repository"
      };
    }
  }),
  tu,
  bIt,
  my = W({
    "automations-query-keys.js"() {
      "use strict";

      I(), tu = {
        all: ["automations"],
        lists: () => [...tu.all, "list"],
        list: e => [...tu.lists(), e ?? "legacy"],
        detail: e => [...tu.all, "detail", e],
        memories: e => [...tu.all, "memories", e],
        memory: e => [...tu.all, "memory", e.workflowUuid, e.file],
        allRuns: () => [...tu.all, "allRuns"],
        allRunsScope: e => [...tu.allRuns(), e?.automationId ?? "team", e?.automationId !== void 0 ? "automation" : e?.teamId ?? "legacy", e?.runKind ?? "default", e?.ownerOnly === !0 ? "mine" : "all"],
        runSummary: e => [...tu.all, "runSummary", e?.automationId ?? "team", e?.automationId !== void 0 ? "automation" : e?.teamId ?? "legacy", e?.ownerOnly === !0 ? "mine" : "all"],
        githubInstallations: (e, t, n) => [...tu.all, "githubInstallations", e, t ?? "personal", n],
        githubUsers: (e, t, n) => [...tu.all, "githubUsers", e, t ?? "personal", n],
        teamMembers: (e, t) => [...tu.all, "teamMembers", e, t ?? "personal"],
        slackConversations: (e, t, n, i) => [...tu.all, "slackConversations", e, t ?? "personal", n ?? "", i],
        editingSlackConversations: (e, t, n) => [...tu.all, "editingSlackConversations", e, t ?? "personal", n],
        slackConversationsByIds: (e, t, n) => [...tu.all, "slackConversationsByIds", e, t ?? "personal", n],
        microsoftTeamsChannels: (e, t) => [...tu.all, "microsoftTeamsChannels", e, t ?? "personal"],
        linearTeams: (e, t) => [...tu.all, "linearTeams", e, t ?? "personal"],
        pagerDutyServices: (e, t) => [...tu.all, "pagerDutyServices", e, t ?? "personal"],
        sentryProjects: (e, t) => [...tu.all, "sentryProjects", e, t ?? "personal"],
        integrationAuth: (e, t) => [...tu.all, "integrationAuth", e, t ?? "personal"],
        logicalEnvironmentsRoot: () => [...tu.all, "logicalEnvironments"],
        logicalEnvironments: (e, t) => [...tu.logicalEnvironmentsRoot(), e, t ?? "personal"],
        teamCommands: (e, t) => [...tu.all, "teamCommands", e, t ?? "personal"],
        globalCommands: (e, t, n) => [...tu.all, "globalCommands", e, t ?? "personal", n],
        availableMcpServers: (e, t) => [...tu.all, "availableMcpServers", e, t ?? "personal"],
        marketplacePlugins: (e, t) => [...tu.all, "marketplacePlugins", e, t ?? "personal"],
        httpMcpStatusesRoot: () => [...tu.all, "httpMcpStatuses"],
        httpMcpStatuses: (e, t, n, i, r) => [...tu.httpMcpStatusesRoot(), e, t ?? "personal", n, i ?? "none", r],
        teamBackgroundAgentSettings: (e, t) => [...tu.all, "teamBackgroundAgentSettings", e, t ?? "personal"],
        managedAutomationTeamSettings: (e, t) => [...tu.all, "managedAutomationTeamSettings", e, t ?? "personal"],
        repositoryBranches: e => [...tu.all, "repositoryBranches", e.authId, e.teamId ?? "personal", e.repoUrl, e.search, e.onlyUserBranches],
        verifyRepositoryBranch: (e, t, n, i) => [...tu.all, "verifyRepositoryBranch", e, t ?? "personal", n, i],
        changeMonitorTeamSettings: (e, t) => [...tu.all, "changeMonitorTeamSettings", e, t ?? "personal"],
        originRepositoryBranches: e => [...tu.all, "originRepositoryBranches", e.authId, e.teamId ?? "personal", e.owner, e.name, e.search],
        repositoryDefaultBranch: e => [...tu.all, "repositoryDefaultBranch", e.authId, e.teamId ?? "personal", e.repoUrl],
        originRepositoryDefaultBranch: e => [...tu.all, "originRepositoryDefaultBranch", e.authId, e.teamId ?? "personal", e.owner, e.name]
      }, bIt = {
        all: ["workflowTemplates"],
        lists: () => [...bIt.all, "list"],
        list: e => [...bIt.lists(), e],
        detail: e => [...bIt.all, "detail", e]
      };
    }
  });
import { c as YTp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as wjo } from "./workbench.anysphere-ui-automations.js";
import { normalizeSlackConversationIds as pdb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as XTp, useEffect as mdb, useMemo as ZTp, useRef as gdb, useState as fdb } from "./react-runtime/react/esm-index-production.js";
function vdb(e, t) {
  const n = e.current;
  n !== null && (n.abort(), e.current = null, t());
}
function _db(e, t, n) {
  return e.current !== t ? !1 : (e.current = null, n(), !0);
}
function bdb(e, t, n) {
  const i = t?.trim().toLowerCase();
  return e.filter(r => n && r.type !== Mtt.CHANNEL ? !1 : i === void 0 || i === "" || r.name.toLowerCase().includes(i) || r.id.toLowerCase().includes(i));
}
function Cjo(e, t = {}) {
  const n = wjo(),
    i = Ou(e, ju),
    r = qi(Xs),
    s = n.team.teamId,
    o = n.user.authId,
    a = t.search?.trim(),
    c = t.includePrivate === !0,
    l = t.channelsOnly === !0,
    u = dE(),
    h = ZTp(() => tu.slackConversations(o, s, a, c), [o, c, a, s]),
    [p, g] = fdb(void 0),
    f = gdb(null),
    v = p === h,
    b = XTp(async (x, A) => {
      const D = await (await i.dashboardClient()).listSlackConversations(new _uo({
        ...(a !== void 0 && a !== "" ? {
          search: a
        } : {}),
        ...(c ? {
          includePrivate: c
        } : {}),
        ...(x ? {
          skipCache: x
        } : {}),
        ...(x ? {} : {
          allowPartial: !0
        })
      }), {
        signal: A
      });
      return {
        conversations: D.conversations,
        hasSlackAuth: D.hasSlackAuth,
        isPartial: D.isPartial
      };
    }, [i, c, a]),
    y = yb({
      queryKey: h,
      queryFn: ({
        signal: x
      }) => b(!1, x),
      enabled: t.enabled !== !1 && r.isAuthenticated() && o !== "" && n.integrationAuth.hasSlackAuth,
      staleTime: 300 * 1e3,
      refetchOnWindowFocus: !1,
      refetchInterval: x => x.state.data?.isPartial === !0 ? eEp : !1,
      retry: XE(2)
    });
  mdb(() => {
    const x = h;
    return () => {
      vdb(f, () => {
        g(A => A === x ? void 0 : A);
      });
    };
  }, [h]);
  const w = XTp(async () => {
      f.current?.abort();
      const x = new AbortController();
      f.current = x, g(h);
      try {
        const A = await b(!0, x.signal);
        if (x.signal.aborted) return;
        u.setQueryData(h, A);
      } catch (A) {
        if ($2(A) || x.signal.aborted) return;
        throw A;
      } finally {
        _db(f, x, () => {
          g(A => A === h ? void 0 : A);
        });
      }
    }, [b, u, h]),
    E = ZTp(() => {
      if (y.data !== void 0) return {
        ...y.data,
        conversations: bdb(y.data.conversations, a, l)
      };
    }, [l, y.data, a]);
  return {
    ...y,
    data: E,
    isFetching: y.isFetching || v,
    isRefetching: y.isRefetching || v,
    refetchSkipCache: w
  };
}
function ydb(e, t) {
  const n = YTp(23),
    i = wjo(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId;
  let c;
  n[0] !== t ? (c = pdb(t), n[0] = t, n[1] = c) : c = n[1];
  const l = c;
  let u;
  n[2] !== a || n[3] !== l || n[4] !== o ? (u = tu.slackConversationsByIds(a, o, l), n[2] = a, n[3] = l, n[4] = o, n[5] = u) : u = n[5];
  let h;
  n[6] !== r || n[7] !== l ? (h = async E => {
    const {
      signal: x
    } = E;
    return await (await r.dashboardClient()).getSlackConversationsByIds(new uqi({
      conversationIds: [...l]
    }), {
      signal: x
    });
  }, n[6] = r, n[7] = l, n[8] = h) : h = n[8];
  let p;
  n[9] !== s || n[10] !== a || n[11] !== l.length ? (p = l.length > 0 && s.isAuthenticated() && a !== "", n[9] = s, n[10] = a, n[11] = l.length, n[12] = p) : p = n[12];
  let g;
  n[13] === Symbol.for("react.memo_cache_sentinel") ? (g = XE(2), n[13] = g) : g = n[13];
  let f;
  n[14] !== u || n[15] !== h || n[16] !== p ? (f = {
    queryKey: u,
    queryFn: h,
    enabled: p,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: g
  }, n[14] = u, n[15] = h, n[16] = p, n[17] = f) : f = n[17];
  const v = yb(f),
    b = v.data?.conversations ?? JTp,
    y = v.error ?? null;
  let w;
  return n[18] !== v.isFetching || n[19] !== v.isLoading || n[20] !== b || n[21] !== y ? (w = {
    conversations: b,
    isLoading: v.isLoading,
    isFetching: v.isFetching,
    error: y
  }, n[18] = v.isFetching, n[19] = v.isLoading, n[20] = b, n[21] = y, n[22] = w) : w = n[22], w;
}
function QTp(e, t) {
  const n = YTp(9);
  let i;
  n[0] !== t ? (i = t === void 0 ? {} : t, n[0] = t, n[1] = i) : i = n[1];
  const r = i,
    s = wjo(),
    o = Cjo(e, r),
    a = o.data?.conversations;
  let c;
  n[2] !== a ? (c = a ?? [], n[2] = a, n[3] = c) : c = n[3];
  let l;
  n[4] !== c ? (l = c.map(kjo), n[4] = c, n[5] = l) : l = n[5];
  const u = l,
    h = o.data?.hasSlackAuth ?? s.integrationAuth.hasSlackAuth;
  let p;
  return n[6] !== u || n[7] !== h ? (p = {
    conversations: u,
    hasSlackAuth: h
  }, n[6] = u, n[7] = h, n[8] = p) : p = n[8], p;
}
var JTp,
  eEp,
  Tjo = W({
    "use-slack-conversations-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), N$n(), Ec(), my(), JTp = [], eEp = 1500;
    }
  });
import { c as Sdb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { slackConversationsToNameMap as kdb } from "./workbench.anysphere-ui-automations.js";
function tEp(e) {
  const t = Sdb(4),
    {
      data: n
    } = Cjo(e);
  n?.conversations;
  let i;
  t[0] !== n?.conversations ? (i = n?.conversations ?? [], t[0] = n?.conversations, t[1] = i) : i = t[1];
  let r;
  return t[2] !== i ? (r = kdb(i), t[2] = i, t[3] = r) : r = t[3], r;
}
var nEp = W({
  "use-glass-slack-channel-names.react.js"() {
    "use strict";

    I(), Tjo();
  }
});
import { c as wdb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AutomationRunSummaryDialog as Cdb } from "./workbench.anysphere-ui-automations.js";
import { jsx as iEp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rEp(e) {
  const t = wdb(15),
    {
      runVm: n,
      automationId: i,
      slackChannelNames: r,
      navigate: s,
      openExternalHref: o,
      onClose: a,
      retry: c
    } = e;
  let l;
  t[0] !== o ? (l = Tdb(o), t[0] = o, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] !== i || t[3] !== s ? (h = () => {
    i !== "" && s({
      kind: "edit",
      automationId: i
    });
  }, t[2] = i, t[3] = s, t[4] = h) : h = t[4];
  const p = h;
  let g;
  t[5] !== i || t[6] !== p ? (g = i === "" ? null : {
    label: "View Automation",
    onClick: p
  }, t[5] = i, t[6] = p, t[7] = g) : g = t[7];
  const f = g;
  let v;
  return t[8] !== u || t[9] !== a || t[10] !== c || t[11] !== n || t[12] !== r || t[13] !== f ? (v = iEp(Cdb, {
    LinkComponent: u,
    onClose: a,
    retry: c,
    runVm: n,
    slackChannelNames: r,
    viewLink: f
  }), t[8] = u, t[9] = a, t[10] = c, t[11] = n, t[12] = r, t[13] = f, t[14] = v) : v = t[14], v;
}
function Tdb(e) {
  return function ({
    href: n,
    className: i,
    children: r
  }) {
    return iEp("a", {
      className: i,
      href: n,
      onClick: s => {
        s.preventDefault(), e(n);
      },
      children: r
    });
  };
}
var sEp = W({
  "failed-run-summary-dialog.react.js"() {
    "use strict";

    I();
  }
});
import { createContext as Edb, useContext as Idb } from "./react-runtime/react/esm-index-production.js";
function W2e() {
  const e = Idb(Ejo);
  if (e === null) throw new Error("useAutomationsHost must be used within AutomationsHostProvider");
  return e;
}
var Ejo,
  oEp,
  Ost = W({
    "automations-host.react.js"() {
      "use strict";

      I(), Ejo = Edb(null), oEp = Ejo.Provider;
    }
  });
import { c as aEp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isFailedRunWithoutComposerForVm as xdb } from "./workbench.anysphere-ui-automations.js";
function cEp(e) {
  const t = e?.trim();
  if (!(t === void 0 || t === "")) return t.startsWith("bc-") ? t : `bc-${t}`;
}
function Adb(e) {
  return cEp(e.backgroundComposerId);
}
function Rdb(e) {
  const t = aEp(3),
    {
      onOpenedRun: n
    } = e,
    {
      openCloudAgent: i
    } = W2e();
  let r;
  return t[0] !== n || t[1] !== i ? (r = async (s, o) => {
    const a = cEp(s);
    return a === void 0 || !(await i(a)) ? !1 : (n?.({
      ...o,
      agentId: a
    }), !0);
  }, t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function Mdb(e) {
  const t = aEp(4),
    {
      onFailedRun: n,
      onOpenedRun: i
    } = e,
    {
      openCloudAgent: r
    } = W2e();
  let s;
  return t[0] !== n || t[1] !== i || t[2] !== r ? (s = async (o, a) => {
    if (xdb(o)) {
      n(o);
      return;
    }
    const c = Adb(o);
    if (c === void 0) {
      n(o);
      return;
    }
    if (await r(c)) {
      i?.({
        ...a,
        agentId: c
      });
      return;
    }
    n(o);
  }, t[0] = n, t[1] = i, t[2] = r, t[3] = s) : s = t[3], s;
}
var Ddb = W({
  "use-open-automation-run.react.js"() {
    "use strict";

    I(), Ost();
  }
});
import { filterRunsForVisibleWorkflows as Pdb, useRunHistoryColumns as Ldb, useRunSummary as Ndb } from "./workbench.anysphere-ui-automations.js";
import { filterRuns as Odb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsGate as Fdb, useAutomationsRuntime as Bdb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as Fst, useMemo as Bst, useRef as Udb, useState as Ust } from "./react-runtime/react/esm-index-production.js";