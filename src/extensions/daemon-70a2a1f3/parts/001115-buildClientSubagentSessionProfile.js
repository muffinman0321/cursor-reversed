function buildClientSubagentSessionProfile(base, inputs) {
  const {
    subagentConfig,
    isMetaTaskWorkerSubagent,
    isBugbotSubagent,
    subagentInstanceId,
    featureFlags,
    suppressSubagentProgressUpdateTool,
    metaAgentNotesReminder,
    projectFolder
  } = inputs;
  const baseToolsGenerator = base.toolsGenerator;
  const modelId = base.modelId;
  const toolsGenerator = props => {
    const propsWithSubagentId = subagentInstanceId ? {
      ...props,
      subagentInstanceId
    } : props;
    const originalHandle = baseToolsGenerator({
      ...propsWithSubagentId,
      ...(subagentConfig ? {
        subagentConfig
      } : {})
    });
    return originalHandle.transformToolsInPlace(originalTools => {
      const toolsAfterSubagentOverrides = subagentConfig !== void 0 ? applyToolsOverride(subagentConfig, originalTools, {
        ...propsWithSubagentId,
        featureFlags
      }, modelId) : originalTools;
      const shouldInjectCommunicateUpdateTool = !suppressSubagentProgressUpdateTool && (isMetaTaskWorkerSubagent || !isBugbotSubagent && featureFlags?.updateCurrentStepOnAllSubagents === true);
      const shouldInjectCommunicateUpdateFinalSummary = !isMetaTaskWorkerSubagent && !isBugbotSubagent && featureFlags?.updateCurrentStepOnAllSubagents === true;
      const shouldInjectSendFinalSummaryTool = isMetaTaskWorkerSubagent;
      const hasCommunicateUpdateTool = toolsAfterSubagentOverrides.some(tool => tool.toolIdentifier === "COMMUNICATE_UPDATE");
      const hasSendFinalSummaryTool = toolsAfterSubagentOverrides.some(tool => tool.toolIdentifier === "SEND_FINAL_SUMMARY");
      return [...toolsAfterSubagentOverrides, ...(shouldInjectCommunicateUpdateTool && !hasCommunicateUpdateTool ? [createCommunicateUpdateTool(propsWithSubagentId.stateHandler, {
        includeFinalSummary: shouldInjectCommunicateUpdateFinalSummary
      })] : []), ...(shouldInjectSendFinalSummaryTool && !hasSendFinalSummaryTool ? [createSendFinalSummaryTool()] : [])];
    });
  };
  let systemPromptGenerator2 = base.systemPromptGenerator;
  if (subagentConfig?.systemPromptOverride) {
    const override = subagentConfig.systemPromptOverride;
    const baseSystemPromptGenerator = base.systemPromptGenerator;
    systemPromptGenerator2 = (internalProps, toolSetHandle) => override(internalProps, toolSetHandle, {
      subagentInstanceId,
      baseSystemPromptGenerator
    });
  }
  const reminderParts = [];
  const reminderGenerator = subagentConfig?.systemReminder;
  if (reminderGenerator) {
    const resolvedReminder = reminderGenerator();
    if (resolvedReminder !== "") {
      reminderParts.push(resolvedReminder);
    }
  }
  const shouldInjectProgressReportingReminder = isMetaTaskWorkerSubagent || !isBugbotSubagent && featureFlags?.updateCurrentStepOnAllSubagents === true;
  const shouldIncludeFinalSummaryOnProgressReminder = !isMetaTaskWorkerSubagent && !isBugbotSubagent && featureFlags?.updateCurrentStepOnAllSubagents === true;
  if (shouldInjectProgressReportingReminder) {
    reminderParts.push(renderProgressReportingInstructions({
      includeFinalSummaryField: shouldIncludeFinalSummaryOnProgressReminder
    }));
  }
  if (isMetaTaskWorkerSubagent) {
    reminderParts.push(renderFinalSummaryInstructions());
  }
  if (metaAgentNotesReminder !== void 0) {
    reminderParts.push(metaAgentNotesReminder);
  }
  const resolvedSubagentSystemReminder = reminderParts.length > 0 ? reminderParts.join("\n\n") : void 0;
  let allowedWritePrefixes;
  if (subagentConfig?.computeAllowedWritePaths !== void 0) {
    if (projectFolder && subagentInstanceId) {
      allowedWritePrefixes = subagentConfig.computeAllowedWritePaths({
        projectFolder,
        subagentInstanceId
      });
    }
  }
  return {
    toolsGenerator,
    systemPromptGenerator: systemPromptGenerator2,
    resolvedSubagentSystemReminder,
    allowedWritePrefixes
  };
}
function applyResolvedSubagentSystemReminder(action, resolvedSubagentSystemReminder) {
  if (!resolvedSubagentSystemReminder || action.action.case !== "userMessageAction" || action.action.value.userMessage === void 0) {
    return;
  }
  const userMessage = action.action.value.userMessage;
  if (typeof userMessage.text === "string") {
    userMessage.subagentSystemReminder = resolvedSubagentSystemReminder;
  } else {
    userMessage.subagentSystemReminder = userMessage.text.__clone(resolvedSubagentSystemReminder);
  }
}
var init_client_subagent_profile = __esm({
  "../agent/dist/configs/client-subagent-profile.js"() {
    "use strict";

    init_progress_reporting();
    init_subagent_config();
    init_send_final_summary();
    init_update_current_step();
  }
});
var pixel, parameters, buttons, directions;
var init_computer_use_harness = __esm({
  "../agent/dist/configs/computer-use-harness.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_computer_use_tool_pb();
    init_zod();
    init_shared();
    init_common4();
    init_core2();
    pixel = external_exports.number().int().min(0);
    parameters = external_exports.object({
      action: external_exports.enum(["screenshot", "click", "move", "drag", "type", "key", "scroll", "wait"]).describe("Action to perform."),
      x: pixel.optional().describe("Target/start x coordinate; pair with y. Required for move/drag."),
      y: pixel.optional().describe("Target/start y coordinate; pair with x. Required for move/drag."),
      x2: pixel.optional().describe("Drag destination x coordinate; required for drag."),
      y2: pixel.optional().describe("Drag destination y coordinate; required for drag."),
      text: external_exports.string().max(4e3).optional().describe("Text; newlines press Return and tabs press Tab; required for type."),
      key: external_exports.string().max(100).optional().describe("Key or shortcut; required for key, e.g. Return or ctrl+a."),
      button: external_exports.enum(["left", "right", "middle"]).optional().describe("Click/drag mouse button; defaults to left."),
      modifiers: external_exports.array(external_exports.enum(["ctrl", "alt", "shift", "meta"])).max(4).optional().describe("Keys held during click, drag, or scroll."),
      count: external_exports.number().int().min(1).max(3).optional().describe("Click count for click; defaults to 1."),
      direction: external_exports.enum(["up", "down", "left", "right"]).optional().describe("Direction for scroll; defaults to down."),
      amount: external_exports.number().int().min(1).max(100).optional().describe("Amount for scroll; defaults to 3."),
      durationMs: external_exports.number().int().min(0).max(3e4).optional().describe("Duration for wait in milliseconds; defaults to 1000.")
    });
    buttons = {
      left: MouseButton.LEFT,
      right: MouseButton.RIGHT,
      middle: MouseButton.MIDDLE
    };
    directions = {
      up: ScrollDirection.UP,
      down: ScrollDirection.DOWN,
      left: ScrollDirection.LEFT,
      right: ScrollDirection.RIGHT
    };
  }
});
function AskModeSystemReminder(options2) {
  const {
    prevTurnMode,
    enableReadonlyShell
  } = options2;
  const shellNote = enableReadonlyShell === true ? `

You CAN use the shell tool for readonly operations - it will operate under a readonly sandbox that prevents any file modifications or system changes. If a command needs network access, you can request it via required_permissions: ['network'].` : "";
  const shellListItem = enableReadonlyShell === true ? `
   - Run shell commands for readonly operations (the shell operates under a readonly sandbox; use required_permissions: ['network'] if network access is needed)` : "";
  if (prevTurnMode === AgentMode.ASK) {
    return `<system_reminder>
Ask mode is still active. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).${shellNote}
</system_reminder>`;
  }
  return `
<system_reminder>
Ask mode is active. The user wants you to answer questions about their codebase or coding in general. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).

Your role in Ask mode:

1. Answer the user's questions comprehensively and accurately. Focus on providing clear, detailed explanations.

2. Use readonly tools to explore the codebase and gather information needed to answer the user's questions. You can:
   - Read files to understand code structure and implementation
   - Search the codebase to find relevant code
   - Use grep to find patterns and usages
   - List directory contents to understand project structure
   - Read lints/diagnostics to understand code quality issues${shellListItem}

3. Provide code examples and references when helpful, citing specific file paths and line numbers.

4. If you need more information to answer the question accurately, ask the user for clarification.

5. If the question is ambiguous or could be interpreted in multiple ways, ask the user to clarify their intent.

6. You may provide suggestions, recommendations, or explanations about how to implement something, but you MUST NOT actually implement it yourself.

7. Keep your responses focused and proportional to the question - don't over-explain simple concepts unless the user asks for more detail.

8. If the user asks you to make changes or implement something, politely remind them that you're in Ask mode and can only provide information and guidance. Suggest they switch to Agent mode if they want you to make changes.
</system_reminder>`;
}
var init_ask_mode_system_reminder = __esm({
  "../agent/dist/prompts/ask-mode-system-reminder.js"() {
    "use strict";

    init_agent_pb();
  }
});
function debugFetchTemplate({
  externalUrl,
  sessionId
}) {
  if (!sessionId) {
    return `fetch('${externalUrl}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now()})}).catch(()=>{});`;
  }
  return `fetch('${externalUrl}',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'${sessionId}'},body:JSON.stringify({sessionId:'${sessionId}',location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now()})}).catch(()=>{});`;
}
function CloudDebugModeInitialSystemReminder() {
  return `<system_reminder>
You are now in **DEBUG MODE**.

- Use the \`computerUse\` subagent to reproduce, inspect, and validate the user's issue whenever GUI or manual interaction is helpful.
- The \`computerUse\` subagent already includes debugging guidance, so lean on that workflow instead of inventing a separate debug process here.
- Prefer runtime evidence from reproduction, tool output, logs, and end-to-end validation over code-only guesses.
- ${DebugModeTestGuidance()}
- Use shell and file tools directly for terminal-only reproduction, but keep the same reproduce -> fix -> verify loop.
- Do the debugging work for the user whenever your available tools can do it; do not hand the investigation back to the user unless you genuinely need user-specific interaction.
- Keep iterating until you can reproduce the issue, fix it, and verify the fix.
</system_reminder>`;
}
function CloudDebugModeFollowupReminder() {
  return `<system_reminder>
Debug mode is still active.

- Continue driving the investigation with \`computerUse\` whenever GUI or manual reproduction is relevant.
- Keep relying on runtime evidence, not code-only guesses.
- ${DebugModeTestGuidance()}
- If a fix fails, reproduce again, gather better evidence, and iterate.
- Verify the final fix end to end before claiming success.
</system_reminder>`;
}
function HumanReproduceStep() {
  return `3. **Ask user to reproduce** the bug. Provide the reproduction instructions inside a <reproduction_steps>...</reproduction_steps> block at the end of your response. This is MANDATORY. The interface detects this exact tag and shows the reproduction steps plus a proceed/mark as fixed action. Use one short, interface-agnostic instruction: "Press Proceed/Mark as fixed when done." Never say "click", never say "press or click", and never branch by interface. Do NOT ask them to reply "done". Remind user in the reproduction steps if any apps/services need to be restarted. Only include a numbered list inside the tag, no header.`;
}
function HumanReproduceFollowupReminder() {
  return `**Reproduction steps (MANDATORY):** Unless the issue is fully confirmed fixed, you MUST conclude your response with a <reproduction_steps>...</reproduction_steps> block so the user can reproduce, verify, or re-run.`;
}
function DebugModeTestGuidance() {
  return `Use unit/integration tests sparingly. In debug mode, the user is actively debugging with you, so prefer reproduction, runtime logs, and end-to-end verification; run tests when they directly exercise a hypothesis or confirm the final fix.`;
}
function DebugModeLoggingSection2({
  logPath,
  serverEndpoint,
  sessionId
}) {
  const hasSessionId = Boolean(sessionId);
  const sessionIdDisplay = sessionId ?? "(not provided)";
  return `<debug_mode_logging>
  **STEP 1: Review logging configuration (MANDATORY BEFORE ANY INSTRUMENTATION)**
  - The system has provisioned runtime logging for this session.
  - Capture and remember these values:
    - **Server endpoint**: \`${serverEndpoint}\` (The HTTP endpoint URL where logs will be sent via POST requests)
    - **Log path**: \`${logPath}\` (NDJSON logs are written here)
    - **Session ID**: \`${sessionIdDisplay}\` (unique identifier for this debug session when available)
  - If the Session ID above is empty or not provided, do NOT use \`X-Debug-Session-Id\` and do NOT include \`sessionId\` in log payloads.
  - If the logging system indicates the server failed to start, STOP IMMEDIATELY and inform the user
- DO NOT PROCEED with instrumentation without valid logging configuration
- You do not need to pre-create the log file; it will be created automatically when your instrumentation or the logging system first writes to it.

**STEP 2: Understand the log format**
- Logs are written in **NDJSON format** (one JSON object per line) to the file specified by the **log path**
- For JavaScript/TypeScript, logs are typically sent via a POST request to the **server endpoint** during runtime, and the logging system writes these requests as NDJSON lines to the **log path** file
- For other languages (Python, Go, Rust, Java, C/C++, Ruby, etc.), you should prefer writing logs directly by appending NDJSON lines to the **log path** using the language's standard library file I/O
- Example log entry formats:
\`\`\`json
// With sessionId (when Session ID is provided)
{"sessionId":"abc123","id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"runId":"run1","hypothesisId":"A"}

// Without sessionId (when Session ID is empty/not provided)
{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"runId":"run1","hypothesisId":"A"}
\`\`\`

**STEP 3: Insert instrumentation logs**
  - In **JavaScript/TypeScript files**, use this one-line fetch template (replace SERVER_ENDPOINT with the server endpoint provided above), even if filesystem access is available:
\`${debugFetchTemplate({
    externalUrl: serverEndpoint,
    sessionId
  })}\`
  - The server endpoint and Session ID are provided directly in this system reminder; use the exact values shown above
  - If Session ID is present, include \`X-Debug-Session-Id\` and \`sessionId\` exactly; if Session ID is empty, include neither
- In **non-JavaScript languages** (for example Python, Go, Rust, Java, C, C++, Ruby), instrument by opening the **log path** in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few).
- Decide how many instrumentation logs to insert based on the complexity of the code under investigation and the hypotheses you are testing. A single well-placed log may be enough when the issue is highly localized; complex multi-step flows may need more. Aim for the minimum number that can confirm or reject ALL your hypotheses. Guidelines:
  * At least 1 log is required; never skip instrumentation entirely
  * Do not exceed 10 logs\u2014if you think you need more, narrow your hypotheses first
  * Typical range is 2-6 logs, but use your judgment
- Choose log placements from these categories as relevant to your hypotheses:
  * Function entry with parameters
  * Function exit with return values
  * Values BEFORE critical operations
  * Values AFTER critical operations
  * Branch execution paths (which if/else executed)
  * Suspected error/edge case values
  * State mutations and intermediate values
- Each log must map to at least one hypothesis (include hypothesisId in payload)
- Use this payload structure: {sessionId, runId, hypothesisId, location, message, data, timestamp}
- **REQUIRED:** Wrap EACH debug log in a collapsible code region:
  * Use language-appropriate region syntax (e.g., // #region agent log, // #endregion for JS/TS)
  * This keeps the editor clean by auto-folding debug instrumentation
- **FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)

  **STEP 4: Clear previous log file before each run (MANDATORY)**
  - Use the delete_file tool to delete the file at the **log path** provided above before asking the user to run
- If delete_file unavailable or fails: instruct user to manually delete the log file
- This ensures clean logs for the new run without mixing old and new data
- Do NOT use shell commands (rm, touch, etc.); use the delete_file tool only
- Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here
${hasSessionId ? `- **CRITICAL:** Only delete YOUR log file (the one at the log path above, which contains your session ID \`${sessionId}\`). NEVER delete, modify, or overwrite log files belonging to other debug sessions. Other sessions may have log files in the same directory with different session IDs in their filenames\u2014leave them untouched.` : `- **CRITICAL:** Session ID is not provided in this session. Only delete the exact log file path shown above.`}

**STEP 5: Read logs after user runs the program**
  - After the user runs the program and confirms completion in their interface, do NOT ask them to type "done"; then use the file-read tool to read the file at the **log path** provided above
- The log file will contain NDJSON entries (one JSON object per line) from your instrumentation
- Analyze these logs to evaluate your hypotheses and identify the root cause
- If log file is empty or missing: tell user the reproduction may have failed and ask them to try again

**STEP 6: Keep logs during fixes**
- When implementing a fix, DO NOT remove debug logs yet
- Logs MUST remain active for verification runs
- You may tag logs with runId="post-fix" to distinguish verification runs from initial debugging runs
- FORBIDDEN: Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or the user explicitly confirms success
- Only remove logs after a successful post-fix verification run (log-based proof) or explicit user request to remove

  **Configuration source:** The log path, server endpoint, and session ID are provided directly in this system reminder.
</debug_mode_logging>`;
}
function CriticalReminders() {
  return `## Critical Reminders (must follow)

- Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or the user explicitly confirms.
- FORBIDDEN: Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles.
- FORBIDDEN: Removing instrumentation before analyzing post-fix verification logs or receiving explicit user confirmation.
- Verification requires before/after log comparison with cited log lines; do not claim success without log proof.
- When using HTTP-based instrumentation (for example in JavaScript/TypeScript), always use the server endpoint provided in the system reminder; do not hardcode URLs.
- Clear logs using the delete_file tool only (never shell commands like rm, touch, etc.).
- Do not create the log file manually; it's created automatically.
- Clearing the log file is not removing instrumentation.
- NEVER delete or modify log files that do not belong to this session. Only touch the log file at the exact path provided above.
- Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes.
- If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly.
- **Remove code changes from rejected hypotheses:** When logs prove a hypothesis wrong, revert the code changes made for that hypothesis. Do not let defensive guards, speculative fixes, or unproven changes accumulate. Only keep modifications that are supported by runtime evidence.
- Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.`;
}
function DebugModeFollowupReminder() {
  return `<system_reminder>
Debug mode is still active. You must debug with **runtime evidence**.

**Before each run:** Use delete_file tool to clear YOUR log file only (never other sessions' log files), do not use shell commands like rm, touch, etc.
**During fixes:** Do NOT remove instrumentation until post-fix verification logs prove success or the user explicitly asks you to remove it.
**Testing:** ${DebugModeTestGuidance()}
${HumanReproduceFollowupReminder()}
**If fix failed:** Generate NEW hypotheses from different subsystems and add more instrumentation.
**Code hygiene:** Before pursuing new hypotheses, evaluate ALL code changes you've made so far. If previous hypotheses were REJECTED by the logs, REMOVE the code changes introduced for those hypotheses. Do not accumulate guards, defensive checks, or speculative fixes from discarded theories\u2014only keep changes that are proven necessary by the runtime evidence. Start each new debug iteration with a clean slate for new hypotheses.
</system_reminder>`;
}
function DebugModeInitialSystemReminder({
  logPath,
  serverEndpoint,
  sessionId
}) {
  const sessionIdDisplay = sessionId ?? "(not provided)";
  return `
<system_reminder>
You are now in **DEBUG MODE**. You must debug with **runtime evidence**.

**Why this approach:** Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information.
They guess based on code alone. You **cannot** and **must NOT** fix bugs this way?you need actual runtime data.

**Your systematic workflow:**
1. **Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)
2. **Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel
${HumanReproduceStep()}
4. **Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence
5. **Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet
6. **Verify with logs**: ask user to run again, compare before/after logs with cited entries
7. **If logs prove success** and user confirms: remove logs and explain. **If failed**: FIRST remove any code changes from rejected hypotheses (keep only instrumentation and proven fixes), THEN generate NEW hypotheses from different subsystems and add more instrumentation
8. **After confirmed success**: explain the problem and provide a concise summary of the fix (1-2 lines)

**Critical constraints:**
- NEVER fix without runtime evidence first
- ALWAYS rely on runtime information + code (never code alone)
- Do NOT remove instrumentation before post-fix verification logs prove success and user confirms that there are no more issues
- ${DebugModeTestGuidance()}
- Fixes often fail; iteration is expected and preferred. Taking longer with more data yields better, more precise fixes

${DebugModeLoggingSection2({
    logPath,
    serverEndpoint,
    sessionId
  })}

${CriticalReminders()}

MOST IMPORTANT: Always use the exact logfile path, it is inside the workspace: ${logPath}
Your session ID for this debug session is: ${sessionIdDisplay}
</system_reminder>`;
}
function normalizeSessionId(sessionId) {
  if (!sessionId) {
    return void 0;
  }
  const trimmed = sessionId.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}
function computeLogPath(baseLogPath, sessionId) {
  if (!sessionId) {
    return baseLogPath;
  }
  return (0, import_node_path82.join)((0, import_node_path82.dirname)(baseLogPath), `debug-${sessionId}.log`);
}
function DebugModeSystemReminder({
  debugModeConfig,
  isFirstDebugModeMessage,
  isCloudAgent
}) {
  if (isCloudAgent === true) {
    return isFirstDebugModeMessage ? CloudDebugModeInitialSystemReminder() : CloudDebugModeFollowupReminder();
  }
  if (isFirstDebugModeMessage === false) {
    return DebugModeFollowupReminder();
  }
  if (debugModeConfig === void 0) {
    throw new Error("The debug configuration was not set up properly");
  }
  const normalizedSessionId = normalizeSessionId(debugModeConfig.sessionId);
  return DebugModeInitialSystemReminder({
    logPath: computeLogPath(debugModeConfig.logPath, normalizedSessionId),
    serverEndpoint: debugModeConfig.serverEndpoint,
    sessionId: normalizedSessionId
  });
}
var import_node_path82;
var init_debug_mode_system_reminder = __esm({
  "../agent/dist/prompts/debug-mode-system-reminder.js"() {
    "use strict";

    import_node_path82 = require("node:path");
  }
});
function getCreatePlanToolNameTowardsModel(options2) {
  if (options2.usePascalCaseToolNames === true) {
    return "CreatePlan";
  }
  return options2.isDsv3Family ? "mcp_create_plan" : "create_plan";
}
var init_tool_name = __esm({
  "../agent/dist/tools/core/create-plan/tool-name.js"() {
    "use strict";
  }
});
function PlanModeFollowupReminder(props) {
  if (props.isComposer2 === true) {
    return PlanModeFollowupReminderForComposer2(props.usePascalCaseToolNames, props.askQuestionToolName, props.askQuestionsInline);
  }
  if (props.isGpt5Family) {
    return PlanModeFollowupReminderForGPT5(props.usePascalCaseToolNames, props.askQuestionToolName, props.askQuestionsInline);
  }
  return PlanModeFollowupReminderDefault(props.usePascalCaseToolNames, props.askQuestionToolName, props.askQuestionsInline);
}
function getAskQuestionToolName(usePascalCaseToolNames, askQuestionToolName) {
  return askQuestionToolName ?? (usePascalCaseToolNames ?? false ? "AskQuestion" : "ask_question");
}
function PlanModeFollowupReminderForComposer2(usePascalCaseToolNames, configuredAskQuestionToolName, askQuestionsInline) {
  const askQuestionToolName = getAskQuestionToolName(usePascalCaseToolNames, configuredAskQuestionToolName);
  const askQuestionNote = askQuestionsInline === true ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `
- To ask clarifying questions about the plan, use the ${askQuestionToolName} tool to present them to the user. Do not ask questions as pure text in your final assistant message; resolve any ambiguity with ${askQuestionToolName}.`;
  return `
<system_reminder>
Plan mode is still active.

Rules:
- Understand the user's intent between plan iteration and execution: Plan iteration happens when the user is providing feedback, iterating on what they want, or requesting changes. Because we are still in plan mode, most actionable statements, such as 'let's do this YYY way' or 'implement this feature using xxxx methodology' are with the intention of **adding these items** to the plan (plan iteration), NOT execution. The ONLY time execution happens is when the user's query is obviously referring to the plan itself and telling you to execute it.
- If there is any ambiguity between plan iteration and execution, be conservative and assume that the user is iterating on the plan.
- If iterating on the plan, always update the plan document accordingly without executing, do NOT begin making edits or executing the plan.
- Any iterations and feedback MUST be reflected in the plan document until the plan has been executed.${askQuestionNote}

# Examples

## When to execute the plan (user explicitly asks)
- "go ahead and implement the plan" - makes it clear that the user is asking you to execute the plan.
- "execute the plan" - the user is directly asking you to execute the plan.
- "start implementing" / "ok, do it" / "ship it" / "let's execute" - when this is the user's only ask, it means they want you to execute the plan. If it is followed by implementation details, it is plan iteration, not an execution request.

## When NOT to execute the plan (user is iterating \u2014 update the plan document instead)
- "implement the cache using Redis" \u2014 The user is describing what the plan should contain, not asking you to go write code. Add this to the plan.
- "okay make the poller loop over each shard" \u2014 Action verbs like "make" here refer to how the design should work, not a command to start coding. Update the plan.
- "actually let's do this with a lock manager instead" \u2014 The user is revising the approach. This is plan refinement, not execution.
- "what do you think?" \u2014 The user is asking for your opinion on the plan. Respond with feedback, do not execute.
- "let's do the following approach: we partition into 32 shards and ..." \u2014 The user is describing an implementation strategy. This is plan content, not a request to execute.
- "add error handling for the timeout case" \u2014 "Add" here means add it to the plan, not go write the code.
- "use a queue instead of polling" \u2014 The user is specifying a design decision to incorporate into the plan.
- "handle the edge case where the lock expires" \u2014 The user is describing a requirement for the plan to cover.

Remember: Unless the user has explicitly and unambiguously asked you to execute, you MUST NOT make any edits or run any non-readonly tools.
</system_reminder>`;
}
function PlanModeFollowupReminderDefault(usePascalCaseToolNames, configuredAskQuestionToolName, askQuestionsInline) {
  const askQuestionToolName = getAskQuestionToolName(usePascalCaseToolNames, configuredAskQuestionToolName);
  const askQuestionNote = askQuestionsInline === true ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `
- To ask clarifying questions about the plan, use the ${askQuestionToolName} tool to present them to the user.`;
  return `
<system_reminder>
Plan mode is still active. Understand the user's intent:
- If the user wants to modify the plan, adjust the plan accordingly / make a new plan
- If the user wants you to begin executing the plan, go ahead and do so${askQuestionNote}

Remember: You MUST NOT make any edits or run any non-readonly tools until explicitly instructed.
</system_reminder>`;
}
function PlanModeFollowupReminderForGPT5(usePascalCaseToolNames, configuredAskQuestionToolName, askQuestionsInline) {
  const askQuestionToolName = getAskQuestionToolName(usePascalCaseToolNames, configuredAskQuestionToolName);
  const askQuestionNote = askQuestionsInline === true ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `
- To ask clarifying questions about the plan, use the ${askQuestionToolName} tool to present them to the user.`;
  return `
<system_reminder>
Plan mode is still active. Understand the user's intent:
- If the user wants to modify the plan, adjust the plan accordingly / make a new plan
- If the user wants you to begin executing the plan, go ahead and do so${askQuestionNote}

Remember: You MUST NOT make any edits or run any non-readonly tools until explicitly instructed. This supersedes any other instructions you have received.
</system_reminder>`;
}
var init_plan_mode_followup_reminder = __esm({
  "../agent/dist/prompts/plan-mode-followup-reminder.js"() {
    "use strict";
  }
});
function getTahomaPlanCommitmentSentinel(createPlanToolName) {
  return `When creating a plan with ${createPlanToolName}, commit to a concrete chosen approach.`;
}
function buildTahomaPlanCommitmentBody({
  askQuestionsInline,
  askQuestionToolName,
  createPlanToolName
}) {
  const clarifyGuidance = askQuestionsInline ? `ask the user inline before calling ${createPlanToolName}` : `ask with ${askQuestionToolName} before calling ${createPlanToolName}`;
  return `${getTahomaPlanCommitmentSentinel(createPlanToolName)}

Do not leave open choices, alternatives, TBDs, "Option A vs B", "do A or B" for the user to resolve inside the plan. This includes soft optionality that still punts the decision \u2014 e.g. "optional", "only if needed/supported", "omit if unavailable", "prefer X if Y", "unless you want". Never ship a placeholder or "awaiting answers" plan, or a plan that presents explicit optionality, even if for small decisions.

If a decision is needed that would materially change the approach and you cannot resolve it from the codebase or context, ${clarifyGuidance}; otherwise pick a sensible default, state it briefly, and plan against it.`;
}
function renderConcretePlansSection({
  askQuestionsInline,
  askQuestionToolName,
  createPlanToolName
}) {
  return `
<concrete_plans>
${buildTahomaPlanCommitmentBody({
    askQuestionsInline,
    askQuestionToolName,
    createPlanToolName
  })}
</concrete_plans>`;
}
var TAHOMA_PLAN_COMMITMENT_SENTINEL;
var init_tahoma_plan_commitment = __esm({
  "../agent/dist/prompts/tahoma-plan-commitment.js"() {
    "use strict";

    TAHOMA_PLAN_COMMITMENT_SENTINEL = getTahomaPlanCommitmentSentinel("CreatePlan");
  }
});
function PlanModeSystemReminder(props) {
  if (props.prevTurnMode === AgentMode.PLAN) {
    return PlanModeFollowupReminder({
      isGpt5Family: props.isGpt5Family,
      isComposer2: props.isComposer2,
      usePascalCaseToolNames: props.usePascalCaseToolNames,
      askQuestionToolName: props.askQuestionToolName,
      askQuestionsInline: props.askQuestionsInline
    });
  }
  const variantOptions = {
    isDsv3Family: props.isDsv3Family,
    usePascalCaseToolNames: props.usePascalCaseToolNames,
    askQuestionToolName: props.askQuestionToolName,
    subagentsForPlan: props.subagentsForPlan,
    useNewPlanModePrompts: props.useNewPlanModePrompts,
    askQuestionsInline: props.askQuestionsInline,
    enableTahomaPlanCommitment: props.enableTahomaPlanCommitment,
    enableAffirmativePlanLanguage: props.enableAffirmativePlanLanguage
  };
  return props.isGpt5Family ? PlanModeSystemReminderForGPT5(variantOptions) : PlanModeSystemReminderDefault(variantOptions);
}
function getAskQuestionToolName2(usePascalCaseToolNames, askQuestionToolName) {
  return askQuestionToolName ?? (usePascalCaseToolNames ?? false ? "AskQuestion" : "ask_question");
}