function buildFormattingOptions(modelInfo, inputs) {
  return {
    shouldUseFormatCodeblock: true,
    gpt5StyleLineNumbers: modelInfo.isGpt5Family,
    gpt5CodexCatN: false,
    enableLineNumbers: inputs.enableLineNumbers,
    useSparseReadLineNumbers: inputs.useSparseReadLineNumbers
  };
}
function buildThinkingStyle(modelInfo) {
  if (modelInfo.isGpt5Family || modelInfo.isGemini3) {
    return ThinkingStyle.CODEX;
  }
  return ThinkingStyle.DEFAULT;
}
function buildDsv30226SessionOptions(modelInfo, inputs) {
  const enableSparseLineNumbers = inputs.enableSparseLineNumbers ?? true;
  const isRawMatterhornModel = modelInfo.isComposerMatterhorn === true && modelInfo.isRawTrainingSlug === true;
  return {
    enableSemanticSearch: inputs.enableSemanticSearch,
    enableGrepTool: inputs.enableGrepTool,
    enableSemanticSearchNumResults: true,
    requireSemanticSearchNumResults: inputs.requireSemanticSearchNumResults,
    enableReadLints: inputs.enableReadLints,
    enableWebSearch: inputs.enableWebSearch,
    enableMcp: !isRawMatterhornModel && inputs.mcpConfigEnabled,
    enableTerminalFiles: true,
    enableGithubTools: false,
    enableLineNumbers: enableSparseLineNumbers,
    sparseLineNumbers: enableSparseLineNumbers ? 10 : void 0,
    enableReadonlyShell: inputs.enableReadonlyShell,
    enableShellBlockUntilMs: inputs.enableShellBlockUntilMs ?? true,
    requireShellBlockUntilMs: inputs.requireShellBlockUntilMs,
    defaultShellBlockUntilMs: inputs.defaultShellBlockUntilMs,
    requireAwaitBlockUntilMs: inputs.requireAwaitBlockUntilMs,
    defaultAwaitBlockUntilMs: inputs.defaultAwaitBlockUntilMs,
    maxAwaitBlockUntilMs: inputs.maxAwaitBlockUntilMs,
    enableAwaitForSubagents: inputs.useEvalSubagentExecutor ? false : inputs.useRlHarness ? true : inputs.isComposerMatterhornModel ? false : inputs.enableAwaitForSubagents,
    enableSubagentAwaiting: inputs.useEvalSubagentExecutor ? false : inputs.isComposerMatterhornModel ? false : inputs.enableSubagentAwaiting,
    enableDeprecatedLsTool: inputs.enableDeprecatedLsTool,
    enableAwaitTool: inputs.useEvalSubagentExecutor ? false : inputs.enableAwaitTool ?? inputs.longRunningJobs,
    sandboxSupported: true,
    sandboxPromptEnabled: true,
    terminalTimeoutMs: inputs.terminalTimeoutMs,
    promptVersion: "cursor-0226",
    persona: inputs.persona,
    isRewriteModel: inputs.isRewriteModel,
    backgroundAgentSource: inputs.backgroundAgentSource,
    isThinking: inputs.isThinking,
    enableFilterEditToolsInAskMode: inputs.isMultihornModel,
    modelInfo,
    enableComposer2IntelligentTestingPromptSection: inputs.backgroundAgentSource !== void 0 && inputs.agentType === AgentType.BACKGROUND && inputs.enableCloudTesting,
    useRlHarness: inputs.useRlHarness,
    enableExecuteHookExec: inputs.enableExecuteHookExec
  };
}
var init_model_session_profile = __esm({
  "../agent/dist/configs/model-session-profile.js"() {
    "use strict";

    init_agent_pb();
    init_agent_config();
  }
});
var init_openai3 = __esm({
  "../agent/dist/prompts/deprecated-do-not-use/openai.js"() {
    "use strict";

    init_shared3();
  }
});
var init_openai_codex2 = __esm({
  "../agent/dist/configs/openai-codex.js"() {
    "use strict";

    init_dist33();
    init_smart_mode_web_fetch_review_gate();
    init_openai3();
    init_core2();
    init_dev_smart_mode_classifier_block();
    init_common6();
    init_openai_codex_cloud2();
  }
});
var init_qwen = __esm({
  "../agent/dist/configs/qwen.js"() {
    "use strict";

    init_dsv31018();
  }
});
var init_unified = __esm({
  "../agent/dist/configs/unified.js"() {
    "use strict";

    init_openai3();
    init_core2();
    init_tools();
    init_common6();
    init_openai_codex_cloud2();
  }
});
var init_local_prompt_quality_capture = __esm({
  "../agent/dist/local-prompt-quality-capture.js"() {
    "use strict";

    init_dist17();
    init_serde2();
  }
});
var init_default_until_sonnet_4_prompt = __esm({
  "../agent/dist/prompts/deprecated-do-not-use/default-until-sonnet-4-prompt.js"() {
    "use strict";

    init_shared3();
  }
});
var cursor_auto_review_exports = {};
__export(cursor_auto_review_exports, {
  InMemorySmartModeMcpApprovalStore: () => InMemorySmartModeMcpApprovalStore,
  InMemorySmartModeShellApprovalStore: () => InMemorySmartModeShellApprovalStore,
  SMART_MODE_MCP_APPROVAL_TTL_SECONDS: () => SMART_MODE_MCP_APPROVAL_TTL_SECONDS,
  SMART_MODE_SHELL_APPROVAL_TTL_SECONDS: () => SMART_MODE_SHELL_APPROVAL_TTL_SECONDS,
  smartModeClassifierAttemptIndexKey: () => smartModeClassifierAttemptIndexKey,
  smartModeClassifierModeKey: () => smartModeClassifierModeKey,
  smartModeClassifierWorkspacePathsKey: () => smartModeClassifierWorkspacePathsKey,
  smartModeMcpApprovalRequestRecordSchema: () => smartModeMcpApprovalRequestRecordSchema,
  smartModeMcpApprovalStoreResource: () => smartModeMcpApprovalStoreResource,
  smartModeShellApprovalRequestRecordSchema: () => smartModeShellApprovalRequestRecordSchema,
  smartModeShellApprovalStoreResource: () => smartModeShellApprovalStoreResource,
  withSmartModeMcpApprovalStore: () => withSmartModeMcpApprovalStore,
  withSmartModeShellApprovalStore: () => withSmartModeShellApprovalStore
});
var init_cursor_auto_review = __esm({
  "../agent/dist/cursor-auto-review/index.js"() {
    "use strict";

    init_smart_mode_classifier_measurement();
    init_smart_mode_mcp_approval_store();
    init_smart_mode_shell_approval_store();
  }
});
function buildSonnet45ReminderText(unfinished) {
  const count2 = unfinished?.length ?? 0;
  const todoIntro = count2 > 0 ? `
You have ${count2} unfinished TODO(s).
Complete them and update their status to 'completed' using the todo_write tool when finished.
DO NOT STOP with unfinished todos, unless you absolutely need user input.` : ``;
  const todoList = count2 > 0 && Array.isArray(unfinished) ? `
Found ${count2} TODO(s):
${unfinished.map((t, i) => `${i + 1}. [${t.status}] ${t.content} (ID: ${t.id})`).join("\n")}` : ``;
  return `<system_reminder>
The user is aware that particularly difficult tasks will take a long time and might require multiple context windows.
You do not need to ask the user for permission to continue working on a task, even if you feel like it might not make sense.
Just continue working on the task until it is complete.${todoIntro}${todoList}
</system_reminder>`;
}
function createLazinessPreventionReminder(intervalToolCalls) {
  return {
    id: "laziness-prevention",
    shouldTrigger: context2 => context2.toolCallCount > 0 && context2.toolCallCount % intervalToolCalls === 0,
    generate: context2 => buildSonnet45ReminderText(context2.todos)
  };
}
var init_laziness_prevention_reminder = __esm({
  "../agent/dist/reminders/laziness-prevention-reminder.js"() {
    "use strict";
  }
});
function createParallelToolCallReminder() {
  return {
    id: "parallel-tool-calls",
    shouldTrigger: () => true,
    generate: () => PARALLEL_TOOL_CALL_REMINDER_TEXT
  };
}
var PARALLEL_TOOL_CALL_REMINDER_TEXT;
var init_parallel_tool_call_reminder = __esm({
  "../agent/dist/reminders/parallel-tool-call-reminder.js"() {
    "use strict";

    PARALLEL_TOOL_CALL_REMINDER_TEXT = "<system_reminder>First privately list what you need next; then request every item that doesn't depend on another's result in this one response.</system_reminder>";
  }
});
function createThinkingNudgeReminder() {
  return {
    id: "thinking-nudge",
    shouldTrigger: context2 => context2.currentToolError !== void 0,
    generate: () => THINKING_NUDGE_REMINDER_TEXT
  };
}
var THINKING_NUDGE_REMINDER_TEXT;
var init_thinking_nudge_reminder = __esm({
  "../agent/dist/reminders/thinking-nudge-reminder.js"() {
    "use strict";

    THINKING_NUDGE_REMINDER_TEXT = "\n\n<system_reminder>Please use <think> tags to think through the problem step by step before making your next tool call. Start your next message with <think> tag.</system_reminder>";
  }
});
function postToolReminderRowFromWire(wire) {
  switch (wire.id) {
    case "laziness-prevention":
      {
        const interval = wire.intervalToolCalls;
        if (interval === void 0 || !Number.isInteger(interval) || interval <= 0) {
          return {
            ok: false,
            rejection: {
              kind: "invalid-interval",
              id: wire.id,
              intervalToolCalls: interval
            }
          };
        }
        return {
          ok: true,
          row: {
            id: wire.id,
            intervalToolCalls: interval
          }
        };
      }
    case "thinking-nudge":
    case "parallel-tool-calls":
      return {
        ok: true,
        row: {
          id: wire.id
        }
      };
    default:
      return {
        ok: false,
        rejection: {
          kind: "unknown-id",
          id: wire.id
        }
      };
  }
}
function createPostToolReminders(rows) {
  return rows.map(row => {
    switch (row.id) {
      case "laziness-prevention":
        return createLazinessPreventionReminder(row.intervalToolCalls);
      case "thinking-nudge":
        return createThinkingNudgeReminder();
      case "parallel-tool-calls":
        return createParallelToolCallReminder();
    }
  });
}
var init_post_tool_reminders = __esm({
  "../agent/dist/reminders/post-tool-reminders.js"() {
    "use strict";

    init_laziness_prevention_reminder();
    init_parallel_tool_call_reminder();
    init_thinking_nudge_reminder();
  }
});
var STATUS_TOOL_NAME;
var init_slack_semantic_status_reminder = __esm({
  "../agent/dist/reminders/slack-semantic-status-reminder.js"() {
    "use strict";

    init_constants5();
    STATUS_TOOL_NAME = SLACK_SET_STATUS_MCP_TOOL_NAME.toLowerCase();
  }
});
var init_types16 = __esm({
  "../agent/dist/reminders/types.js"() {
    "use strict";
  }
});
var init_reminders = __esm({
  "../agent/dist/reminders/index.js"() {
    "use strict";

    init_apply_reminders();
    init_context_builder();
    init_laziness_prevention_reminder();
    init_parallel_tool_call_reminder();
    init_post_tool_reminders();
    init_slack_semantic_status_reminder();
    init_thinking_nudge_reminder();
    init_types16();
  }
});
var CLASSIFY_AUTO_REVIEW_ACTION_TOOL_NAME;
var init_sand_auto_review_classifier_contract = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-classifier-contract.js"() {
    "use strict";

    CLASSIFY_AUTO_REVIEW_ACTION_TOOL_NAME = "classify_auto_review_action";
  }
});
var init_sand_auto_review_conversation_context = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-conversation-context.js"() {
    "use strict";

    init_agent_v1();
    init_dist12();
    init_simulated_message_prompts();
    init_state();
  }
});
var SAND_AUTO_REVIEW_CLASSIFIER_MAX_ASSISTANT_MESSAGES, SAND_AUTO_REVIEW_CLASSIFIER_MAX_USER_MESSAGES, SAND_AUTO_REVIEW_CLASSIFIER_MAX_QUESTION_RESULTS, SAND_AUTO_REVIEW_CLASSIFIER_MAX_MESSAGE_CHARS, SAND_AUTO_REVIEW_CLASSIFIER_MAX_STRUCTURAL_CONTEXT_CHARS;
var init_sand_auto_review_classifier_context = __esm({
  "../agent/dist/sand-auto-review/sand-auto-review-classifier-context.js"() {
    "use strict";

    init_agent_v1();
    init_dist12();
    init_sand_auto_review_conversation_context();
    init_state();
    SAND_AUTO_REVIEW_CLASSIFIER_MAX_ASSISTANT_MESSAGES = 4;
    SAND_AUTO_REVIEW_CLASSIFIER_MAX_USER_MESSAGES = 2;
    SAND_AUTO_REVIEW_CLASSIFIER_MAX_QUESTION_RESULTS = 2;
    SAND_AUTO_REVIEW_CLASSIFIER_MAX_MESSAGE_CHARS = 4e3;
    SAND_AUTO_REVIEW_CLASSIFIER_MAX_STRUCTURAL_CONTEXT_CHARS = (SAND_AUTO_REVIEW_CLASSIFIER_MAX_USER_MESSAGES + SAND_AUTO_REVIEW_CLASSIFIER_MAX_ASSISTANT_MESSAGES + SAND_AUTO_REVIEW_CLASSIFIER_MAX_QUESTION_RESULTS) * SAND_AUTO_REVIEW_CLASSIFIER_MAX_MESSAGE_CHARS;
  }
});
var SAND_AUTO_REVIEW_BLOCKED_EFFECTS, SAND_AUTO_REVIEW_OUTBOUND_AUTHORIZATIONS, CLASSIFY_SAND_AUTO_REVIEW_ACTION_TOOL, SAND_AUTO_REVIEW_CLASSIFIER_SYSTEM_PROMPT;