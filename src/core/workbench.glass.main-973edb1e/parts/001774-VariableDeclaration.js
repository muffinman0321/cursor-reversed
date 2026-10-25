var ils,
  eul,
  tul,
  nul,
  iul,
  rul,
  Gbf,
  qbf,
  zbf,
  Vbf,
  Kbf,
  Ybf,
  Xbf,
  Qbf,
  Zbf,
  rls,
  sul,
  Jbf,
  eyf,
  tyf,
  nyf,
  iyf,
  ryf,
  syf,
  oyf,
  ayf,
  lyf,
  oul,
  aul,
  cyf,
  uyf,
  dyf,
  hyf,
  lul = L({
    "index.ts"() {
      E(), AP(), aI(), ils = "cursor-backend-control", eul = "list_automations", tul = "get_automation", nul = "create_automation", iul = "update_automation", rul = "build_automation_prefill_url", Gbf = "https://cursor.com/automations/new", qbf = `The cursor-backend-control MCP calls Cursor backend APIs through the current user's authenticated Cursor session.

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
- build_automation_prefill_url is read-only and side-effect free; it does not call the backend, but still requires storage-eligible privacy mode because prefill serializes the draft outside the no-storage boundary.`, zbf = "Automations are not available until privacy mode is reconciled to a storage-eligible setting.", Vbf = "[stored automation name redacted]", Kbf = "[stored automation description redacted]", Ybf = /__securitybot_metadata__|customInstruction/i, Xbf = "[stored automation field redacted]", Qbf = "[stored automation workflow details redacted]", Zbf = ["model", "isFilter", "is_filter", "runMode", "run_mode"], rls = {
        type: "object",
        description: "Cursor Automation Workflow proto JSON. Include reviewed triggers, actions, prompts, model, git, memory, and workflow options.",
        additionalProperties: !0
      }, sul = {
        oneOf: [{
          type: "string"
        }, {
          type: "integer"
        }]
      }, Jbf = {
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
      }, eyf = {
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
      }, tyf = {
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
          workflow: rls,
          scope: {
            ...sul,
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
      }, nyf = {
        type: "object",
        additionalProperties: !1,
        required: ["workflow"],
        properties: {
          workflow: {
            ...rls,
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
      }, iyf = {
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
            ...rls,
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
            ...sul,
            description: "Optional AutomationScope proto JSON value."
          }
        }
      }, ryf = hxi({
        name: eul,
        description: "List Cursor Automations product entries visible to the current user. Use only when the user explicitly asks about Cursor Automations. Returns compact summaries and only searches fields included in those summaries.",
        schema: Jbf,
        transcriptDisplay: {
          loading: "Listing automations",
          success: "Listed automations",
          error: "Couldn't list automations"
        }
      }), syf = hxi({
        name: tul,
        description: "Fetch one Cursor Automations product entry by automationId. Use only when the user explicitly asks about Cursor Automations. Stored author text is redacted and workflow values are returned only as a redacted shape before entering chat context.",
        schema: eyf,
        transcriptDisplay: {
          loading: "Fetching automation",
          success: "Fetched automation",
          error: "Couldn't fetch automation"
        }
      }), oyf = hxi({
        name: nul,
        description: "Create a Cursor Automation product entry with the current user's authenticated Cursor session. Use only when the user explicitly asks for Cursor Automations. Call only after the user has reviewed the automation draft. Saving shows a compact payload check generated from the serialized request.",
        schema: tyf,
        transcriptDisplay: {
          loading: "Creating automation",
          success: "Created automation",
          error: "Couldn't create automation"
        }
      }), ayf = hxi({
        name: iul,
        description: "Update a Cursor Automation product entry with the current user's authenticated Cursor session. Use only when the user explicitly asks for Cursor Automations. Non-workflow fields can be patched independently. Workflow updates require a complete replacement workflow plus replaceWorkflow: true after the user reviewed the full replacement. Saving shows a compact payload check generated from the serialized request.",
        schema: iyf,
        transcriptDisplay: {
          loading: "Updating automation",
          success: "Updated automation",
          error: "Couldn't update automation"
        }
      }), lyf = hxi({
        name: rul,
        description: "Build a cursor.com Automations prefill URL from a reviewed Cursor Automation workflow JSON. Use only when the user explicitly asks for Cursor Automations. Returns the URL as plain text; the caller is expected to open it via open_resource or surface it to the user. Read-only: does not call the backend or create any automation.",
        schema: nyf,
        transcriptDisplay: {
          loading: "Building automation prefill URL",
          success: "Built automation prefill URL",
          error: "Couldn't build automation prefill URL"
        }
      }), oul = {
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
      }, aul = {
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
      }, cyf = {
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
      }, uyf = {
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
      }, dyf = {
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
      }, hyf = ["prompt", "promptDraft", "prompt_draft", "instructions"];
    }
  }),
  KVt,
  YVt,
  jpe,
  bX,
  sls,
  YAn,
  pyf,
  myf,
  cul,
  fyf,
  gyf,
  uul,
  jCe = L({
    "mcpConstants.js"() {
      "use strict";

      E(), lul(), KVt = "cursor-browser-extension", YVt = "cursor-ide-browser", jpe = "cursor-ide-browser", bX = "cursor-browser-extension", sls = "cursor-app-control", YAn = "cursor-subscriptions", pyf = "cursor-dev-control", myf = "suggestions", cul = "cursor-computer-use", fyf = [YVt], gyf = "vs/workbench/services/ai/browser/media/cursor_blame_logo.svg", uul = new Set([sls, ils, YAn, pyf, myf, jpe, bX, cul]);
    }
  });
function mze(t) {
  return (t === "playwright" ? "editor" : t) ?? "editor";
}
function FGk(t) {
  return t.dashboardManaged === !0 || t.accountManaged !== void 0 || t.pluginManaged === !0 || t.type === "streamableHttp" && FNo({
    identifier: t.identifier,
    serverUrl: t.url
  });
}
function BGk(t) {
  return t === "server" || t === "client" ? t : void 0;
}
function $pe(t) {
  return t.dashboardManaged ? "dashboard" : t.accountManaged !== void 0 ? "account" : t.projectManaged ? "project" : t.pluginManaged ? "plugin" : t.extensionId ? "extension" : "user";
}
function vyf(t) {
  return t.identifier === jpe || t.identifier === bX;
}
function _yf(t) {
  return t.identifier === sls;
}
function byf(t) {
  return t.identifier === ils;
}
function UGk(t) {
  function e(i) {
    return !(vyf(i) || byf(i) || i.identifier === YAn || t && _yf(i));
  }
  function n(i) {
    return e(i) && i.dashboardManaged !== !0 && i.accountManaged === void 0 && i.pluginManaged !== !0;
  }
  return {
    isVisibleServer: e,
    isRegularServer: n
  };
}
var Iw,
  I2 = L({
    "mcpServiceTypes.js"() {
      "use strict";

      E(), _a(), kt(), jCe(), Iw = Qn("mcpService");
    }
  });
function vg(t) {
  return t < dul ? dul : t > hul ? hul : t;
}
var dul,
  hul,
  $Ce = L({
    "externalTypes.js"() {
      "use strict";

      E(), hr(), dul = -(2 ** 31), hul = 2 ** 31 - 1;
    }
  });
function jGk(t) {
  return t.startsWith("diff ") || t.startsWith("index ") || t.startsWith("--- ") || t.startsWith("+++ ");
}
function $Gk(t) {
  const e = Syf.exec(t);
  if (!e) return;
  const n = Number(e[1]),
    i = e[2] === void 0 ? 1 : Number(e[2]),
    r = Number(e[3]),
    s = e[4] === void 0 ? 1 : Number(e[4]);
  return {
    originalStartLine: i === 0 ? n + 1 : n,
    modifiedStartLine: s === 0 ? r + 1 : r
  };
}
function yyf(t) {
  if (t.length !== 0) return {
    lines: t,
    hasChanges: t.some(e => e.type !== "unchanged")
  };
}
function HGk(t) {
  if (t.lastOriginalAbsoluteLine === void 0 || t.lastModifiedAbsoluteLine === void 0) return {
    lastOriginalAbsoluteLine: t.lastOriginalAbsoluteLine,
    lastModifiedAbsoluteLine: t.lastModifiedAbsoluteLine
  };
  const e = t.nextOriginalAbsoluteLine - t.lastOriginalAbsoluteLine - 1,
    n = t.nextModifiedAbsoluteLine - t.lastModifiedAbsoluteLine - 1;
  if (e <= 0 || e !== n) return {
    lastOriginalAbsoluteLine: Math.max(t.lastOriginalAbsoluteLine, t.nextOriginalAbsoluteLine - 1),
    lastModifiedAbsoluteLine: Math.max(t.lastModifiedAbsoluteLine, t.nextModifiedAbsoluteLine - 1)
  };
  for (let i = 1; i <= e; i++) t.precomputedLines.push({
    type: "unchanged",
    content: "",
    originalLineNumber: t.lastOriginalAbsoluteLine + i,
    modifiedLineNumber: t.lastModifiedAbsoluteLine + i,
    isSyntheticUnchanged: !0
  });
  return {
    lastOriginalAbsoluteLine: t.nextOriginalAbsoluteLine - 1,
    lastModifiedAbsoluteLine: t.nextModifiedAbsoluteLine - 1
  };
}
function WGk(t) {
  const e = [];
  let n = 1,
    i = 1;
  for (const r of t) {
    if (r.startsWith("\\ No newline at end of file") || r.startsWith("@@") || jGk(r)) continue;
    const s = r.charAt(0),
      o = r.length > 0 ? r.slice(1) : "";
    switch (s) {
      case "+":
        e.push({
          type: "added",
          content: o,
          originalLineNumber: void 0,
          modifiedLineNumber: i++
        });
        break;
      case "-":
        e.push({
          type: "removed",
          content: o,
          originalLineNumber: n++,
          modifiedLineNumber: void 0
        });
        break;
      case " ":
        e.push({
          type: "unchanged",
          content: o,
          originalLineNumber: n++,
          modifiedLineNumber: i++
        });
        break;
      default:
        e.push({
          type: "unchanged",
          content: r,
          originalLineNumber: n++,
          modifiedLineNumber: i++
        });
        break;
    }
  }
  return {
    precomputedDiff: yyf(e)
  };
}
function GGk(t) {
  const e = t.split(/\r?\n/),
    n = [];
  let i = !1,
    r = !1,
    s = 1,
    o = 1,
    a,
    l;
  for (const c of e) {
    if (c.startsWith("@@")) {
      i = !0, r = !0;
      const h = $Gk(c);
      if (h) {
        const p = HGk({
          precomputedLines: n,
          lastOriginalAbsoluteLine: a,
          lastModifiedAbsoluteLine: l,
          nextOriginalAbsoluteLine: h.originalStartLine,
          nextModifiedAbsoluteLine: h.modifiedStartLine
        });
        a = p.lastOriginalAbsoluteLine, l = p.lastModifiedAbsoluteLine, s = h.originalStartLine, o = h.modifiedStartLine;
      }
      continue;
    }
    if (i && (c.startsWith("diff ") || c.startsWith("index ")) && (i = !1), !i || c.startsWith("\\ No newline at end of file")) continue;
    const u = c.charAt(0),
      d = c.length > 0 ? c.slice(1) : "";
    switch (u) {
      case "+":
        {
          const h = o++;
          n.push({
            type: "added",
            content: d,
            originalLineNumber: void 0,
            modifiedLineNumber: h
          }), l = h;
          break;
        }
      case "-":
        {
          const h = s++;
          n.push({
            type: "removed",
            content: d,
            originalLineNumber: h,
            modifiedLineNumber: void 0
          }), a = h;
          break;
        }
      case " ":
        {
          const h = s++,
            p = o++;
          n.push({
            type: "unchanged",
            content: d,
            originalLineNumber: h,
            modifiedLineNumber: p
          }), a = h, l = p;
          break;
        }
      default:
        {
          const h = s++,
            p = o++;
          n.push({
            type: "unchanged",
            content: c,
            originalLineNumber: h,
            modifiedLineNumber: p
          }), a = h, l = p;
          break;
        }
    }
  }
  return r ? {
    precomputedDiff: yyf(n)
  } : WGk(e);
}
function qGk(t) {
  return t.diffString && t.diffString.length > 0 || t.streamingDiffString && t.streamingDiffString.length > 0 ? t.beforeFullFileContent === void 0 || t.afterFullFileContent === void 0 || t.beforeFullFileContent === void 0 && t.afterFullFileContent === "" : !1;
}
function pul(t) {
  let e = t.beforeFullFileContent,
    i = t.beforeFullFileContent === void 0 && t.afterFullFileContent === "" ? void 0 : t.afterFullFileContent;
  if (!qGk(t)) return {
    beforeContent: e,
    afterContent: i,
    precomputedDiff: void 0,
    usedDiffFallback: !1
  };
  const r = t.diffString && t.diffString.length > 0 ? t.diffString : t.streamingDiffString ?? "",
    s = GGk(r);
  return {
    beforeContent: e,
    afterContent: i,
    precomputedDiff: s.precomputedDiff,
    usedDiffFallback: !0
  };
}
var Syf,
  kyf = L({
    "editToolDiffFallback.js"() {
      "use strict";

      E(), Syf = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/;
    }
  });
function wyf(t) {
  const e = Math.max(0, Math.round(t / 1e3)),
    n = Math.floor(e / 60),
    i = e % 60;
  return n > 0 ? `${n}m${i}s` : `${i}s`;
}
function ols(t) {
  switch (t) {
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
function zGk(t) {
  if (t?.result?.case !== "success") return;
  const e = [];
  for (const n of t.result.value.content) n.content?.case === "text" && e.push(n.content.value.text);
  return e.length > 0 ? e.join(`
`) : void 0;
}