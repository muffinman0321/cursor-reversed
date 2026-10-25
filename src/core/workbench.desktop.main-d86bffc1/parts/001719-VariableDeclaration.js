var Aer,
  MTo,
  DTo,
  PTo,
  LTo,
  NTo,
  j0h,
  V0h,
  q0h,
  z0h,
  K0h,
  Y0h,
  X0h,
  Z0h,
  Q0h,
  Rer,
  OTo,
  J0h,
  e1h,
  t1h,
  n1h,
  i1h,
  r1h,
  s1h,
  o1h,
  a1h,
  c1h,
  FTo,
  BTo,
  l1h,
  u1h,
  d1h,
  h1h,
  UTo = W({
    "index.ts"() {
      I(), Fx(), $I(), Aer = "cursor-backend-control", MTo = "list_automations", DTo = "get_automation", PTo = "create_automation", LTo = "update_automation", NTo = "build_automation_prefill_url", j0h = "https://cursor.com/automations/new", V0h = `The cursor-backend-control MCP calls Cursor backend APIs through the current user's authenticated Cursor session.

Cursor Automations product tools:
- list_automations lists minimal, non-author-text Cursor Automation rows visible to the current user. Its query matches only fields returned by the tool, such as IDs and trigger/action types.
- get_automation fetches one Cursor Automation by ID with stored author text redacted and workflow values returned only as a redacted shape. Use it only after the user selected or provided the exact automation ID.
- create_automation creates a Cursor Automation from a reviewed CreateAutomationRequest-shaped payload.
- update_automation updates a Cursor Automation from a reviewed UpdateAutomationRequest-shaped payload.
- build_automation_prefill_url builds a cursor.com Automations prefill URL from a reviewed Cursor Automation workflow JSON. Returns the URL string for the caller to open via open_resource or surface to the user.

Rules:
- These tools are only for Cursor's Automations product. Do not use them for GitHub Actions, CI pipelines, scripts, cron jobs, workflow engines, browser automation, or other generic automation tasks unless the user explicitly asks for Cursor Automations or confirms Cursor Automations is the intended surface.
- Only call create_automation or update_automation after the user has reviewed the automation draft or requested the exact change.
- Do not invent an automation ID. If the user did not provide an ID, resolve it with list_automations, ask the user to choose from the returned IDs, and only then call get_automation when needed.
- These tools are unavailable in UNSPECIFIED and NO_STORAGE privacy modes because automations require reconciled storage eligibility.
- list_automations and get_automation require a fresh read confirmation before reading automation metadata; responses are redacted.
- create_automation and update_automation show a compact payload check generated from the serialized request in a final confirmation modal before saving.
- build_automation_prefill_url is read-only and side-effect free; it does not call the backend, but still requires storage-eligible privacy mode because prefill serializes the draft outside the no-storage boundary.`, q0h = "Automations are not available until privacy mode is reconciled to a storage-eligible setting.", z0h = "[stored automation name redacted]", K0h = "[stored automation description redacted]", Y0h = /__securitybot_metadata__|customInstruction/i, X0h = "[stored automation field redacted]", Z0h = "[stored automation workflow details redacted]", Q0h = ["model", "isFilter", "is_filter", "runMode", "run_mode"], Rer = {
        type: "object",
        description: "Cursor Automation Workflow proto JSON. Include reviewed triggers, actions, prompts, model, git, memory, and workflow options.",
        additionalProperties: !0
      }, OTo = {
        oneOf: [{
          type: "string"
        }, {
          type: "integer"
        }]
      }, J0h = {
        type: "object",
        additionalProperties: !1,
        properties: {
          query: {
            type: "string",
            description: "Optional search text matched only against returned Cursor Automations list fields, such as automation ID, trigger/action types, scope, enabled state, URL, and timestamps."
          },
          teamId: {
            type: "integer",
            description: "Optional numeric team id used to scope team-visible automations."
          },
          includeDisabled: {
            type: "boolean",
            description: "When true, disabled automations are included. Omitted or false returns only enabled automations."
          }
        }
      }, e1h = {
        type: "object",
        additionalProperties: !1,
        required: ["automationId"],
        properties: {
          automationId: {
            type: "string",
            minLength: 1,
            description: "Automation ID (UUID) of the Cursor Automation to fetch."
          }
        }
      }, t1h = {
        type: "object",
        additionalProperties: !1,
        required: ["name", "workflow"],
        properties: {
          name: {
            type: "string",
            minLength: 1,
            description: "Display name for the Cursor Automation."
          },
          description: {
            type: "string",
            description: "Optional short description shown in the Cursor Automations UI."
          },
          workflow: Rer,
          scope: {
            ...OTo,
            description: "Optional AutomationScope proto JSON value. When omitted, team members get their team's default automation visibility (team-visible unless an admin configured otherwise) and solo users get user scope. Pass an explicit scope when the user asked for a specific visibility."
          },
          templateId: {
            type: "string",
            description: "Optional template id when creating from a template-like draft."
          },
          teamId: {
            type: "integer",
            description: "Optional numeric team id for team-scoped creation."
          }
        }
      }, n1h = {
        type: "object",
        additionalProperties: !1,
        required: ["workflow"],
        properties: {
          workflow: {
            ...Rer,
            description: "Reviewed Cursor Automation Workflow proto JSON. Include triggers, actions, prompts, model, gitConfig, agentOptions, memoryEnabled, etc. The exact same shape passed to create_automation.workflow."
          },
          name: {
            type: "string",
            description: "Optional display name carried into the prefilled Automations form."
          },
          description: {
            type: "string",
            description: "Optional short description carried into the prefilled Automations form."
          },
          templateId: {
            type: "string",
            description: "Optional template id; passed through to the Automations form when prefilling from a template-like draft."
          }
        }
      }, i1h = {
        type: "object",
        additionalProperties: !1,
        required: ["automationId"],
        properties: {
          automationId: {
            type: "string",
            minLength: 1,
            description: "Automation ID (UUID) of the Cursor Automation to update."
          },
          name: {
            type: "string",
            minLength: 1,
            description: "Optional new display name for the Cursor Automation."
          },
          description: {
            type: "string",
            description: "Optional new description shown in the Cursor Automations UI."
          },
          workflow: {
            ...Rer,
            description: "Optional complete replacement workflow in UpdateAutomationRequest proto JSON form. This replaces the entire stored workflow; set replaceWorkflow to true only after the user reviewed the complete replacement."
          },
          replaceWorkflow: {
            type: "boolean",
            description: "Must be true when workflow is provided, acknowledging that workflow replaces the entire stored workflow instead of patching it."
          },
          enabled: {
            type: "boolean",
            description: "Optional enabled state for the automation."
          },
          scope: {
            ...OTo,
            description: "Optional AutomationScope proto JSON value."
          }
        }
      }, r1h = N5n({
        name: MTo,
        description: "List Cursor Automations product entries visible to the current user. Use only when the user explicitly asks about Cursor Automations. Returns compact summaries and only searches fields included in those summaries.",
        schema: J0h,
        transcriptDisplay: {
          loading: "Listing automations",
          success: "Listed automations",
          error: "Couldn't list automations"
        }
      }), s1h = N5n({
        name: DTo,
        description: "Fetch one Cursor Automations product entry by automationId. Use only when the user explicitly asks about Cursor Automations. Stored author text is redacted and workflow values are returned only as a redacted shape before entering chat context.",
        schema: e1h,
        transcriptDisplay: {
          loading: "Fetching automation",
          success: "Fetched automation",
          error: "Couldn't fetch automation"
        }
      }), o1h = N5n({
        name: PTo,
        description: "Create a Cursor Automation product entry with the current user's authenticated Cursor session. Use only when the user explicitly asks for Cursor Automations. Call only after the user has reviewed the automation draft. Saving shows a compact payload check generated from the serialized request.",
        schema: t1h,
        transcriptDisplay: {
          loading: "Creating automation",
          success: "Created automation",
          error: "Couldn't create automation"
        }
      }), a1h = N5n({
        name: LTo,
        description: "Update a Cursor Automation product entry with the current user's authenticated Cursor session. Use only when the user explicitly asks for Cursor Automations. Non-workflow fields can be patched independently. Workflow updates require a complete replacement workflow plus replaceWorkflow: true after the user reviewed the full replacement. Saving shows a compact payload check generated from the serialized request.",
        schema: i1h,
        transcriptDisplay: {
          loading: "Updating automation",
          success: "Updated automation",
          error: "Couldn't update automation"
        }
      }), c1h = N5n({
        name: NTo,
        description: "Build a cursor.com Automations prefill URL from a reviewed Cursor Automation workflow JSON. Use only when the user explicitly asks for Cursor Automations. Returns the URL as plain text; the caller is expected to open it via open_resource or surface it to the user. Read-only: does not call the backend or create any automation.",
        schema: n1h,
        transcriptDisplay: {
          loading: "Building automation prefill URL",
          success: "Built automation prefill URL",
          error: "Couldn't build automation prefill URL"
        }
      }), FTo = {
        cron: "cron",
        git: "git",
        slackTrigger: "slack message",
        slackReactionAdded: "slack reaction",
        linear: "linear",
        slackChannelCreated: "slack channel created",
        pagerduty: "pagerduty",
        sentry: "sentry",
        microsoftTeamsTrigger: "microsoft teams message",
        microsoftTeamsChannelCreated: "microsoft teams channel created",
        emailReceived: "email received",
        webhook: "webhook"
      }, BTo = {
        mcp: "mcp",
        slack: "slack",
        microsoftTeams: "microsoft teams",
        gitPr: "git PR",
        prComment: "PR comment",
        manageCheckRun: "manage check run",
        requestReviewers: "request reviewers",
        readSlack: "read Slack",
        approvePr: "approve PR",
        resolveReviewThreads: "resolve review threads",
        readMicrosoftTeams: "read Microsoft Teams"
      }, l1h = {
        fields: new Set(["triggers", "actions", "model", "memoryEnabled", "slackNotifiedChannels", "slackCompletionReactionMode", "slackCompletionReactionCustomEmoji", "managedConfig"]),
        nested: {
          gitConfig: {
            fields: new Set(["repo", "repos", "branch"])
          },
          prompts: {
            fields: new Set(["prompt", "effortLevel"])
          },
          agentOptions: {
            fields: new Set(["skipInstall", "environmentPublicId"]),
            nested: {
              privateWorker: {
                fields: new Set(["labels"])
              }
            }
          }
        }
      }, u1h = {
        cron: {
          fields: new Set(["cron"])
        },
        git: {
          fields: new Set(["userAllowlist"]),
          nested: {
            pullRequest: {
              fields: new Set(["repo", "repos", "orgs", "ignoreDraftPrs", "onlyOnce", "prAction", "commenterAllowlist", "commentContains", "commentContainsIsRegex"])
            },
            push: {
              fields: new Set(["repo", "repos", "branch"])
            },
            ciCompleted: {
              fields: new Set(["repos", "condition", "ignoreBaseFailures", "branch"])
            },
            label: {
              fields: new Set(["repos", "labelName", "onAdded", "onRemoved", "pullRequests", "issues"])
            }
          }
        },
        slackTrigger: {
          fields: new Set(["channels", "channel", "messageContains", "messageContainsIsRegex", "blockUnauthenticatedSlackUsers", "slackCompletionReactionMode", "slackCompletionReactionCustomEmoji"])
        },
        slackReactionAdded: {
          fields: new Set(["channels", "channel", "emojiName", "blockUnauthenticatedSlackUsers"])
        },
        slackChannelCreated: {
          fields: new Set(["channelNameContains"])
        },
        microsoftTeamsTrigger: {
          fields: new Set(["tenantId", "teamId", "teamIds", "channelIds", "messageContains", "messageContainsIsRegex", "blockUnauthenticatedTeamsUsers"])
        },
        microsoftTeamsChannelCreated: {
          fields: new Set(["tenantId", "teamIds", "channelNameContains"])
        },
        emailReceived: {
          fields: new Set(["inboxEmail", "fromAddresses", "requireAuthPass"])
        }
      }, d1h = {
        mcp: {
          fields: new Set(),
          nested: {
            server: {
              fields: new Set(["id", "name"])
            }
          }
        },
        slack: {
          fields: new Set(["generalized", "channels", "channel", "postAsThread"])
        },
        microsoftTeams: {
          fields: new Set(["tenantId", "teamId", "channelId", "channelIds", "generalized", "respondInThread", "postAsThread"])
        }
      }, h1h = ["prompt", "promptDraft", "prompt_draft", "instructions"];
    }
  }),
  h1t,
  p1t,
  qte,
  uH,
  Mer,
  $To,
  p1h,
  m1h,
  HTo,
  g1h,
  f1h,
  WTo,
  Zbe = W({
    "mcpConstants.js"() {
      "use strict";

      I(), UTo(), h1t = "cursor-browser-extension", p1t = "cursor-ide-browser", qte = "cursor-ide-browser", uH = "cursor-browser-extension", Mer = "cursor-app-control", $To = "cursor-subscriptions", p1h = "cursor-dev-control", m1h = "suggestions", HTo = "cursor-computer-use", g1h = [p1t], f1h = "vs/workbench/services/ai/browser/media/cursor_blame_logo.svg", WTo = new Set([Mer, Aer, $To, p1h, m1h, qte, uH, HTo]);
    }
  });
function _Ne(e) {
  return (e === "playwright" ? "editor" : e) ?? "editor";
}
function eS_(e) {
  return e.dashboardManaged === !0 || e.accountManaged !== void 0 || e.pluginManaged === !0 || e.type === "streamableHttp" && Qms({
    identifier: e.identifier,
    serverUrl: e.url
  });
}
function tS_(e) {
  return e === "server" || e === "client" ? e : void 0;
}
function zte(e) {
  return e.dashboardManaged ? "dashboard" : e.accountManaged !== void 0 ? "account" : e.projectManaged ? "project" : e.pluginManaged ? "plugin" : e.extensionId ? "extension" : "user";
}
function v1h(e) {
  return e.identifier === qte || e.identifier === uH;
}
function _1h(e) {
  return e.identifier === Mer;
}
function b1h(e) {
  return e.identifier === Aer;
}
function nS_(e) {
  function t(i) {
    return !(v1h(i) || b1h(i) || i.identifier === $To || e && _1h(i));
  }
  function n(i) {
    return t(i) && i.dashboardManaged !== !0 && i.accountManaged === void 0 && i.pluginManaged !== !0;
  }
  return {
    isVisibleServer: t,
    isRegularServer: n
  };
}
var $0,
  NA = W({
    "mcpServiceTypes.js"() {
      "use strict";

      I(), Sc(), nt(), Zbe(), $0 = vn("mcpService");
    }
  });
function nm(e) {
  return e < GTo ? GTo : e > jTo ? jTo : e;
}
var GTo,
  jTo,
  Qhe = W({
    "externalTypes.js"() {
      "use strict";

      I(), yi(), GTo = -(2 ** 31), jTo = 2 ** 31 - 1;
    }
  });
function iS_(e) {
  return e.startsWith("diff ") || e.startsWith("index ") || e.startsWith("--- ") || e.startsWith("+++ ");
}
function rS_(e) {
  const t = S1h.exec(e);
  if (!t) return;
  const n = Number(t[1]),
    i = t[2] === void 0 ? 1 : Number(t[2]),
    r = Number(t[3]),
    s = t[4] === void 0 ? 1 : Number(t[4]);
  return {
    originalStartLine: i === 0 ? n + 1 : n,
    modifiedStartLine: s === 0 ? r + 1 : r
  };
}
function y1h(e) {
  if (e.length !== 0) return {
    lines: e,
    hasChanges: e.some(t => t.type !== "unchanged")
  };
}
function sS_(e) {
  if (e.lastOriginalAbsoluteLine === void 0 || e.lastModifiedAbsoluteLine === void 0) return {
    lastOriginalAbsoluteLine: e.lastOriginalAbsoluteLine,
    lastModifiedAbsoluteLine: e.lastModifiedAbsoluteLine
  };
  const t = e.nextOriginalAbsoluteLine - e.lastOriginalAbsoluteLine - 1,
    n = e.nextModifiedAbsoluteLine - e.lastModifiedAbsoluteLine - 1;
  if (t <= 0 || t !== n) return {
    lastOriginalAbsoluteLine: Math.max(e.lastOriginalAbsoluteLine, e.nextOriginalAbsoluteLine - 1),
    lastModifiedAbsoluteLine: Math.max(e.lastModifiedAbsoluteLine, e.nextModifiedAbsoluteLine - 1)
  };
  for (let i = 1; i <= t; i++) e.precomputedLines.push({
    type: "unchanged",
    content: "",
    originalLineNumber: e.lastOriginalAbsoluteLine + i,
    modifiedLineNumber: e.lastModifiedAbsoluteLine + i,
    isSyntheticUnchanged: !0
  });
  return {
    lastOriginalAbsoluteLine: e.nextOriginalAbsoluteLine - 1,
    lastModifiedAbsoluteLine: e.nextModifiedAbsoluteLine - 1
  };
}
function oS_(e) {
  const t = [];
  let n = 1,
    i = 1;
  for (const r of e) {
    if (r.startsWith("\\ No newline at end of file") || r.startsWith("@@") || iS_(r)) continue;
    const s = r.charAt(0),
      o = r.length > 0 ? r.slice(1) : "";
    switch (s) {
      case "+":
        t.push({
          type: "added",
          content: o,
          originalLineNumber: void 0,
          modifiedLineNumber: i++
        });
        break;
      case "-":
        t.push({
          type: "removed",
          content: o,
          originalLineNumber: n++,
          modifiedLineNumber: void 0
        });
        break;
      case " ":
        t.push({
          type: "unchanged",
          content: o,
          originalLineNumber: n++,
          modifiedLineNumber: i++
        });
        break;
      default:
        t.push({
          type: "unchanged",
          content: r,
          originalLineNumber: n++,
          modifiedLineNumber: i++
        });
        break;
    }
  }
  return {
    precomputedDiff: y1h(t)
  };
}
function aS_(e) {
  const t = e.split(/\r?\n/),
    n = [];
  let i = !1,
    r = !1,
    s = 1,
    o = 1,
    a,
    c;
  for (const l of t) {
    if (l.startsWith("@@")) {
      i = !0, r = !0;
      const p = rS_(l);
      if (p) {
        const g = sS_({
          precomputedLines: n,
          lastOriginalAbsoluteLine: a,
          lastModifiedAbsoluteLine: c,
          nextOriginalAbsoluteLine: p.originalStartLine,
          nextModifiedAbsoluteLine: p.modifiedStartLine
        });
        a = g.lastOriginalAbsoluteLine, c = g.lastModifiedAbsoluteLine, s = p.originalStartLine, o = p.modifiedStartLine;
      }
      continue;
    }
    if (i && (l.startsWith("diff ") || l.startsWith("index ")) && (i = !1), !i || l.startsWith("\\ No newline at end of file")) continue;
    const u = l.charAt(0),
      h = l.length > 0 ? l.slice(1) : "";
    switch (u) {
      case "+":
        {
          const p = o++;
          n.push({
            type: "added",
            content: h,
            originalLineNumber: void 0,
            modifiedLineNumber: p
          }), c = p;
          break;
        }
      case "-":
        {
          const p = s++;
          n.push({
            type: "removed",
            content: h,
            originalLineNumber: p,
            modifiedLineNumber: void 0
          }), a = p;
          break;
        }
      case " ":
        {
          const p = s++,
            g = o++;
          n.push({
            type: "unchanged",
            content: h,
            originalLineNumber: p,
            modifiedLineNumber: g
          }), a = p, c = g;
          break;
        }
      default:
        {
          const p = s++,
            g = o++;
          n.push({
            type: "unchanged",
            content: l,
            originalLineNumber: p,
            modifiedLineNumber: g
          }), a = p, c = g;
          break;
        }
    }
  }
  return r ? {
    precomputedDiff: y1h(n)
  } : oS_(t);
}
function cS_(e) {
  return e.diffString && e.diffString.length > 0 || e.streamingDiffString && e.streamingDiffString.length > 0 ? e.beforeFullFileContent === void 0 || e.afterFullFileContent === void 0 || e.beforeFullFileContent === void 0 && e.afterFullFileContent === "" : !1;
}
function VTo(e) {
  let t = e.beforeFullFileContent,
    i = e.beforeFullFileContent === void 0 && e.afterFullFileContent === "" ? void 0 : e.afterFullFileContent;
  if (!cS_(e)) return {
    beforeContent: t,
    afterContent: i,
    precomputedDiff: void 0,
    usedDiffFallback: !1
  };
  const r = e.diffString && e.diffString.length > 0 ? e.diffString : e.streamingDiffString ?? "",
    s = aS_(r);
  return {
    beforeContent: t,
    afterContent: i,
    precomputedDiff: s.precomputedDiff,
    usedDiffFallback: !0
  };
}
var S1h,
  k1h = W({
    "editToolDiffFallback.js"() {
      "use strict";

      I(), S1h = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/;
    }
  });
function w1h(e) {
  const t = Math.max(0, Math.round(e / 1e3)),
    n = Math.floor(t / 60),
    i = t % 60;
  return n > 0 ? `${n}m${i}s` : `${i}s`;
}
function Der(e) {
  switch (e) {
    case 1:
      return "pending";
    case 2:
      return "in_progress";
    case 3:
      return "completed";
    case 4:
      return "cancelled";
    default:
      return "pending";
  }
}
function lS_(e) {
  if (e?.result?.case !== "success") return;
  const t = [];
  for (const n of e.result.value.content) n.content?.case === "text" && t.push(n.content.value.text);
  return t.length > 0 ? t.join(`
`) : void 0;
}