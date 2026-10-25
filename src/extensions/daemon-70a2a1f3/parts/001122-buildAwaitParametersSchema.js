function buildAwaitParametersSchema(args) {
  const {
    enableSubagentAwaiting,
    defaultBlockUntilMs,
    requireBlockUntilMs,
    useTrainingShellOnlyPrompt,
    includeWaitingForSubagentSignal
  } = args;
  const maxBlockUntilMs = resolvePerCallLimitMs(args.perCallLimitMs);
  const maxAwaitMinutes = Math.round(maxBlockUntilMs / 6e4);
  const idArg = awaitIdArgName({
    enableSubagentAwaiting,
    useTrainingShellOnlyPrompt
  });
  const zeroWaitDescription = useTrainingShellOnlyPrompt ? "Set to 0 for non-blocking status check." : `Set to 0 only together with ${idArg}, for a non-blocking status check of that ${enableSubagentAwaiting ? "shell or subagent" : "shell"}.`;
  const blockUntilMsDescription = requireBlockUntilMs ? `Max sleep time to block before returning (in milliseconds). Required. ${zeroWaitDescription} Must not exceed ${maxBlockUntilMs} (${maxAwaitMinutes} minutes).` : `Max sleep time to block before returning (in milliseconds). Defaults to ${defaultBlockUntilMs}ms. ${zeroWaitDescription} Must not exceed ${maxBlockUntilMs} (${maxAwaitMinutes} minutes).`;
  const rejectIdlessZeroWait = (parsed, refinementCtx) => {
    if (parsed.waiting_for_subagent === true) {
      return;
    }
    const id = idArg === "shell_id" ? parsed.shell_id : parsed.task_id;
    if (normalizeAwaitTaskId(typeof id === "string" ? id : "") === "" && toPositiveInt(parsed.block_until_ms, defaultBlockUntilMs) === 0) {
      refinementCtx.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: [idArg],
        message: idlessZeroWaitMessage(idArg)
      });
    }
  };
  const blockUntilMsNumberSchema = lenientNumber(external_exports.number().max(maxBlockUntilMs, `block_until_ms must be at most ${maxBlockUntilMs} (${maxAwaitMinutes} minutes)`));
  const blockUntilMsSchema = requireBlockUntilMs ? blockUntilMsNumberSchema.describe(blockUntilMsDescription) : blockUntilMsNumberSchema.optional().describe(blockUntilMsDescription);
  const idSchema = external_exports.preprocess(val => typeof val === "number" ? String(val) : val, external_exports.string().optional()).describe(useTrainingShellOnlyPrompt ? "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : enableSubagentAwaiting ? "Optional shell or subagent id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0.");
  const patternSchema = external_exports.string().optional().describe(enableSubagentAwaiting ? "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries. Not supported for awaiting subagents: you MUST leave this argument unset." : "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries.");
  if (!enableSubagentAwaiting && !useTrainingShellOnlyPrompt) {
    const baseParametersSchema4 = external_exports.object({
      shell_id: idSchema,
      block_until_ms: blockUntilMsSchema,
      pattern: patternSchema,
      ...(includeWaitingForSubagentSignal ? {
        waiting_for_subagent: external_exports.boolean().optional().describe(WAITING_FOR_SUBAGENT_DESCRIPTION)
      } : {})
    });
    const parametersSchema30 = extendMachineIdParameter(baseParametersSchema4, args.machineIds, args.machineIdParameterSchema);
    return external_exports.preprocess(rawArgs => {
      if (rawArgs === null || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
        return rawArgs;
      }
      const {
        shellId,
        taskId,
        ...normalized
      } = rawArgs;
      if (normalized.shell_id !== void 0) {
        return normalized;
      }
      const aliases = {
        task_id: normalized.task_id,
        shellId,
        taskId
      };
      const alias = Object.keys(aliases).find(key => aliases[key] !== void 0);
      if (alias !== void 0) {
        return reportShim(taskIdAlias.applied({
          ...normalized,
          shell_id: aliases[alias]
        }, {
          log: {
            alias
          }
        })).value;
      }
      return normalized;
    }, parametersSchema30.superRefine(rejectIdlessZeroWait).transform(({
      shell_id,
      ...rest
    }) => ({
      task_id: shell_id,
      ...rest
    })));
  }
  const baseParametersSchema3 = external_exports.object({
    task_id: idSchema,
    block_until_ms: blockUntilMsSchema,
    pattern: patternSchema
  });
  return extendMachineIdParameter(baseParametersSchema3, args.machineIds, args.machineIdParameterSchema).superRefine(rejectIdlessZeroWait);
}
function resolvePerCallLimitMs(perCallLimitMs) {
  return Math.min(perCallLimitMs ?? MAX_AWAIT_BLOCK_UNTIL_MS, MAX_AWAIT_BLOCK_UNTIL_MS);
}
function awaitIdArgName(args) {
  return !args.enableSubagentAwaiting && !args.useTrainingShellOnlyPrompt ? "shell_id" : "task_id";
}
function idlessZeroWaitMessage(idArg) {
  return `Required when block_until_ms is 0. Without ${idArg} there is nothing to check: pass the ${idArg} to check, or a nonzero block_until_ms to sleep.`;
}
function normalizeAwaitArgsInput(rawArgs, args) {
  if (rawArgs === null || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
    return rawArgs;
  }
  if (!args.enableAwaitTerminalPathCompat) {
    return rawArgs;
  }
  const normalized = {
    ...rawArgs
  };
  const taskIdIsAlreadyPresent = typeof normalized.task_id === "string" && normalized.task_id.trim().length > 0 || typeof normalized.task_id === "number" && Number.isFinite(normalized.task_id) || typeof normalized.shell_id === "string" && normalized.shell_id.trim().length > 0 || typeof normalized.shell_id === "number" && Number.isFinite(normalized.shell_id);
  if (taskIdIsAlreadyPresent || normalized.path === void 0) {
    return normalized;
  }
  const terminalId = typeof normalized.path === "string" ? extractTerminalId(normalized.path) : null;
  if (terminalId === null) {
    const refusal = reportShim(terminalPathAlias.refused("not_a_terminal_path", "path must be a path to a terminal file"));
    throw new Error(refusal.message);
  }
  normalized.task_id = String(terminalId.id);
  normalized.shell_id = normalized.task_id;
  reportShim(terminalPathAlias.applied(normalized));
  return normalized;
}
function createAwaitToolCall(awaitTool) {
  return new ToolCall({
    tool: {
      case: "awaitToolCall",
      value: awaitTool
    }
  });
}
function toPositiveInt(value, fallback3) {
  if (value === void 0) {
    return fallback3;
  }
  if (!Number.isFinite(value)) {
    return fallback3;
  }
  if (value < 0) {
    return fallback3;
  }
  return Math.floor(value);
}
function isShellTaskId(taskId) {
  return /^[0-9]+$/.test(taskId.trim());
}
function normalizeAwaitTaskId(taskId) {
  const trimmed = taskId.trim();
  if (trimmed.length === 0 || trimmed.toLowerCase() === "none") {
    return "";
  }
  return trimmed;
}
function toNumberLike(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === "bigint") {
    return Number(value);
  }
  const parsed = Number(String(value));
  return Number.isFinite(parsed) ? parsed : 0;
}
function normalizeAwaitResult(result) {
  if (!result || result.case === void 0) {
    return {
      case: void 0
    };
  }
  if (result.case === "success") {
    const nested = result.value.awaitResult;
    if (!nested || nested.case === void 0) {
      return {
        case: void 0
      };
    }
    if (nested.case === "complete") {
      return {
        case: "complete",
        value: nested.value
      };
    }
    if (nested.case === "stillRunning") {
      return {
        case: "stillRunning",
        value: nested.value
      };
    }
    return {
      case: void 0
    };
  }
  if (result.case === "error") {
    return {
      case: "error",
      value: result.value
    };
  }
  const legacyResult = result;
  if (legacyResult.case === "complete") {
    return {
      case: "complete",
      value: legacyResult.value
    };
  }
  if (legacyResult.case === "stillRunning") {
    return {
      case: "stillRunning",
      value: legacyResult.value
    };
  }
  if (legacyResult.case === "error") {
    return {
      case: "error",
      value: legacyResult.value
    };
  }
  return {
    case: void 0
  };
}
function parseShellFooter(content) {
  const footerMatch = content.match(/\n---\n([\s\S]*?)\n---\s*$/);
  if (!footerMatch) {
    return {
      isComplete: false
    };
  }
  const footer = footerMatch[1] ?? "";
  const exitCodeLineMatch = footer.match(/(?:^|\n)exit_code:\s*([^\n]*)/);
  if (!exitCodeLineMatch) {
    return {
      isComplete: false
    };
  }
  const rawExitCode = (exitCodeLineMatch[1] ?? "").trim();
  const parsedExitCode = Number(rawExitCode);
  const exitCode = rawExitCode.length > 0 && Number.isInteger(parsedExitCode) && parsedExitCode >= -2147483648 && parsedExitCode <= 2147483647 ? parsedExitCode : void 0;
  const elapsedMatch = footer.match(/(?:^|\n)elapsed_ms:\s*(\d+)/);
  const runtimeMs = elapsedMatch ? Number(elapsedMatch[1]) : void 0;
  return {
    isComplete: true,
    runtimeMs,
    exitCode
  };
}
function parseShellRunningForMs(content) {
  const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatterMatch) {
    return void 0;
  }
  const match2 = frontmatterMatch[1]?.match(/(?:^|\r?\n)running_for_ms:\s*(\d+)/);
  if (!match2) {
    return void 0;
  }
  const runningForMs = Number(match2[1]);
  return Number.isSafeInteger(runningForMs) ? runningForMs : void 0;
}
function parseShellStartedAtMs(content) {
  const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatterMatch) {
    return void 0;
  }
  const match2 = frontmatterMatch[1]?.match(/(?:^|\r?\n)started_at:\s*(\S+)/);
  if (!match2) {
    return void 0;
  }
  const startedAtMs = Date.parse(match2[1] ?? "");
  return Number.isFinite(startedAtMs) ? startedAtMs : void 0;
}
function runningShellAgeMs(nowMs, startedAtMs, header) {
  const headerAgeMs = header.runningForMs + (nowMs - header.readAtMs);
  if (startedAtMs === void 0) {
    return headerAgeMs;
  }
  const clockAgeMs = nowMs - startedAtMs;
  const headerLagMs = clockAgeMs - headerAgeMs;
  return headerLagMs >= -SHELL_CLOCK_SKEW_TOLERANCE_MS && headerLagMs <= SHELL_RUNNING_FOR_MS_REFRESH_MS + SHELL_CLOCK_SKEW_TOLERANCE_MS ? Math.max(clockAgeMs, headerAgeMs) : headerAgeMs;
}
function parseShellFrontmatterStatus(content) {
  const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatterMatch) {
    return void 0;
  }
  const match2 = frontmatterMatch[1]?.match(/(?:^|\r?\n)status:\s*([a-z]+)/);
  return match2?.[1];
}
function buildRegex(pattern) {
  if (!pattern) {
    return void 0;
  }
  if (pattern.trim().length === 0) {
    return void 0;
  }
  let compiled;
  try {
    compiled = RE2JS.compile(pattern, RE2JS.MULTILINE);
  } catch (error3) {
    if (!(error3 instanceof RE2JSSyntaxException)) {
      throw error3;
    }
    throw new ToolCallArgParseError(`pattern is not valid RE2 syntax: ${error3.getDescription()}. RE2 has no lookahead, lookbehind or backreferences.`);
  }
  return {
    find(input) {
      return compiled.matcher(input).find();
    },
    firstMatch(input) {
      const matcher = compiled.matcher(input);
      if (!matcher.find()) {
        return "";
      }
      return matcher.group() ?? "";
    }
  };
}
function getRegexMatch(compiled, content) {
  if (!compiled) {
    return {
      matched: false,
      firstMatch: ""
    };
  }
  const firstMatch = compiled.firstMatch(content);
  if (firstMatch.length === 0) {
    return {
      matched: false,
      firstMatch: ""
    };
  }
  return {
    matched: true,
    firstMatch
  };
}
function truncateMiddle(value, sideChars = 500) {
  const maxPreserved = sideChars * 2;
  if (value.length <= maxPreserved) {
    return value;
  }
  return `${value.slice(0, sideChars)}...${value.slice(-sideChars)}`;
}
function extractShellBodyBetweenMetadataDelimiters(content) {
  let body = content;
  if (body.startsWith("---\n")) {
    const secondDelimiterIndex = body.indexOf("\n---\n", 4);
    if (secondDelimiterIndex >= 0) {
      body = body.slice(secondDelimiterIndex + 5);
    }
  }
  const footerMatch = body.match(/\n---\n[\s\S]*?\n---\s*$/);
  if (footerMatch?.index !== void 0) {
    body = body.slice(0, footerMatch.index);
  }
  return body;
}
function throwIfAborted(ctx) {
  if (ctx.signal.aborted) {
    throw new ToolCallAbortedError();
  }
}
async function sleepOrAbortOrSteerRelease(ctx, ms2, steerSignal) {
  throwIfAborted(ctx);
  if (steerSignal?.hasPendingUserInjections()) {
    return "steer_release";
  }
  return await new Promise((resolve31, reject2) => {
    let timeout2;
    let unsubscribe;
    function cleanup() {
      if (timeout2 !== void 0) {
        clearTimeout(timeout2);
        timeout2 = void 0;
      }
      ctx.signal.removeEventListener("abort", onAbort);
      unsubscribe?.();
      unsubscribe = void 0;
    }
    function onAbort() {
      cleanup();
      reject2(new ToolCallAbortedError());
    }
    ctx.signal.addEventListener("abort", onAbort, {
      once: true
    });
    timeout2 = setTimeout(() => {
      cleanup();
      resolve31("timeout");
    }, ms2);
    unsubscribe = steerSignal?.onUserInjectionAdmitted(() => {
      cleanup();
      resolve31("steer_release");
    });
  });
}
function normalizePathJoin(base, leaf) {
  const trimmedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${trimmedBase}/${leaf}`;
}
function findTranscriptInTree(root, targetFileName) {
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) {
      continue;
    }
    for (const file of node.childrenFiles) {
      if (file.name === targetFileName) {
        return normalizePathJoin(node.absPath, file.name);
      }
    }
    for (const child of node.childrenDirs) {
      stack.push(child);
    }
  }
  return void 0;
}
function isTimeoutLikeError(errorMessage4) {
  const message = errorMessage4.toLowerCase();
  return message.includes("timed out") || message.includes("timeout") || message.includes("aborted by the user") || message.includes("aborted");
}
function isNoRunningBackgroundSubagentError(errorMessage4) {
  const message = errorMessage4.toLowerCase();
  return message.includes("no running background subagent found") || message.includes("no background subagent found for id");
}
async function readSnapshot(ctx, resourceAccessor, path57, toolCallId, machineId) {
  const readExecutor = resourceAccessor.get(readExecutorResource);
  const readResult = await readExecutor.execute(ctx, new ReadArgs({
    path: path57,
    toolCallId
  }), {
    execId: generateSeededUuid(`await-read-${toolCallId}-${snapshotReadSequence++}`),
    ...(machineId !== void 0 ? {
      machineId
    } : {})
  });
  switch (readResult.result.case) {
    case "success":
      {
        const success = readResult.result.value;
        const content = success.output.case === "content" ? success.output.value : success.output.case === "data" ? import_node_buffer3.Buffer.from(success.output.value).toString("utf8") : "";
        const outputLength = Math.max(0, toNumberLike(success.fileSize));
        return {
          exists: true,
          content,
          outputLength: outputLength > 0 ? outputLength : content.length
        };
      }
    case "fileNotFound":
      return {
        exists: false,
        content: "",
        outputLength: 0
      };
    case "permissionDenied":
      throw new Error(`Permission denied reading ${path57}`);
    case "rejected":
      throw new Error(readResult.result.value.reason || `Read rejected for ${path57}`);
    case "invalidFile":
      throw new Error(readResult.result.value.reason || `Invalid file: ${path57}`);
    case "error":
      throw new Error(readResult.result.value.error || `Read failed for ${path57}`);
    case void 0:
      throw new Error(`Unknown read result for ${path57}`);
    default:
      {
        const _exhaustive = readResult.result;
        throw new Error(`Unhandled read result case: ${_exhaustive}`);
      }
  }
}
async function resolveSubagentTranscriptPath(ctx, resourceAccessor, taskId, transcriptsFolder, toolCallId, parentConversationId) {
  if (!transcriptsFolder) {
    return void 0;
  }
  const directCandidates = [normalizePathJoin(transcriptsFolder, `${taskId}.jsonl`), normalizePathJoin(transcriptsFolder, `${taskId}/${taskId}.jsonl`), ...(parentConversationId ? [normalizePathJoin(transcriptsFolder, `${parentConversationId}/subagents/${taskId}.jsonl`)] : [])];
  for (const candidate of directCandidates) {
    const snapshot = await readSnapshot(ctx, resourceAccessor, candidate, toolCallId).catch(() => void 0);
    if (snapshot?.exists) {
      return candidate;
    }
  }
  const lsExecutor = resourceAccessor.get(lsExecutorResource);
  const lsResult = await lsExecutor.execute(ctx, new LsArgs({
    path: transcriptsFolder,
    toolCallId,
    timeoutMs: 2e3
  })).catch(() => void 0);
  if (!lsResult) {
    return void 0;
  }
  switch (lsResult.result.case) {
    case "success":
      {
        const root = lsResult.result.value.directoryTreeRoot;
        if (!root) {
          return void 0;
        }
        return findTranscriptInTree(root, `${taskId}.jsonl`);
      }
    case "timeout":
      {
        const root = lsResult.result.value.directoryTreeRoot;
        if (!root) {
          return void 0;
        }
        return findTranscriptInTree(root, `${taskId}.jsonl`);
      }
    default:
      return void 0;
  }
}
function buildLegacyAwaitDescription(args) {
  const {
    enableSubagentAwaiting,
    hasShell
  } = args;
  const idNoun = enableSubagentAwaiting ? "task id" : "shell id";
  const idArg = enableSubagentAwaiting ? "task_id" : "shell_id";
  const shellOnlyGuidance = hasShell ? `
- Shell only guidance:
  - Waiting until a regex matches the output can be useful for e.g. known startup/status/error logs.
  - HARD STOPPING CONSTRAINT: Don't stop polling until (a) job terminates, (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance below.
  - Output file header has \`pid\` and \`running_for_ms\` (updated every 5000ms).
  - When finished, footer with \`exit_code\` and \`elapsed_ms\` appears (regex only matches the body, not header/footer).
  - If taking longer than expected and the command seems like it is hung (use judgment based on type of command), kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed.` : "";
  return `Poll a background ${enableSubagentAwaiting ? "shell or subagent" : "shell"} job. For work that does not have a ${idNoun}, you can omit the ${idArg} arg to sleep for the full \`block_until_ms\` duration (prefer this over sleeping in the shell, because it renders nicely to the user).

Monitor backgrounded jobs as follows:
- Never poll a task whose tool result says it was "manually backgrounded by the user".
- When you spawn a command directly into the background (\`block_until_ms: 0\`), check status immediately by reading the output file to confirm the command didn't fail to start.
- Poll repeatedly to monitor by using this tool between checks (set \`block_until_ms\` to control how long to wait). If the file gets large, read from the end of the file to capture the latest content.
- Pick your polling intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the job. When no new output, exponential backoff is a good strategy (e.g. 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait.${shellOnlyGuidance}`;
}
function buildNotifyFirstAwaitDescription(args) {
  const {
    enableSubagentAwaiting,
    hasShell,
    toolName,
    taskToolName,
    promptCacheTTLMs,
    perCallLimitMs
  } = args;
  const jobNoun = enableSubagentAwaiting ? "shell or subagent" : "shell";
  const idNoun = enableSubagentAwaiting ? "task id" : "shell id";
  const idArg = enableSubagentAwaiting ? "task_id" : "shell_id";
  const promptCacheTTLWaitGuidance = promptCacheTTLMs !== void 0 ? formatPromptCacheTTLWaitGuidance(promptCacheTTLMs) : perCallLimitMs < 12e5 ? "When waiting further, avoid round 5-minute waits: prefer slices of 60\u2013270s, which keep the prompt cache warm." : "When waiting further, avoid round 5-minute waits: prefer slices of 60\u2013270s (keeps prompt cache warm) or 1200s+ (one cache miss buys a long wait).";
  const neverPollSubagentBullet = taskToolName !== void 0 && !enableSubagentAwaiting ? `
- NEVER USE THIS TO POLL OR WAIT VACUOUSLY FOR A SUBAGENT LAUNCHED WITH THE ${taskToolName} TOOL \u2014 rely on the end-of-turn completion notification instead (it is delivered as soon as the subagent finishes; guessing a wait time is inefficient).` : "";
  const subagentRule = enableSubagentAwaiting ? `
- Subagents: never wait on a subagent with ${toolName}. Subagents are always notify-on-completion \u2014 multitask on independent work (or respond to the user if there is nothing else productive to do) and wait to be woken up. The only valid use of ${toolName} on a subagent is a non-blocking status check (\`block_until_ms: 0\`); never use it to block on the subagent finishing.` : "";
  const shellGuidance = hasShell ? `
- Shell: only poll with ${toolName} when the command requires close monitoring. Close monitoring means a long-running job that can silently hang, degrade, or need a course correction before it completes \u2014 e.g. training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers. For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts, etc.) the completion notification is enough \u2014 start them, keep working, and only poll with ${toolName} later if you end up blocked on the result.
- Shell sanity check (regardless of close monitoring): when you spawn a command directly into the background (\`block_until_ms: 0\`), do a single status check by reading the output file to confirm the command didn't fail to start. This is a one-shot smoke check, not a polling loop.
- Shell close-monitoring guidance (only applies in the close-monitoring case above):
  - HARD STOPPING CONSTRAINT: once you've decided to actively poll, don't stop until (a) the job terminates, (b) the command reaches a healthy steady state (only for non-terminating commands, e.g. dev server/watcher), or (c) the command is hung \u2014 follow the hang guidance below.
  - Waiting until a regex matches the output can be useful for e.g. known startup/status/error logs.
  - Size \`block_until_ms\` to the command's expected runtime. ${promptCacheTTLWaitGuidance}
  - Output file header has \`pid\` and \`running_for_ms\` (updated every 5000ms).
  - When finished, footer with \`exit_code\` and \`elapsed_ms\` appears (regex only matches the body, not header/footer).
  - If the command is taking longer than expected and appears hung (use judgment based on command type), kill the process if safe to do so using the pid in the header. If possible, fix the hang and proceed.` : "";
  const closeMonitoringClause = enableSubagentAwaiting ? " Subagents are never a candidate for close monitoring." : "";
  const blockedBulletScope = enableSubagentAwaiting ? " (shell jobs only \u2014 never wait on a subagent)" : "";
  const positivePollBlock = hasShell ? `

Prefer NOT to poll reflexively with ${toolName}. Multitask on independent work while backgrounded jobs run, or finish your turn and rely on the end-of-turn completion notification. Poll with ${toolName} only when one of the following is true:
- Your very next step is blocked on this specific job's result and you have no other productive work to do${blockedBulletScope}, OR
- The task requires close monitoring (see shell guidance below).${closeMonitoringClause}` : `

Prefer NOT to poll reflexively with ${toolName}. Multitask on independent work while backgrounded jobs run, or finish your turn and rely on the end-of-turn completion notification.`;
  return `Check or poll a backgrounded ${jobNoun} job. For work that does not have a ${idNoun}, you can omit the ${idArg} arg to sleep for the full \`block_until_ms\` duration (prefer this over sleeping in the shell, because it renders nicely to the user). At the end of your turn, you will be notified about any unawaited jobs that completed. If you think a job completed (e.g. because you killed it), observe it with ${toolName} to skip the notification, because stale notifications can confuse the user.${positivePollBlock}
- Never poll a task whose tool result says it was "manually backgrounded by the user".${neverPollSubagentBullet}${subagentRule}${shellGuidance}`;
}
function formatPromptCacheTTLWaitGuidance(ms2) {
  const ttlSeconds = Math.round(ms2 / 1e3);
  const ttlMinutes = Math.round(ttlSeconds / 60);
  if (ttlMinutes === 1) {
    return `When waiting further, avoid round 1-minute waits: prefer slices of up to ${ttlSeconds - 30}s (keeps prompt cache warm) or ${ttlSeconds * 4}s+ (one cache miss buys a long wait).`;
  }
  if (ttlMinutes >= 1 && ttlMinutes <= 30) {
    return `When waiting further, avoid round ${ttlMinutes}-minute waits: prefer slices of 60\u2013${ttlSeconds - 30}s (keeps prompt cache warm) or ${ttlSeconds * 4}s+ (one cache miss buys a long wait).`;
  }
  if (ttlMinutes <= 6 * 60) {
    return `When waiting further, avoid waiting ${formatHoursForPrompt(ttlMinutes)}h or more: prefer slices of 60s-${ttlMinutes - 1}m (keeps prompt cache warm). Size slices based on expected progress; when progress is unclear, exponential backoff is useful.`;
  }
  return "When waiting further, size slices based on expected progress. When progress is unclear, exponential backoff is useful.";
}
function formatHoursForPrompt(minutes) {
  const hours = minutes / 60;
  return Number.isInteger(hours) ? `${hours}` : hours.toFixed(1);
}
var import_node_buffer3, __addDisposableResource77, __disposeResources77, logger91, DEFAULT_BLOCK_UNTIL_MS, SHELL_CHECK_SLICE_MS, AWAIT_TOOL_MODEL_NAME_DEFAULT, AWAIT_TOOL_MODEL_NAME_SHELL_ONLY, WAITING_FOR_SUBAGENT_DESCRIPTION, WAITING_FOR_SUBAGENT_ERROR, taskIdAlias, terminalPathAlias, noneTaskId, SHELL_RUNNING_FOR_MS_REFRESH_MS, SHELL_CLOCK_SKEW_TOLERANCE_MS, WAKE_REASON_CONTEXT_INJECTION, snapshotReadSequence, createAwaitTool;