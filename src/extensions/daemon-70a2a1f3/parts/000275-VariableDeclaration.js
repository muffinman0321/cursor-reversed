var init_beforePromptSubmitResponse = __esm({
  "../hooks/dist/validators/beforePromptSubmitResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateBeforePromptSubmitResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value.continue !== void 0 && typeof value.continue !== "boolean") {
        errors.push("continue must be a boolean if provided");
      }
      if (value.user_message !== void 0 && typeof value.user_message !== "string") {
        errors.push("user_message must be a string if provided");
      }
      if (value.additional_context !== void 0 && !isString(value.additional_context)) {
        errors.push("additional_context must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateBeforeReadFileResponse;
var init_beforeReadFileResponse = __esm({
  "../hooks/dist/validators/beforeReadFileResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateBeforeReadFileResponse = value => {
      const errors = [];
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      if (value.permission !== void 0) {
        const validPermissions = ["allow", "deny"];
        if (!validPermissions.includes(value.permission)) {
          errors.push(`Invalid permission value. Expected one of: ${validPermissions.join(", ")}, or undefined`);
        }
      }
      if (value.user_message !== void 0 && typeof value.user_message !== "string") {
        errors.push("user_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateBeforeTabFileReadResponse;
var init_beforeTabFileReadResponse = __esm({
  "../hooks/dist/validators/beforeTabFileReadResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateBeforeTabFileReadResponse = value => {
      const errors = [];
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      if (value.permission !== void 0) {
        const validPermissions = ["allow", "deny"];
        if (!validPermissions.includes(value.permission)) {
          errors.push(`Invalid permission value. Expected one of: ${validPermissions.join(", ")}, or undefined`);
        }
      }
      if (value.user_message !== void 0 && typeof value.user_message !== "string") {
        errors.push("user_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validatePostToolUseFailureResponse;
var init_postToolUseFailureResponse = __esm({
  "../hooks/dist/validators/postToolUseFailureResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validatePostToolUseFailureResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      validateOptionalString(value.additional_context, "additional_context", errors);
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validatePostToolUseResponse;
var init_postToolUseResponse = __esm({
  "../hooks/dist/validators/postToolUseResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validatePostToolUseResponse = value => {
      const errors = [];
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      validateOptionalString(value.additional_context, "additional_context", errors);
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var isString2, validatePreCompactResponse;
var init_preCompactResponse = __esm({
  "../hooks/dist/validators/preCompactResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    isString2 = value => typeof value === "string";
    validatePreCompactResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      if (value === void 0 || value === null || Object.keys(value).length === 0) {
        return createValidationResult(true, []);
      }
      const errors = [];
      if (!isObject(value)) {
        errors.push("PreCompact response must be an object");
        return createValidationResult(false, errors);
      }
      const response = value;
      if (response.user_message !== void 0 && !isString2(response.user_message)) {
        errors.push("user_message must be a string");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validatePreToolUseResponse;
var init_preToolUseResponse = __esm({
  "../hooks/dist/validators/preToolUseResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validatePreToolUseResponse = value => {
      const errors = [];
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      if (value.permission !== void 0) {
        const validPermissions = ["allow", "deny", "ask"];
        if (!validPermissions.includes(value.permission)) {
          errors.push(`Invalid permission value. Expected one of: ${validPermissions.join(", ")}, or undefined`);
        }
      }
      if (value.user_message !== void 0 && typeof value.user_message !== "string") {
        errors.push("Invalid user_message value. Expected a string if provided");
      }
      if (value.agent_message !== void 0 && typeof value.agent_message !== "string") {
        errors.push("Invalid agent_message value. Expected a string if provided");
      }
      if (value.updated_input !== void 0) {
        if (typeof value.updated_input !== "object" || value.updated_input === null || Array.isArray(value.updated_input)) {
          errors.push("Invalid updated_input value. Expected a plain object if provided");
        }
      }
      validateOptionalString(value.additional_context, "additional_context", errors);
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateSessionEndResponse;
var init_sessionEndResponse = __esm({
  "../hooks/dist/validators/sessionEndResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateSessionEndResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return createValidationResult(true, []);
    };
  }
});
var validateSessionStartResponse;
var init_sessionStartResponse = __esm({
  "../hooks/dist/validators/sessionStartResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateSessionStartResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value.env !== void 0) {
        if (!isObject(value.env)) {
          errors.push("env must be an object if provided");
        } else {
          for (const [key, val] of Object.entries(value.env)) {
            if (!isString(key)) {
              errors.push(`env key "${key}" must be a string`);
            }
            if (!isString(val)) {
              errors.push(`env value for "${key}" must be a string`);
            }
          }
        }
      }
      if (value.additional_context !== void 0 && !isString(value.additional_context)) {
        errors.push("additional_context must be a string if provided");
      }
      if (value.continue !== void 0 && typeof value.continue !== "boolean") {
        errors.push("continue must be a boolean if provided");
      }
      if (value.user_message !== void 0 && !isString(value.user_message)) {
        errors.push("user_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateStopResponse;
var init_stopResponse = __esm({
  "../hooks/dist/validators/stopResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateStopResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value.followup_message !== void 0 && typeof value.followup_message !== "string") {
        errors.push("followup_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateSubagentStartResponse;
var init_subagentStartResponse = __esm({
  "../hooks/dist/validators/subagentStartResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateSubagentStartResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      const response = value;
      if (response.permission !== void 0) {
        const validPermissions = ["allow", "deny", "ask"];
        if (!validPermissions.includes(response.permission)) {
          errors.push(`Invalid permission value. Expected one of: ${validPermissions.join(", ")}, or undefined`);
        }
      }
      if (response.user_message !== void 0 && !isString(response.user_message)) {
        errors.push("user_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateSubagentStopResponse;
var init_subagentStopResponse = __esm({
  "../hooks/dist/validators/subagentStopResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateSubagentStopResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value !== void 0 && typeof value === "object" && value !== null && value.followup_message !== void 0 && typeof value.followup_message !== "string") {
        errors.push("followup_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var validateWorkspaceOpenResponse;
var init_workspaceOpenResponse = __esm({
  "../hooks/dist/validators/workspaceOpenResponse.js"() {
    "use strict";

    init_base();
    init_baseHookResponse();
    validateWorkspaceOpenResponse = value => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value.pluginPaths !== void 0) {
        if (!Array.isArray(value.pluginPaths)) {
          errors.push("pluginPaths must be an array of strings if provided");
        } else {
          value.pluginPaths.forEach((entry, index) => {
            if (!isString(entry)) {
              errors.push(`pluginPaths[${index}] must be a string`);
              return;
            }
            if (entry.trim().length === 0) {
              errors.push(`pluginPaths[${index}] must be a non-empty string`);
            }
          });
        }
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
function toBaseHookModelFields(context2) {
  const modelId = context2.modelId;
  const modelParams = context2.modelParams;
  return {
    ...(modelId !== void 0 && {
      model_id: modelId
    }),
    ...(modelParams !== void 0 && modelParams.length > 0 ? {
      model_params: modelParams.map(param => ({
        id: param.id,
        value: param.value
      }))
    } : {})
  };
}
function isPromptHook(hook) {
  return hook.type === "prompt";
}
function isCommandHook(hook) {
  return hook.type === "command" || hook.type === void 0;
}
function isWorkspaceLifecycleStep(step) {
  return WORKSPACE_LIFECYCLE_STEPS.includes(step);
}
function mergePermission(existing, incoming) {
  if (existing === "deny" || incoming === "deny") {
    return "deny";
  }
  if (existing === "ask" || incoming === "ask") {
    return "ask";
  }
  if (existing === "allow" || incoming === "allow") {
    return "allow";
  }
  return void 0;
}
function concatenateMessages(existing, incoming) {
  const parts = [];
  if (existing?.trim()) {
    parts.push(existing.trim());
  }
  if (incoming?.trim()) {
    parts.push(incoming.trim());
  }
  return parts.length > 0 ? parts.join("\n\n---\n\n") : void 0;
}
function mergeEnvObjects(existing, incoming) {
  if (!existing && !incoming) {
    return void 0;
  }
  return {
    ...(existing || {}),
    ...(incoming || {})
  };
}
function mergeHookResponses(step, responses) {
  if (responses.length === 0) {
    return void 0;
  }
  if (responses.length === 1) {
    return responses[0];
  }
  const isPermissionHook2 = PERMISSION_HOOK_STEPS.includes(step);
  const isSessionStartHook = step === HookStep.sessionStart;
  const isWorkspaceOpenHook = step === HookStep.workspaceOpen;
  const isAdditionalContextHook = HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT.has(step);
  const merged = {};
  for (const response of responses) {
    const responseObj = response;
    for (const [key, value] of Object.entries(responseObj)) {
      if (value === void 0) {
        continue;
      }
      if (isWorkspaceOpenHook && key === "pluginPaths" && Array.isArray(value)) {
        const existing = merged[key] ?? [];
        const seen = new Set(existing);
        const next = [...existing];
        for (const entry of value) {
          if (typeof entry === "string" && !seen.has(entry)) {
            seen.add(entry);
            next.push(entry);
          }
        }
        merged[key] = next;
        continue;
      }
      if (key === "permission" && isPermissionHook2) {
        merged[key] = mergePermission(merged[key], value);
        continue;
      }
      if (key === "user_message" || key === "agent_message") {
        merged[key] = concatenateMessages(merged[key], value);
        continue;
      }
      if (isAdditionalContextHook && key === "additional_context" && typeof value === "string") {
        merged[key] = concatenateMessages(merged[key], value);
        continue;
      }
      if (key === "continue" && typeof value === "boolean") {
        if (merged[key] === void 0) {
          merged[key] = value;
        } else {
          merged[key] = merged[key] && value;
        }
        continue;
      }
      if (isSessionStartHook) {
        if (key === "env" && typeof value === "object" && value !== null) {
          merged[key] = mergeEnvObjects(merged[key], value);
          continue;
        }
      }
      merged[key] = value;
    }
  }
  return merged;
}
function isPermissionHook(step) {
  return PERMISSION_HOOK_STEPS.includes(step);
}
function getInvalidHookOutputBlockDecision({
  step,
  command,
  failClosed,
  kind
}) {
  const permissionHook = isPermissionHook(step);
  if (!failClosed && !permissionHook) {
    return {
      shouldNotifyUser: false
    };
  }
  const invalidOutputReason = kind === "invalid_json" ? `Hook "${command}" returned invalid JSON.` : `Hook "${command}" returned invalid response.`;
  const reason = failClosed ? `Tool blocked because this hook is configured to fail closed (block when it fails). ${invalidOutputReason}` : kind === "invalid_json" ? `Hook "${command}" returned invalid JSON. The command was blocked for safety.` : `Hook "${command}" returned an invalid response for this hook step. The command was blocked for safety.`;
  const blockResponse = createBlockResponse(step, reason);
  return {
    blockResponse,
    cause: failClosed ? "script_fail_closed" : "permission_hook_invalid_output",
    reason,
    shouldNotifyUser: permissionHook && !failClosed
  };
}
function getBlockReason(stdout, stderr, command) {
  const trimmedStdout = stdout.trim();
  const trimmedStderr = stderr.trim();
  if (trimmedStdout) {
    return trimmedStdout;
  }
  if (trimmedStderr) {
    return `Hook blocked with message: ${trimmedStderr}`;
  }
  return `Hook "${command}" blocked this action (exit code 2) but provided no reason.`;
}
function createBlockResponse(step, reason) {
  if (isPermissionHook(step)) {
    return {
      permission: "deny",
      user_message: reason
    };
  }
  if (step === HookStep.beforeSubmitPrompt) {
    return {
      continue: false,
      user_message: reason
    };
  }
  if (step === HookStep.sessionStart) {
    return {
      continue: false,
      user_message: reason
    };
  }
  if (step === HookStep.stop) {
    return {};
  }
  return void 0;
}
function createAllowResponse(step) {
  if (isPermissionHook(step)) {
    return {
      permission: "allow"
    };
  }
  if (step === HookStep.beforeSubmitPrompt) {
    return {
      continue: true
    };
  }
  if (step === HookStep.sessionStart) {
    return {
      continue: true
    };
  }
  if (step === HookStep.stop) {
    return {};
  }
  return void 0;
}
function tryParseJson(text4) {
  try {
    return {
      value: JSON.parse(text4)
    };
  } catch {
    return void 0;
  }
}
function parseHookStdoutJson(stdout) {
  const trimmed = stdout.trim();
  if (trimmed.length === 0) {
    return void 0;
  }
  const direct = tryParseJson(trimmed);
  if (direct !== void 0) {
    return direct.value;
  }
  if (!trimmed.endsWith("}")) {
    return void 0;
  }
  for (let i = trimmed.length - 1; i >= 0; i--) {
    if (trimmed[i] !== "{") {
      continue;
    }
    const parsed = tryParseJson(trimmed.slice(i));
    if (parsed !== void 0) {
      return parsed.value;
    }
  }
  return void 0;
}
var HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT, DEFAULT_HOOK_TIMEOUT_SECONDS, DEFAULT_STOP_HOOK_LOOP_LIMIT, HOOK_BLOCK_EXIT_CODE, HookResponseValidatorMap, validateAndParseHookResponse, PERMISSION_HOOK_STEPS, WORKSPACE_LIFECYCLE_STEPS;
var init_types3 = __esm({
  "../hooks/dist/types.js"() {
    "use strict";

    init_hook_step();
    init_normalize();
    init_afterAgentResponseResponse();
    init_afterAgentThoughtResponse();
    init_afterEditFileResponse();
    init_afterMCPExecutionResponse();
    init_afterShellExecutionResponse();
    init_afterTabFileEditResponse();
    init_beforeCommandExecutionHookResponse();
    init_beforePromptSubmitResponse();
    init_beforeReadFileResponse();
    init_beforeTabFileReadResponse();
    init_postToolUseFailureResponse();
    init_postToolUseResponse();
    init_preCompactResponse();
    init_preToolUseResponse();
    init_sessionEndResponse();
    init_sessionStartResponse();
    init_stopResponse();
    init_subagentStartResponse();
    init_subagentStopResponse();
    init_workspaceOpenResponse();
    init_hook_step();
    HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT = new Set([HookStep.sessionStart, HookStep.beforeSubmitPrompt, HookStep.preToolUse, HookStep.postToolUse, HookStep.postToolUseFailure]);
    DEFAULT_HOOK_TIMEOUT_SECONDS = 60;
    DEFAULT_STOP_HOOK_LOOP_LIMIT = 5;
    HOOK_BLOCK_EXIT_CODE = 2;
    HookResponseValidatorMap = {
      [HookStep.beforeShellExecution]: validateBeforeCommandExecutionHookResponse,
      [HookStep.beforeMCPExecution]: validateBeforeCommandExecutionHookResponse,
      [HookStep.afterShellExecution]: validateAfterShellExecutionResponse,
      [HookStep.afterMCPExecution]: validateAfterMCPExecutionResponse,
      [HookStep.beforeReadFile]: validateBeforeReadFileResponse,
      [HookStep.afterFileEdit]: validateAfterEditFileResponse,
      [HookStep.beforeTabFileRead]: validateBeforeTabFileReadResponse,
      [HookStep.afterTabFileEdit]: validateAfterTabFileEditResponse,
      [HookStep.beforeSubmitPrompt]: validateBeforePromptSubmitResponse,
      [HookStep.stop]: validateStopResponse,
      [HookStep.afterAgentResponse]: validateAfterAgentResponseResponse,
      [HookStep.afterAgentThought]: validateAfterAgentThoughtResponse,
      [HookStep.sessionStart]: validateSessionStartResponse,
      [HookStep.sessionEnd]: validateSessionEndResponse,
      [HookStep.preCompact]: validatePreCompactResponse,
      [HookStep.subagentStart]: validateSubagentStartResponse,
      [HookStep.subagentStop]: validateSubagentStopResponse,
      [HookStep.preToolUse]: validatePreToolUseResponse,
      [HookStep.postToolUse]: validatePostToolUseResponse,
      [HookStep.postToolUseFailure]: validatePostToolUseFailureResponse,
      [HookStep.workspaceOpen]: validateWorkspaceOpenResponse
    };
    validateAndParseHookResponse = (hookStep, response, options2) => {
      const normalizedResponse = normalizeHookResponse(hookStep, response, options2);
      const validator2 = HookResponseValidatorMap[hookStep];
      const validation = validator2(normalizedResponse);
      if (validation.isValid) {
        return {
          success: true,
          data: normalizedResponse
        };
      } else {
        return {
          success: false,
          errors: validation.errors
        };
      }
    };
    PERMISSION_HOOK_STEPS = [HookStep.beforeShellExecution, HookStep.beforeMCPExecution, HookStep.beforeReadFile, HookStep.beforeTabFileRead, HookStep.subagentStart, HookStep.preToolUse];
    WORKSPACE_LIFECYCLE_STEPS = [HookStep.workspaceOpen];
  }
});
function isClaudeNestedHookSpecificOutputCompatibilityEnabled(options2) {
  return options2?.enableClaudeNestedHookSpecificOutputCompatibility ?? false;
}
function isObject2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function getHookSpecificOutput(raw) {
  if (!isObject2(raw)) {
    return void 0;
  }
  const hookSpecificOutput = raw.hookSpecificOutput;
  return isObject2(hookSpecificOutput) ? hookSpecificOutput : void 0;
}
function isUsableHookSpecificOutputForStep(hookSpecificOutput, expectedHookEventName) {
  if (!hookSpecificOutput) {
    return false;
  }
  const declaredName = hookSpecificOutput.hookEventName;
  if (declaredName === void 0 || declaredName === "") {
    return true;
  }
  return declaredName === expectedHookEventName;
}
function normalizePreToolUseResponseInternal(raw, options2) {
  if (!isObject2(raw)) {
    return raw;
  }
  const response = raw;
  if (response.permission !== void 0 || response.user_message !== void 0 || response.agent_message !== void 0 || response.updated_input !== void 0) {
    return response;
  }
  if (!isClaudeNestedHookSpecificOutputCompatibilityEnabled(options2)) {
    return response;
  }
  const hookSpecificOutput = getHookSpecificOutput(raw);
  if (!isUsableHookSpecificOutputForStep(hookSpecificOutput, "PreToolUse")) {
    return response;
  }
  const normalized = {
    ...response
  };
  let didNormalize = false;
  if (hookSpecificOutput.permissionDecision !== void 0) {
    normalized.permission = hookSpecificOutput.permissionDecision;
    didNormalize = true;
  }
  if (typeof hookSpecificOutput.permissionDecisionReason === "string") {
    normalized.user_message = hookSpecificOutput.permissionDecisionReason;
    didNormalize = true;
  }
  if (isObject2(hookSpecificOutput.updatedInput)) {
    normalized.updated_input = hookSpecificOutput.updatedInput;
    didNormalize = true;
  }
  return didNormalize ? normalized : response;
}
function getTopLevelAdditionalContext(raw) {
  return typeof raw.additionalContext === "string" ? raw.additionalContext : void 0;
}
function getNestedAdditionalContext(step, raw, options2) {
  if (!isClaudeNestedHookSpecificOutputCompatibilityEnabled(options2)) {
    return void 0;
  }
  const expectedHookEventName = CURSOR_STEP_TO_CLAUDE_EVENT[step];
  if (expectedHookEventName === void 0) {
    return void 0;
  }
  const hookSpecificOutput = getHookSpecificOutput(raw);
  if (!isUsableHookSpecificOutputForStep(hookSpecificOutput, expectedHookEventName)) {
    return void 0;
  }
  return typeof hookSpecificOutput.additionalContext === "string" ? hookSpecificOutput.additionalContext : void 0;
}
function normalizeAdditionalContextForStep(step, raw, response, options2) {
  if (!HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT.has(step) || !isObject2(response) || response.additional_context !== void 0) {
    return response;
  }
  const additionalContext = isObject2(raw) ? getTopLevelAdditionalContext(raw) ?? getNestedAdditionalContext(step, raw, options2) : void 0;
  if (additionalContext === void 0) {
    return response;
  }
  return {
    ...response,
    additional_context: additionalContext
  };
}
function normalizeStopResponseInternal(raw, options2, expectedHookEventName) {
  if (!isObject2(raw)) {
    return raw;
  }
  const response = raw;
  if (response.followup_message !== void 0) {
    return response;
  }
  if (response.decision === "block" && typeof response.reason === "string" && response.reason.trim().length > 0) {
    return {
      ...response,
      followup_message: response.reason.trim()
    };
  }
  if (!isClaudeNestedHookSpecificOutputCompatibilityEnabled(options2)) {
    return response;
  }
  const hookSpecificOutput = getHookSpecificOutput(raw);
  const usableHookSpecificOutput = isUsableHookSpecificOutputForStep(hookSpecificOutput, expectedHookEventName) ? hookSpecificOutput : void 0;
  const candidate = usableHookSpecificOutput !== void 0 ? {
    ...response,
    ...usableHookSpecificOutput
  } : response;
  if (candidate.decision === "block" && typeof candidate.reason === "string" && candidate.reason.trim().length > 0) {
    return {
      ...candidate,
      followup_message: candidate.reason.trim()
    };
  }
  return response;
}
function normalizeHookResponse(step, raw, options2) {
  let normalized;
  if (step === HookStep.preToolUse) {
    normalized = normalizePreToolUseResponseInternal(raw, options2);
  } else if (step === HookStep.stop) {
    normalized = normalizeStopResponseInternal(raw, options2, "Stop");
  } else if (step === HookStep.subagentStop) {
    normalized = normalizeStopResponseInternal(raw, options2, "SubagentStop");
  } else {
    normalized = raw;
  }
  return normalizeAdditionalContextForStep(step, raw, normalized, options2);
}
var init_normalize = __esm({
  "../hooks/dist/normalize.js"() {
    "use strict";

    init_claude_code_types();
    init_hook_step();
    init_types3();
  }
});
function sanitizeSystemReminderContent(content) {
  return content.replace(SYSTEM_REMINDER_TAG_PATTERN, (_match, slash) => `<${slash}system_reminder_>`);
}
var SYSTEM_REMINDER_TAG_PATTERN;
var init_sanitize_system_reminder = __esm({
  "../hooks/dist/sanitize-system-reminder.js"() {
    "use strict";

    SYSTEM_REMINDER_TAG_PATTERN = /<(\/?)system_reminder>/gi;
  }
});
function buildWindowsHookPipelineCommand(tempPayloadPath, command) {
  const escapedTempPath = tempPayloadPath.replace(/'/g, "''");
  const invokedCommand = ensureCallOperatorForQuotedPath(command);
  return `$OutputEncoding = [System.Text.Encoding]::UTF8; Get-Content -LiteralPath '${escapedTempPath}' -Raw | & { $input | ${invokedCommand} }`;
}
function parseWindowsHookProgramToken(command) {
  let index = 0;
  while (index < command.length && /\s/.test(command.charAt(index))) {
    index++;
  }
  if (command.charAt(index) === "&") {
    index++;
    while (index < command.length && /\s/.test(command.charAt(index))) {
      index++;
    }
  }
  const prefix = command.slice(0, index);
  const firstChar = command.charAt(index);
  if (firstChar === "'" || firstChar === '"') {
    let closing = command.indexOf(firstChar, index + 1);
    while (firstChar === "'" && closing !== -1 && command.charAt(closing + 1) === "'") {
      closing = command.indexOf("'", closing + 2);
    }
    if (closing === -1) {
      return void 0;
    }
    return {
      prefix,
      quote: firstChar,
      rawPath: command.slice(index + 1, closing),
      rest: command.slice(closing + 1)
    };
  }
  const bareMatch = /^\S+/.exec(command.slice(index));
  if (!bareMatch) {
    return void 0;
  }
  return {
    prefix,
    quote: "",
    rawPath: bareMatch[0],
    rest: command.slice(index + bareMatch[0].length)
  };
}
function isWindowsRootedPath(candidate) {
  return /^[A-Za-z]:[\\/]/.test(candidate) || candidate.startsWith("\\") || candidate.startsWith("/");
}
function resolveWindowsHookCommandExecutable(command, options2) {
  const token = parseWindowsHookProgramToken(command);
  if (!token) {
    return command;
  }
  const {
    prefix,
    quote,
    rawPath,
    rest
  } = token;
  if (rawPath.length === 0 || !/[\\/]/.test(rawPath)) {
    return command;
  }
  if (rest.length > 0 && !/^\s/.test(rest)) {
    return command;
  }
  if (/[$`{}()|;,<>]/.test(rawPath) || quote === "" && /['"]/.test(rawPath)) {
    return command;
  }
  const baseName = rawPath.slice(Math.max(rawPath.lastIndexOf("\\"), rawPath.lastIndexOf("/")) + 1);
  if (baseName.length === 0 || baseName.includes(".")) {
    return command;
  }
  const literalPath = quote === "'" ? rawPath.replace(/''/g, "'") : rawPath;
  const absolutePath = isWindowsRootedPath(literalPath) ? literalPath : `${options2.cwd.replace(/[\\/]+$/, "")}\\${literalPath}`;
  const extension4 = WINDOWS_HOOK_EXECUTABLE_EXTENSIONS.find(candidate => options2.isFile(absolutePath + candidate));
  if (extension4 === void 0) {
    return command;
  }
  if (quote !== "") {
    return `${prefix}${quote}${rawPath}${extension4}${quote}${rest}`;
  }
  return `${prefix}'${rawPath}${extension4}'${rest}`;
}
function ensureCallOperatorForQuotedPath(command) {
  const trimmed = command.trimStart();
  if (trimmed.length === 0) {
    return command;
  }
  if (trimmed.startsWith("&")) {
    return command;
  }
  const firstChar = trimmed.charAt(0);
  if (firstChar === "'" || firstChar === '"') {
    return `& ${command}`;
  }
  return command;
}
var HOOK_EXECUTION_TRANSPORT_MODES, WINDOWS_HOOK_EXECUTABLE_EXTENSIONS;
var init_transport = __esm({
  "../hooks/dist/transport.js"() {
    "use strict";

    HOOK_EXECUTION_TRANSPORT_MODES = ["stdin", "argv_base64", "argv_heredoc", "windows_temp_file", "prompt"];
    WINDOWS_HOOK_EXECUTABLE_EXTENSIONS = [".ps1", ".exe", ".bat", ".cmd"];
  }
});
var validateCommonHookProperties, validateCommandHookScript, validatePromptHookScript, validateHookScript, validateHookScriptArray, validateHooksConfig;
var init_hooksConfig = __esm({
  "../hooks/dist/validators/hooksConfig.js"() {
    "use strict";

    init_types3();
    init_base();
    validateCommonHookProperties = (value, errors) => {
      if (value.matcher !== void 0) {
        if (!isString(value.matcher)) {
          errors.push("Hook script matcher must be a string if provided");
        } else if (value.matcher !== "" && value.matcher !== "*") {
          try {
            new RegExp(value.matcher);
          } catch (e) {
            errors.push(`Hook script matcher "${value.matcher}" is not a valid regex: ${e?.message ?? String(e)}`);
          }
        }
      }
      if (value.timeout !== void 0) {
        if (typeof value.timeout !== "number") {
          errors.push("Hook script timeout must be a number (seconds)");
        } else if (value.timeout <= 0) {
          errors.push("Hook script timeout must be a positive number");
        } else if (value.timeout > 3600) {
          console.warn(`[hooks] Hook timeout of ${value.timeout}s is very long (>1 hour)`);
        }
      }
      if (value.loop_limit !== void 0) {
        const limit = value.loop_limit;
        if (limit !== null) {
          if (typeof limit !== "number") {
            errors.push("Hook script loop_limit must be a positive integer or null");
          } else if (!Number.isInteger(limit)) {
            errors.push("Hook script loop_limit must be an integer");
          } else if (limit <= 0) {
            errors.push("Hook script loop_limit must be a positive integer (use null for no limit)");
          }
        }
      }
      if (value.failClosed !== void 0) {
        if (typeof value.failClosed !== "boolean") {
          errors.push("Hook script failClosed must be a boolean");
        }
      }
    };
    validateCommandHookScript = (value, errors) => {
      if (!isString(value.command)) {
        errors.push("Hook script command must be a string");
      }
    };
    validatePromptHookScript = (value, errors) => {
      if (!isString(value.prompt)) {
        errors.push("Prompt hook must have a 'prompt' property (string)");
      } else if (value.prompt.trim() === "") {
        errors.push("Prompt hook 'prompt' property cannot be empty");
      }
      if (value.model !== void 0) {
        if (!isString(value.model)) {
          errors.push("Prompt hook 'model' must be a string if provided");
        } else if (value.model.trim() === "") {
          errors.push("Prompt hook 'model' cannot be an empty string");
        }
      }
    };
    validateHookScript = value => {
      const errors = [];
      if (!isObject(value)) {
        errors.push(`Hook script must be an object with either a 'command' property (command hook) or 'type: "prompt"' with a 'prompt' property (prompt hook)`);
        return createValidationResult(false, errors);
      }
      const hookType = value.type;
      if (hookType === "prompt") {
        validatePromptHookScript(value, errors);
      } else if (hookType === "command" || hookType === void 0) {
        validateCommandHookScript(value, errors);
      } else {
        errors.push(`Invalid hook type: "${hookType}". Must be "command", "prompt", or omitted (defaults to "command")`);
      }
      validateCommonHookProperties(value, errors);
      return createValidationResult(errors.length === 0, errors);
    };
    validateHookScriptArray = (value, hookName) => {
      const errors = [];
      if (!Array.isArray(value)) {
        errors.push(`${hookName} must be an array of hook scripts`);
        return createValidationResult(false, errors);
      }
      for (let i = 0; i < value.length; i++) {
        const scriptValidation = validateHookScript(value[i]);
        if (!scriptValidation.isValid) {
          errors.push(`${hookName}[${i}]: ${scriptValidation.errors.join(", ")}`);
        }
      }
      return createValidationResult(errors.length === 0, errors);
    };
    validateHooksConfig = value => {
      const errors = [];
      if (!isObject(value)) {
        errors.push("Hooks config must be an object");
        return createValidationResult(false, errors);
      }
      if (typeof value.version !== "number") {
        errors.push("Config version must be a number");
      } else if (!Number.isInteger(value.version) || value.version < 1) {
        errors.push("Config version must be a positive integer");
      }
      if (!isObject(value.hooks)) {
        errors.push("Config hooks must be an object");
        return createValidationResult(false, errors);
      }
      if (value.stop_hook_loop_limit !== void 0) {
        console.warn("[hooks] DEPRECATION WARNING: 'stop_hook_loop_limit' is deprecated. Use 'loop_limit' on individual hook scripts instead. The configured value is being ignored.");
      }
      const validHookTypes = Object.values(HookStep);
      const hooks = value.hooks;
      for (const [hookName, hookValue] of Object.entries(hooks)) {
        if (!validHookTypes.includes(hookName)) {
          errors.push(`Unknown hook type: ${hookName}. Valid types are: ${validHookTypes.join(", ")}`);
          continue;
        }
        if (hookValue !== void 0) {
          const arrayValidation = validateHookScriptArray(hookValue, hookName);
          if (!arrayValidation.isValid) {
            errors.push(...arrayValidation.errors);
          }
        }
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});
var init_dist6 = __esm({
  "../hooks/dist/index.js"() {
    "use strict";

    init_claude_code_mapper();
    init_claude_code_types();
    init_matcher();
    init_normalize();
    init_sanitize_system_reminder();
    init_transport();
    init_types3();
    init_hooksConfig();
  }
});
function protoAttachmentsToPromptAttachments(protoAttachments) {
  return protoAttachments.flatMap(attachment => attachment.type === "file" || attachment.type === "rule" ? [{
    type: attachment.type,
    file_path: attachment.filePath
  }] : []);
}
var hookExecutorResource, LocalHookExecutorImpl;