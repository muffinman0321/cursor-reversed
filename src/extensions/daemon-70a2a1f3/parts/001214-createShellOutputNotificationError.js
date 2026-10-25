function createShellOutputNotificationError(message) {
  return new CustomToolCallError(ToolErrorClassification.INVALID_OUTPUT_NOTIFICATION, {
    clientVisibleErrorMessage: message,
    modelVisibleErrorMessage: message,
    error: message
  });
}
function truncatePersistedShellScrollback(output) {
  let tail = output.length > PERSISTED_SHELL_SCROLLBACK_MAX_CHARS ? output.slice(-PERSISTED_SHELL_SCROLLBACK_MAX_CHARS) : output;
  let newlines = 0;
  for (let index = tail.length - 1; index >= 0; index--) {
    if (tail[index] === "\n" && ++newlines >= PERSISTED_SHELL_SCROLLBACK_MAX_LINES) {
      tail = tail.slice(index + 1);
      break;
    }
  }
  if (tail === output) {
    return output;
  }
  const droppedChars = output.length - tail.length;
  let droppedLines = 0;
  for (let index = 0; index < droppedChars; index++) {
    if (output[index] === "\n") {
      droppedLines++;
    }
  }
  const marker17 = `[... earlier output omitted: ${droppedLines} lines, ${droppedChars} characters dropped from the start ...]
`;
  return marker17 + JSON.parse(JSON.stringify(tail));
}
function buildOutputNotificationConfig(rawArgs, ctx, toolCallId, notificationLimit) {
  const rawConfig = "notify_on_output" in rawArgs ? rawArgs.notify_on_output : void 0;
  if (rawConfig === void 0) {
    return void 0;
  }
  const emitConfigOutcome = (outcome, fields) => {
    logger102.info(ctx, "agent.shell_output_notification_config", {
      event: "agent.shell_output_notification_config",
      outcome,
      conversation_id: getConversationId(ctx),
      tool_call_id: toolCallId,
      ...fields
    });
  };
  const rejectConfig = (outcome, message) => {
    emitConfigOutcome(outcome);
    return createShellOutputNotificationError(message);
  };
  if (rawConfig === null || typeof rawConfig !== "object" || Array.isArray(rawConfig)) {
    throw rejectConfig("invalid_shape", "notify_on_output must be an object");
  }
  const {
    pattern: rawPattern,
    reason: rawReason,
    debounce_ms: rawDebounceMs
  } = rawConfig;
  if (typeof rawPattern !== "string") {
    throw rejectConfig("bad_pattern", "notify_on_output.pattern must be a string");
  }
  const pattern = rawPattern.trim();
  if (pattern.length === 0) {
    throw rejectConfig("bad_pattern", "notify_on_output.pattern is required");
  }
  if (pattern.length > MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS2) {
    throw rejectConfig("bad_pattern", `notify_on_output.pattern must be ${MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS2} characters or fewer`);
  }
  try {
    RE2JS.compile(pattern, RE2JS.MULTILINE);
  } catch (error3) {
    throw rejectConfig("bad_pattern", `Invalid notify_on_output pattern: ${error3 instanceof Error ? error3.message : String(error3)}`);
  }
  if (typeof rawReason !== "string") {
    throw rejectConfig("bad_reason", "notify_on_output.reason must be a string");
  }
  const reason = rawReason.trim();
  if (reason.length === 0) {
    throw rejectConfig("bad_reason", "notify_on_output.reason is required");
  }
  if (reason.length > MAX_OUTPUT_NOTIFICATION_REASON_CHARS) {
    throw rejectConfig("bad_reason", `notify_on_output.reason must be ${MAX_OUTPUT_NOTIFICATION_REASON_CHARS} characters or fewer`);
  }
  let debounce;
  if (rawDebounceMs !== void 0) {
    if (typeof rawDebounceMs !== "number") {
      throw rejectConfig("bad_debounce", "notify_on_output.debounce_ms must be a number of milliseconds");
    }
    if (!Number.isFinite(rawDebounceMs)) {
      throw rejectConfig("bad_debounce", "notify_on_output.debounce_ms must be finite");
    }
    if (rawDebounceMs <= 0) {
      throw rejectConfig("bad_debounce", "notify_on_output.debounce_ms must be greater than 0");
    }
    debounce = Math.max(rawDebounceMs / MS_PER_SECOND, MIN_OUTPUT_NOTIFICATION_DEBOUNCE_SECONDS);
  }
  const config2 = new ShellOutputNotificationConfig({
    pattern,
    reason,
    debounce,
    notificationLimit
  });
  emitConfigOutcome("config_accepted", {
    pattern_len: pattern.length,
    has_debounce: debounce !== void 0
  });
  return config2;
}
function resolveShellExecutionPlan({
  rawArgs,
  configTimeoutMs,
  enableBlockUntilMs,
  defaultBlockUntilMs,
  defaultTimeoutMsForBlockUntil,
  promptVersion
}) {
  const explicitlyRequestedBackground = "is_background" in rawArgs ? rawArgs.is_background === true : false;
  let backgroundAfterMs;
  let hardTimeoutMs;
  let timeoutBehavior;
  let shouldStartInBackground;
  if (enableBlockUntilMs) {
    const requestedBlockUntilMs = normalizeShellWaitMs("block_until_ms" in rawArgs ? rawArgs.block_until_ms : void 0);
    const requestedBackgroundAfterMs = requestedBlockUntilMs ?? defaultBlockUntilMs;
    backgroundAfterMs = configTimeoutMs === void 0 ? requestedBackgroundAfterMs : Math.min(requestedBackgroundAfterMs, configTimeoutMs);
    hardTimeoutMs = 24 * 60 * 60 * 1e3;
    timeoutBehavior = TimeoutBehavior.BACKGROUND;
    shouldStartInBackground = explicitlyRequestedBackground || backgroundAfterMs === 0 || requestedBlockUntilMs === 0;
  } else {
    const requestedTimeout = normalizeShellWaitMs("timeout" in rawArgs ? rawArgs.timeout : void 0);
    backgroundAfterMs = configTimeoutMs ?? requestedTimeout;
    if (backgroundAfterMs === void 0) {
      if (isCodexPromptVersion(promptVersion) || promptVersion === "dsv3-1018") {
        backgroundAfterMs = 5 * 60 * 1e3;
      } else {
        backgroundAfterMs = defaultTimeoutMsForBlockUntil;
      }
    }
    hardTimeoutMs = void 0;
    timeoutBehavior = TimeoutBehavior.BACKGROUND;
    shouldStartInBackground = explicitlyRequestedBackground;
  }
  return {
    shouldStartInBackground,
    backgroundAfterMs: backgroundAfterMs ?? defaultTimeoutMsForBlockUntil,
    hardTimeoutMs,
    timeoutBehavior
  };
}
function normalizeShellWaitMs(value) {
  if (value === void 0 || Number.isNaN(value) || value < 0) {
    return void 0;
  }
  return Math.min(Math.ceil(value), MAX_SHELL_WAIT_MS);
}
function getExecutionParametersSchema(schema2, promptVersion, enableBlockUntilMs) {
  if (promptVersion !== "cursor-0226" || enableBlockUntilMs !== true) {
    return schema2;
  }
  return external_exports.preprocess(input => {
    if (input === null || typeof input !== "object") {
      return input;
    }
    const record3 = input;
    if (record3.block_until_ms === void 0 && typeof record3.timeout === "number") {
      const {
        timeout: timeout2,
        ...rest
      } = record3;
      return reportShim(timeoutAlias.applied({
        ...rest,
        block_until_ms: timeout2
      })).value;
    }
    return input;
  }, schema2);
}
function appendInterleavedChunk({
  output,
  chunk,
  streamChanged
}) {
  if (streamChanged && output.length > 0 && !output.endsWith("\n")) {
    return `${output}
${chunk}`;
  }
  return output + chunk;
}
var __addDisposableResource100, __disposeResources100, logger102, zshStateErrorCounter, shellMissingExitCounter, shellWorkingDirectoryMissingCounter, SPAWN_ENOENT_ERROR_PATTERN, shellOomKillCounter, gitCommitTrailerCounter, prFooterCounter, ShellPermissionDeniedError, ShellSandboxUnsupportedError, ShellMissingExitError, DEFAULT_TIMEOUT_MS3, PERSISTED_SHELL_SCROLLBACK_MAX_CHARS, PERSISTED_SHELL_SCROLLBACK_MAX_LINES, MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS2, MAX_OUTPUT_NOTIFICATION_REASON_CHARS, MIN_OUTPUT_NOTIFICATION_DEBOUNCE_SECONDS, MS_PER_SECOND, MAX_SHELL_WAIT_MS, timeoutAlias, createShellTool;