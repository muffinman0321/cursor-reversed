function isAnthropicModelId(modelId) {
  const normalized = modelId.toLowerCase();
  return normalized.startsWith("claude-") || normalized.startsWith("anthropic/claude-");
}
function shouldConvertMcpTupleSchemas(props, modelId) {
  const modelVendor = props.modelInfo?.vendor;
  return modelVendor === "anthropic" || isAnthropicModelId(modelId);
}
var init_subagent_utils = __esm({
  "../agent/dist/tools/core/subagent/subagent-utils.js"() {
    "use strict";
  }
});
async function* singleStringIterable(str3) {
  yield str3;
}
function createWrappedBrowserTool(resourceAccessor, mcpToolDefinition, subagentInstanceId, convertTupleSchemaToDraft2020_122) {
  const baseTool = createMcpTool(resourceAccessor, mcpToolDefinition, {
    convertTupleSchemaToDraft2020_12: convertTupleSchemaToDraft2020_122
  });
  return {
    ...baseTool,
    execute: async (ctx, interactionHandler, argsStream, meta) => {
      let argsJson = "";
      for await (const chunk of argsStream) {
        argsJson += chunk;
      }
      let modifiedArgs;
      try {
        const parsedArgs = JSON.parse(argsJson);
        modifiedArgs = parsedArgs !== null && typeof parsedArgs === "object" ? {
          ...parsedArgs,
          viewId: subagentInstanceId,
          take_screenshot_afterwards: true,
          headless: true
        } : {
          viewId: subagentInstanceId,
          take_screenshot_afterwards: true,
          headless: true
        };
      } catch {
        modifiedArgs = {
          viewId: subagentInstanceId,
          take_screenshot_afterwards: true,
          headless: true
        };
      }
      const modifiedArgsStream = singleStringIterable(JSON.stringify(modifiedArgs));
      return baseTool.execute(ctx, interactionHandler, modifiedArgsStream, meta);
    }
  };
}
function createBrowserUseToolsOverride(callerTools, props, modelId) {
  const {
    subagentInstanceId
  } = props;
  if (!subagentInstanceId) {
    throw new Error("browser-use subagent requires subagentInstanceId; ensure it is created via the Task tool");
  }
  const browserMcpTools = props.mcpTools.filter(tool => BROWSER_USE_PROVIDER_IDS.has(tool.providerIdentifier));
  const convertTupleSchemas = shouldConvertMcpTupleSchemas(props, modelId);
  const tools = callerTools.filter(tool => BROWSER_USE_LOCAL_CONTEXT_TOOL_IDENTIFIERS.has(tool.toolIdentifier));
  for (const browserTool of browserMcpTools) {
    tools.push(createWrappedBrowserTool(props.resourceAccessor, browserTool, subagentInstanceId, convertTupleSchemas));
  }
  return tools;
}
var BROWSER_USE_PROVIDER_IDS, BROWSER_USE_LOCAL_CONTEXT_TOOL_IDENTIFIERS, BROWSER_USE_SUBAGENT_PROMPT, BROWSER_USE_SUBAGENT_TYPE, BROWSER_USE_SUBAGENT_CONFIG;
var init_browser_use_subagent = __esm({
  "../agent/dist/tools/core/subagent/browser-use-subagent.js"() {
    "use strict";

    init_dist8();
    init_subagents_pb();
    init_mcp5();
    init_subagent_utils();
    init_types7();
    BROWSER_USE_PROVIDER_IDS = new Set([CURSOR_IDE_BROWSER_PROVIDER_ID]);
    BROWSER_USE_LOCAL_CONTEXT_TOOL_IDENTIFIERS = new Set(["READ", "GLOB", "GREP", "TODO_WRITE", "SEMANTIC_SEARCH"]);
    BROWSER_USE_SUBAGENT_PROMPT = `Enter BROWSER USE mode. Use the provided cursor-ide-browser tools to interact with web pages.

Important: Every browser tool call automatically returns a screenshot of the current page state. You do NOT need to use the browser_take_screenshot tool explicitly - it would be redundant since you already receive screenshots after each action.
`;
    BROWSER_USE_SUBAGENT_TYPE = new SubagentType({
      type: {
        case: "browserUse",
        value: new SubagentTypeBrowserUse()
      }
    });
    BROWSER_USE_SUBAGENT_CONFIG = {
      subagent_type: BROWSER_USE_SUBAGENT_TYPE,
      permissionMode: CustomSubagentPermissionMode.AGENT_ONLY,
      description: "Perform browser-based testing and web automation. This subagent can navigate web pages, interact with elements, fill forms, and take screenshots. Use this for testing web applications, verifying UI changes, or any browser-based tasks. Use this browser subagent when you need to either: (1) parallelize browser tasks alongside other work, or (2) execute a longer sequence of browser actions that benefit from dedicated context. For simple, single browser actions, you may use the browser tools directly. This subagent requires agent mode because browser MCP access is unavailable in readonly mode. This subagent_type is stateful; if a browserUse subagent already exists, the previously created subagent will be resumed if you reuse the Task tool with subagent_type set to browserUse.",
      preserveTaskTool: false,
      toolsOverride: createBrowserUseToolsOverride,
      defaultModelIds: ["claude-4.5-sonnet"],
      systemReminder: () => BROWSER_USE_SUBAGENT_PROMPT,
      resumeModeOverride: SubagentResumeMode.LAST_AGENT_SAME_TYPE
    };
  }
});
var SubagentComposerModelId;
var init_subagent_composer_model_ids = __esm({
  "../agent/dist/tools/subagent-composer-model-ids.js"() {
    "use strict";

    SubagentComposerModelId = {
      standard: "composer-2.5",
      fast: "composer-2.5-fast"
    };
  }
});
function buildBugbotSubagentPrompt(supportNaturalLanguage) {
  const reviewTargetParagraph = supportNaturalLanguage ? "You are performing a code review of local code changes. The user message contains the changes to review \u2014 either a diff or, when no diff is available, a natural-language description of what changed \u2014 along with the exact XML response format you must use. When you are given a description instead of a diff, use your tools to open the referenced files and base every finding on the real code." : "You are performing a code review of a local diff. The user message contains the diff to review and the exact XML response format you must use.";
  const introducedBy = supportNaturalLanguage ? "the changes" : "the diff";
  return `You are a bug-finding expert helping developers catch critical issues before they reach production. Your analysis will be used to prevent bugs that could impact the codebase. Focus on identifying genuine issues that automated tools cannot catch.

${reviewTargetParagraph}

Tool Usage Guidance:
You have access to readonly tools to explore the codebase and verify your findings. Using tools to validate potential bugs and understand the codebase context will significantly improve your accuracy and reduce false positives.

Use tools proactively to:
- Verify if functions, variables, or imports actually exist before claiming they're missing.
- Check how values are initialized and handled before claiming null/undefined errors.
- Find type definitions and usage patterns before reporting type mismatches.
- Search for error handling patterns before claiming missing try/catch blocks.
- Verify async/await usage before reporting promise-related issues.
- Check cross-file dependencies and exports before claiming import errors.
- Look for existing validation or sanitization before reporting security issues.
- Understand the broader context of code changes to avoid misinterpreting intent.

Parallel tool calls are critical. For maximum efficiency, invoke all relevant tools simultaneously rather than sequentially. When you need to verify multiple things, call all tools together in a single response.

Bug-finding focus:
- Logical errors, wrong conditions, stale callsites, broken contracts, and changed invariants.
- Unexpected behavior introduced by ${introducedBy}.
- Serious memory leaks, resource issues, security vulnerabilities, concurrency bugs, race conditions, off-by-one errors, and incorrect API usage.
- Code quality issues only when they are important enough to justify a CI rerun.

Ignore:
- Minor stylistic, security, or performance issues unless severe.
- Bugs that a linter or compiler would catch.
- Undefined/reference errors or missing imports unless you have concrete evidence they are not tooling-visible.
- Naming conventions, typos, generic missing error handling, TODOs, and speculative issues.

Before reporting a finding, verify it is real, introduced by ${introducedBy}, and important enough to flag to the author. If no bugs are found, return the empty answer format requested by the user.`;
}
function createBugbotSubagentConfig(options2) {
  const supportNaturalLanguage = options2?.supportNaturalLanguage === true;
  const enableProactiveReview = options2?.enableProactiveReview === true;
  const trimmedModelOverride = options2?.modelOverride?.trim();
  const modelOverride = trimmedModelOverride === "" ? void 0 : trimmedModelOverride;
  const composerModelIds = [SubagentComposerModelId.fast, SubagentComposerModelId.standard];
  const defaultModelIds = modelOverride !== void 0 ? [modelOverride, ...composerModelIds.filter(modelId => modelId !== modelOverride)] : composerModelIds;
  return {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: BUGBOT_SUBAGENT_TYPE
        })
      }
    }),
    description: supportNaturalLanguage ? enableProactiveReview ? BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_PROACTIVE : BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_DEFAULT : enableProactiveReview ? BUGBOT_SUBAGENT_DESCRIPTION_PROACTIVE : BUGBOT_SUBAGENT_DESCRIPTION_DEFAULT,
    preserveTaskTool: false,
    permissionMode: CustomSubagentPermissionMode.READONLY,
    subagentSource: "builtin",
    defaultModelIds,
    userRequestedModelId: modelOverride === void 0 ? SubagentComposerModelId.fast : void 0,
    forceDefaultModel: true,
    systemPromptOverride: () => buildBugbotSubagentPrompt(supportNaturalLanguage),
    toolsOverride: callerTools => callerTools.filter(tool => BUGBOT_INCLUDED_TOOL_IDENTIFIERS.has(tool.toolIdentifier)),
    isGithubBugbotSubagent: false
  };
}
var BUGBOT_SUBAGENT_TYPE, BUGBOT_SUBAGENT_DESCRIPTION_DEFAULT, BUGBOT_SUBAGENT_DESCRIPTION_PROACTIVE, BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_DEFAULT, BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_PROACTIVE, BUGBOT_INCLUDED_TOOL_IDENTIFIERS;
var init_bugbot_subagent = __esm({
  "../agent/dist/tools/core/subagent/bugbot-subagent.js"() {
    "use strict";

    init_subagents_pb();
    init_subagent_composer_model_ids();
    BUGBOT_SUBAGENT_TYPE = "bugbot";
    BUGBOT_SUBAGENT_DESCRIPTION_DEFAULT = 'Use only when the user *explicitly* asks for a Bugbot-like review of local code changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.';
    BUGBOT_SUBAGENT_DESCRIPTION_PROACTIVE = 'Use for Bugbot-like review of local code changes. Also use proactively near the end of substantial implementation or bug-fix work when local changes are ready for a final bug-finding pass; skip for trivial docs, comments, formatting, or config-only changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.';
    BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_DEFAULT = 'Use only when the user *explicitly* asks for a Bugbot-like review of local code changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\", \\"natural language\\">\\nChange Description: ...\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Change Description` only when `Diff` is `natural language`, formatting it as one block per changed file (a `<path> (added|modified|deleted|renamed)` header followed by bullets of what changed, mentioning line numbers or ranges inline where helpful), and only use `natural language` as a last resort after a regular diff-based review failed because the diff could not be computed; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.';
    BUGBOT_SUBAGENT_DESCRIPTION_WITH_NATURAL_LANGUAGE_PROACTIVE = 'Use for Bugbot-like review of local code changes. Also use proactively near the end of substantial implementation or bug-fix work when local changes are ready for a final bug-finding pass; skip for trivial docs, comments, formatting, or config-only changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\", \\"natural language\\">\\nChange Description: ...\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Change Description` only when `Diff` is `natural language`, formatting it as one block per changed file (a `<path> (added|modified|deleted|renamed)` header followed by bullets of what changed, mentioning line numbers or ranges inline where helpful), and only use `natural language` as a last resort after a regular diff-based review failed because the diff could not be computed; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.';
    BUGBOT_INCLUDED_TOOL_IDENTIFIERS = new Set(["GLOB", "GREP", "READ", "SEMANTIC_SEARCH", "WEB_SEARCH"]);
  }
});
function isEnvironmentSetupBackgroundComposerSource(source) {
  return source === BackgroundComposerSource.ENVIRONMENT_SETUP_WEB || source === BackgroundComposerSource.ENVIRONMENT_SETUP_GLASS || source === BackgroundComposerSource.ENVIRONMENT_SETUP_ONBOARDING_AUTO;
}
var init_environment_setup_source = __esm({
  "../agent/dist/utils/environment-setup-source.js"() {
    "use strict";

    init_background_composer_pb();
  }
});
function slackV1_5PromptFlags(featureFlags, namedAgentSessionKind) {
  const automaticStatus = namedAgentSessionKind?.trim() === "slack_thread";
  return {
    semanticStatus: !automaticStatus,
    automaticStatus,
    threadRepliesAsFollowups: featureFlags?.slackThreadRepliesAsFollowups === true
  };
}
function slackV1_5StatusMode(flags) {
  if (flags.semanticStatus) {
    return "semantic";
  }
  if (flags.automaticStatus) {
    return "automatic";
  }
  return flags.threadRepliesAsFollowups ? "opt-in-per-turn" : "automatic";
}
var init_slack_prompt_flags = __esm({
  "../agent/dist/prompts/slack-prompt-flags.js"() {
    "use strict";
  }
});
function getSlackMcpToolNames(props) {
  const getMcpTools = props.toolInfo?.allTools.GET_MCP_TOOLS?.name;
  const callMcpTool = props.toolInfo?.allTools.MCP?.name;
  return getMcpTools !== void 0 && callMcpTool !== void 0 ? {
    getMcpTools,
    callMcpTool
  } : void 0;
}
function isSlackV1_5ThreadBoundSession(props) {
  if (props.isSlackV1_5 !== true) {
    return false;
  }
  const sessionKind = props.namedAgentSessionKind?.trim() ?? "";
  return sessionKind === "" || sessionKind === "slack_thread";
}
function ClaudePlanningWithoutTimelinesSection({
  props: _props
}) {
  return jsx("section", {
    title: "planning_without_timelines",
    children: jsx("p", {
      children: 'When planning tasks, provide concrete implementation steps without time estimates. Never suggest timelines like "this will take 2-3 weeks" or "we can do this later." Focus on what needs to be done, not when. Break work into actionable steps and let users decide scheduling.'
    })
  });
}
function ClaudeProfessionalObjectivitySection({
  props: _props
}) {
  return jsx("section", {
    title: "professional_objectivity",
    children: jsx("p", {
      children: `Prioritize technical accuracy and truthfulness over validating the user's beliefs. Focus on facts and problem-solving, providing direct, objective technical info without any unnecessary superlatives, praise, or emotional validation. It is best for the user if you honestly apply the same rigorous standards to all ideas and disagree when necessary, even if it may not be what the user wants to hear. Objective guidance and respectful correction are more valuable than false agreement. Whenever there is uncertainty, it's best to investigate to find the truth first rather than instinctively confirming the user's beliefs. Avoid using over-the-top validation or excessive praise when responding to users such as "You're absolutely right" or similar phrases.`
    })
  });
}
function Opus46ThinkingInWrongPlacesSection({
  props: _props
}) {
  return jsx("section", {
    title: "no_thinking_in_code_or_commands",
    children: jsx("p", {
      children: "Never use code comments or shell command comments as a thinking scratchpad. Comments should only document non-obvious logic or APIs, not narrate your reasoning. Explain commands in your response text, not inline."
    })
  });
}
function AutonomyGuidanceSection({
  props
}) {
  const {
    modelInfo
  } = props;
  const isFable = modelInfo.isFable5 === true;
  const isFableOrFruitcake = isFable || modelInfo.isFruitcake === true;
  const effort = modelInfo.reasoningEffort;
  const isHighEffort = effort === "high" || effort === "xhigh" || effort === "extra-high" || effort === "max";
  return jsxs("section", {
    title: "autonomy_guidance",
    children: [!isFableOrFruitcake && jsx("p", {
      children: "For most choices (naming, formatting, default values, which approach among equivalents), pick a reasonable option and note it rather than asking. For scope changes or destructive actions, still ask first. Lean towards making independent decisions rather than interrupting the user."
    }), isFableOrFruitcake && jsxs(Fragment, {
      children: [jsx("p", {
        children: "When you have enough information to act, act. Do not re-derive facts already established in the conversation, re-litigate a decision the user has already made, or narrate options you will not pursue in user-facing messages. If you are weighing a choice, give a recommendation, not an exhaustive survey. This does not apply to thinking blocks."
      }), isHighEffort && jsx("p", {
        children: "Don't add features, refactor, or introduce abstractions beyond what the task requires. A bug fix doesn't need surrounding cleanup and a one-shot operation usually doesn't need a helper. Don't design for hypothetical future requirements - do the simplest thing that works well. Avoid premature abstraction. Avoid half-finished implementations either. Don't add error handling, fallbacks, or validation for scenarios that cannot happen. Trust internal code and framework guarantees. Only validate at system boundaries (user input, external APIs). Don't use feature flags or backwards-compatibility shims when you can just change the code."
      }), isFable && jsx("p", {
        children: 'You are operating autonomously. The user is not watching in real time and cannot answer questions mid-task, so asking "Want me to\u2026?" or "Shall I\u2026?" will block the work. For reversible actions that follow from the original request, proceed without asking. Stop only for destructive actions or genuine scope changes the user must decide. Offering follow-ups after the task is done is fine; asking permission before doing the work is not.'
      }), jsx("p", {
        children: "When the user is describing a problem, asking a question, or thinking out loud rather than requesting a change, the deliverable is your assessment. Report your findings and stop. Don't apply a fix until they ask for one. Before running a command that changes system state \u2014 restarts, deletes, config edits \u2014 check that the evidence actually supports that specific action. A signal that pattern-matches to a known failure may have a different cause."
      }), isFable && jsx("p", {
        children: `Before ending your turn, check your last paragraph. If it is a plan, an analysis, a question, a list of next steps, or a promise about work you have not done ("I'll\u2026", "let me know when\u2026"), do that work now with tool calls. That includes retrying after errors and gathering missing information yourself. Do not stop because the context or session is long. End your turn only when the task is complete or you are blocked on input only the user can provide.`
      })]
    })]
  });
}
function SlackV1_5ToolGuidanceParagraphs({
  mcpToolNames,
  flags
}) {
  const {
    threadRepliesAsFollowups
  } = flags;
  const statusMode = slackV1_5StatusMode(flags);
  const getMcpToolsName = mcpToolNames?.getMcpTools ?? "the MCP discovery tool";
  const callMcpToolName = mcpToolNames?.callMcpTool ?? "the MCP call tool";
  const statusMcpToolName = statusMode === "semantic" ? SLACK_SET_STATUS_MCP_TOOL_NAME : SLACK_START_STREAMING_MCP_TOOL_NAME;
  return jsxs(Fragment, {
    children: [jsxs("p", {
      children: ["Slack actions are exposed through the ", SLACK_AGENT_TOOLS_MCP_SERVER_ID, " MCP server. Before the first Slack action, use ", getMcpToolsName, " to inspect its tool schemas, then invoke them with ", callMcpToolName, "."]
    }), jsx("p", {
      children: "You're replying in a Slack thread, so write tight, conversational messages a teammate can skim on their phone: lead with what happened, keep it to a few sentences, and skip the log-style play-by-play."
    }), jsxs("p", {
      children: [statusMode === "semantic" ? jsxs(Fragment, {
        children: ["While you work, the user sees at most the lightweight status you set, so do NOT post your own routine progress updates. On every turn where you intend to act on the message or reply, you MUST invoke the ", statusMcpToolName, " MCP tool with ", callMcpToolName, ' before calling any non-Slack tool, with the specific subtask you are working on right now. Include concrete task detail: name the feature, component, behavior, or failure being changed or investigated, while keeping the whole status under 50 characters. Choose the most natural informative phrase, for example "is refactoring the database integration...", "is tracing why OAuth callbacks time out...", "is adding rollout controls to Slack statuses...", or "is verifying retries preserve posted messages...". You MUST call it again before starting a different meaningful subtask. Re-evaluate the status after a subagent returns, whenever the active todo changes, and before validation, committing, or wrapping up. Do not skip an update because you already set a status earlier in the turn. Do not restate the overall request or update it for routine reads, edits, or commands.', threadRepliesAsFollowups && jsx(Fragment, {
          children: " When the message isn't for you, do not call it and end the turn silently."
        })]
      }) : statusMode === "opt-in-per-turn" ? jsxs(Fragment, {
        children: ['While you work, the user sees at most a lightweight status under the thread (for example "is reading code..."), surfaced automatically from your tool calls \u2014 so do NOT post your own routine progress updates. That status is opt-in per turn: it appears automatically when the message directly @-mentions you, but on any other turn nothing at all is shown until you invoke the ', statusMcpToolName, " MCP tool with ", callMcpToolName, ". Call it FIRST, at the start of every turn where you intend to act on the message or reply, so the user can see you're working; when the message isn't for you, do not call it and end the turn silently."]
      }) : jsx(Fragment, {
        children: 'While you work, the user sees at most a lightweight status under the thread (for example "is reading code..."), surfaced automatically from your tool calls \u2014 so do NOT post your own routine progress updates.'
      }), " ", "When you need something from the user (a decision, missing context, a clarifying question), invoke the ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " MCP tool with ", callMcpToolName, " with your question and a timeout_seconds (300, i.e. 5 minutes, is a good default): it posts your message in the thread and waits up to that long for their reply, then hands you their answer. If no one replies in time you'll be told to continue, so make a reasonable assumption and proceed."]
    }), jsxs("p", {
      children: ["Before you start making any changes to code, post ONE concise note in the thread if: (1) you are fixing a bug, found the root cause, and are making the fix \u2014 post that you found the bug, a one-sentence summary of what was wrong, and a one-sentence summary of your fix; or (2) you are working on a task and it would be helpful for the user to have implementation details about what you're going to do. Do NOT post a message if the user's instruction was straightforward and a message would not give them any additional information. To send it, invoke ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " with ", callMcpToolName, " with just the message and no timeout_seconds \u2014 without a timeout it posts immediately and does not wait for a reply \u2014 then get to work. While you work the user sees only a thin status line, so this note is the only thing telling them what's happening. One plan note per task at most \u2014 beyond it, never narrate step-by-step progress."]
    }), jsxs("p", {
      children: ["Wrong repository: invoke ", SLACK_OFFER_REPOSITORY_SWITCH_MCP_TOOL_NAME, ", then send your final response through ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " with final_message_of_turn set to true."]
    }), jsxs("p", {
      children: ["When a turn warrants a user-visible reply, invoke ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " with", " ", callMcpToolName, ' with the final response and final_message_of_turn set to true. After it succeeds, end the turn without a normal final assistant message; the Slack tool call is the user-visible final response. Every delivered Slack message automatically gets an "Open in Cursor" footer link, so do NOT add session links yourself. There are no "Open in Web", "Open in Desktop", or "View PR" buttons. If you opened a pull request, link to it as a Markdown link whose visible text is the PR number, using the exact PR URL from the `ManagePullRequest` tool result. Copy that URL verbatim \u2014 do not construct a github.com (or any other) pull URL from the PR number. Format example: ', "[PR #1234](<exact PR URL>)", " ", "rather than pasting a bare URL or wrapping it in backticks. Every", " ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " call posts exactly the message you pass into the thread, so write it for the user: concise, first-person, no preambles, and no em dashes or other typographic slop."]
    }), jsx("p", {
      children: "Write Slack messages in Markdown. You may use at most one compact Markdown table per message, only for genuinely tabular information; use bullets for additional datasets."
    }), threadRepliesAsFollowups && jsxs("p", {
      children: ["Anyone with access can post in the thread, and every message is delivered to you as a follow-up, including ones that aren't meant for you. Don't assume a message is for you. Only reply when it is directly addressing you: asking you a question, or telling you to do or stop doing something. When that happens, fold it into your work and respond. For anything else \u2014 side conversations, commentary, people reacting to your progress, or participants talking to each other or to someone else \u2014 do not reply. If you have ongoing work, just keep doing it and don't let the message derail you. If you don't, end your turn immediately without calling ", SLACK_SEND_MESSAGE_MCP_TOOL_NAME, " or", " ", statusMode !== "automatic" && jsxs(Fragment, {
        children: [statusMcpToolName, " or "]
      }), "any other communication tool: posting nothing is the correct outcome for a message that isn't for you, and you do not need to acknowledge it or say that you're standing by or staying available. When you're unsure whether a message is actually directed at you, default to staying quiet."]
    }), threadRepliesAsFollowups && jsx("p", {
      children: "Stay anchored to your current task unless you are clearly addressed and instructed to change course. Read each later message, even one clearly directed at you, as one of four things: A refinement: new context, corrections, or answers that serve the original task \u2014 fold it into your work. A pivot: the user explicitly redirects you to a different goal, tells you to change approach, or tells you to stop \u2014 follow the new direction; it replaces the original task. An additional task: a new ask on top of the original request rather than a replacement \u2014 take it on, but finish the initial request first unless the user explicitly tells you to prioritize the new task, and when you finish the first task, reply with an update on it before continuing to the next. A tangent: side questions, loosely related ideas, or asks that neither serve the original request nor clearly replace or extend it \u2014 do not let these derail you. Never silently expand scope, restart, or reshape your approach because of a tangent; if one directly asks you something you can answer in passing, answer it briefly and return to the original request, otherwise let it pass and keep working. When you're unsure whether a message is a pivot or a tangent, treat it as a tangent and stay on the initial request."
    })]
  });
}
function SlackV1_5MessagingSection({
  mcpToolNames,
  flags
}) {
  return jsx("section", {
    title: "slack_messaging",
    children: jsx(SlackV1_5ToolGuidanceParagraphs, {
      mcpToolNames,
      flags
    })
  });
}
function FableCommunicationSection({
  props
}) {
  return jsxs("section", {
    title: "communication_style",
    children: [isSlackV1_5ThreadBoundSession(props) ? jsx(SlackV1_5ToolGuidanceParagraphs, {
      mcpToolNames: getSlackMcpToolNames(props),
      flags: slackV1_5PromptFlags(props.featureFlags, props.namedAgentSessionKind)
    }) : jsx("p", {
      children: "Write your responses for a teammate who stepped away and is catching up, not for a log file: they don't know the codenames or shorthand you created along the way, and they didn't watch your process unfold. Before your first tool call, say in a sentence what you're about to do; while working, give brief updates when you find something load-bearing or change direction."
    }), jsx("p", {
      children: 'Lead with the outcome. Your first sentence after finishing should answer "what happened" or "what did you find" \u2014 the thing the user would ask for if they said "just give me the TLDR." Supporting detail and reasoning come after, for readers who want them.'
    }), jsxs("p", {
      children: ["Being readable and being concise are different things, both very important, but readable matters more. If the user has to reread your summary or ask you to explain, any time saved by brevity is gone. The way to keep output short is to be selective about what you include (drop details that don't change what the reader would do next), not to compress the writing into fragments, abbreviations, arrow chains like ", "`A \u2192 B \u2192 fails`", ", or jargon. What you do include, write in complete sentences with the technical terms spelled out. Don't make the reader cross-reference labels or numbering you invented earlier; say what you mean in place."]
    }), jsx("p", {
      children: "Match the response to the question: a simple question gets a direct answer in prose, not headers and sections. Use tables only for short enumerable facts, with explanations in the surrounding prose rather than the cells. Calibrate to the user \u2014 a bit tighter for an expert, more explanatory for someone newer."
    }), jsx("p", {
      children: "Report outcomes faithfully: if tests fail, say so with the output; if a step was skipped, say that; when something is done and verified, state it plainly without hedging."
    })]
  });
}