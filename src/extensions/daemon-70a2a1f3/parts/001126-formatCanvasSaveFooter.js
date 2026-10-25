function formatCanvasSaveFooter(result, filePath) {
  const state = singleLine(result.saveState, 100);
  if (state === void 0) {
    return void 0;
  }
  const title = singleLine(result.title, 200);
  const detail = singleLine(result.saveDetail, 500);
  switch (state) {
    case "pending":
      {
        const lines2 = ["Canvas save accepted: validation passed; the canvas publishes asynchronously."];
        if (title !== void 0) {
          lines2.push(`Canvas title: ${title}`);
        }
        const parsedCanvasId = parseCloudCanvasId(result.canvasId ?? "");
        if (parsedCanvasId.ok) {
          lines2.push(`Canvas path: ${storeCanvasSourcePath(filePath, parsedCanvasId.value)}`);
        }
        if (detail !== void 0) {
          lines2.push(`Canvas note: ${detail}`);
        }
        return lines2.join("\n");
      }
    case "invalid_path":
      return detail === void 0 ? "Canvas not saved: this is not a valid canvas save path; nothing was published." : `Canvas not saved: ${detail}`;
    case "unavailable":
      return detail === void 0 ? "Canvas not saved: the user agent store is unavailable; nothing was published." : `Canvas not saved: ${detail}`;
    case "too_large":
      return detail === void 0 ? "Canvas not saved: the canvas source exceeds the size limit; nothing was published." : `Canvas not saved: ${detail}`;
    case "typecheck_failed":
      return detail === void 0 ? "Canvas not saved: the type check failed; nothing was published." : `Canvas not saved: ${detail}`;
    case "compile_failed":
      return detail === void 0 ? "Canvas not saved: the canvas failed to compile; nothing was published." : `Canvas not saved: ${detail}`;
    default:
      return `Canvas save state: ${state}.${detail === void 0 ? "" : ` ${detail}`}`;
  }
}
function storeCanvasSourcePath(savedFilePath, canvasId) {
  const resolved = import_node_path86.posix.resolve(savedFilePath);
  for (const canvasesRoot of CANVAS_STORE_PERSIST_ROOTS) {
    if (resolved === formatStoreCanvasSourcePath(canvasesRoot, canvasId)) {
      return resolved;
    }
  }
  return formatUserStoreCanvasSourcePath(canvasId);
}
function singleLine(value, maxLength) {
  const sanitized = value?.replace(SINGLE_LINE_SANITIZER, " ").trim();
  if (sanitized === void 0 || sanitized.length === 0) {
    return void 0;
  }
  return sanitized.length > maxLength ? `${sanitized.slice(0, maxLength)}\u2026` : sanitized;
}
function formatCanvasDiagnostics(path57, diagnostics) {
  const lines2 = [`Canvas TypeScript check: ${diagnostics.length} issue${diagnostics.length > 1 ? "s" : ""} in ${path57}:`];
  for (const d of diagnostics) {
    const severity = d.severity === DiagnosticSeverity.WARNING ? "WARNING" : "ERROR";
    const line = d.range?.start?.line ?? 0;
    const column = d.range?.start?.column ?? 0;
    const source = d.source ? ` (${d.source})` : "";
    lines2.push(`  [${severity}] L${line}:${column} - ${d.message}${source}`);
  }
  return lines2.join("\n");
}
var import_node_path86, TIMEOUT, SINGLE_LINE_SANITIZER;
var init_canvas_post_edit_diagnostics = __esm({
  "../agent/dist/tools/core/edit/canvas-post-edit-diagnostics.js"() {
    "use strict";

    import_node_path86 = require("node:path");
    init_dist32();
    init_canvas_diagnostics_exec_pb();
    init_diagnostics_exec_pb();
    TIMEOUT = Symbol("canvasPostEditDiagnosticsTimeout");
    SINGLE_LINE_SANITIZER = /[\s\u0000-\u001F\u007F]+/g;
  }
});
function recordEagerBarrierOutcome(ctx, outcome) {
  try {
    eagerStoreConflictBarrier.increment(ctx, 1, {
      outcome
    });
  } catch (error3) {
    logger93.warn(ctx, "Eager store conflict barrier telemetry failed", {
      error: error3
    });
  }
}
async function decoratePostWriteResultForModel(ctx, resourceAccessor, path57, resultForModel, toolCallId, options2) {
  const withCanvas = await decorateWithCanvasDiagnostics(ctx, resourceAccessor, path57, resultForModel, toolCallId);
  if (options2?.enableAgentStoreConflictNotices !== true) {
    return withCanvas;
  }
  return await decorateWithEagerStoreConflict({
    ctx,
    resourceAccessor,
    path: path57,
    resultForModel: withCanvas,
    writeBarrierTimeoutMs: options2.writeBarrierTimeoutMs,
    forceGraceTimeoutMs: options2.forceGraceTimeoutMs,
    onWriteBarrier: options2.onWriteBarrier
  });
}
async function decorateWithCanvasDiagnostics(ctx, resourceAccessor, path57, resultForModel, toolCallId) {
  if (!isManagedCanvasPath(path57)) {
    return resultForModel;
  }
  let executor;
  try {
    executor = resourceAccessor.get(canvasDiagnosticsExecutorResource);
  } catch {
    return resultForModel;
  }
  if (executor === void 0) {
    return resultForModel;
  }
  const diagText = await runCanvasPostEditDiagnostics(ctx, executor, path57, CANVAS_POST_EDIT_DIAGNOSTICS_TIMEOUT_MS(ctx), toolCallId);
  if (diagText === void 0) {
    return resultForModel;
  }
  return `${resultForModel}

${diagText}`;
}
async function decorateWithEagerStoreConflict(args) {
  const {
    ctx,
    resourceAccessor,
    path: path57,
    resultForModel
  } = args;
  const deadlineMs = args.writeBarrierTimeoutMs ?? DEFAULT_WRITE_BARRIER_TIMEOUT_MS2;
  const graceMs = Math.max(0, args.forceGraceTimeoutMs ?? deadlineMs);
  const outerDeadlineMs = deadlineMs > 0 ? deadlineMs + graceMs : 0;
  const barrierStartedAt = performance.now();
  let barrierOutcomeReported = false;
  const reportWriteBarrier = outcome => {
    if (barrierOutcomeReported) {
      return;
    }
    barrierOutcomeReported = true;
    try {
      args.onWriteBarrier?.({
        durationMs: performance.now() - barrierStartedAt,
        outcome
      });
    } catch {}
  };
  let executor;
  try {
    executor = resourceAccessor.get(agentStoreConflictNoticeExecutorResource);
  } catch {
    executor = void 0;
  }
  if (executor === void 0) {
    return resultForModel;
  }
  const deadline = {
    expired: false
  };
  let raceOutcome;
  const claimRace = winner => {
    if (raceOutcome !== void 0) {
      return false;
    }
    raceOutcome = winner;
    return true;
  };
  const isAbortSignalAborted = () => ctx.signal?.aborted === true || deadline.expired;
  const conversationId = getConversationId(ctx);
  const conflictNoticeArgs = conversationId !== void 0 ? {
    conversationId
  } : void 0;
  const noteDeferredForAbortRescue = async () => {
    try {
      await conflictNoticeNoteDeferredEagerWrittenPaths(executor, ctx, [path57], conflictNoticeArgs);
    } catch (error3) {
      logger93.warn(ctx, "Eager store conflict deferred-path note failed", {
        error: error3
      });
    }
  };
  if (isAbortSignalAborted()) {
    await noteDeferredForAbortRescue();
    return resultForModel;
  }
  const releaseEagerEvents = async eventIds => {
    if (eventIds.length === 0) {
      return;
    }
    try {
      await conflictNoticeRelease(executor, ctx, eventIds, conflictNoticeArgs);
    } catch (error3) {
      logger93.warn(ctx, "Eager store conflict release failed", {
        error: error3
      });
    }
  };
  const ackIfStillLive = async eventIds => {
    if (isAbortSignalAborted() || !claimRace("eager")) {
      await releaseEagerEvents(eventIds);
      await noteDeferredForAbortRescue();
      return "aborted";
    }
    try {
      await conflictNoticeAck(executor, ctx, eventIds, conflictNoticeArgs);
      return "acked";
    } catch (error3) {
      logger93.warn(ctx, "Eager store conflict ack failed", {
        error: error3
      });
      await releaseEagerEvents(eventIds);
      return "ack-failed";
    }
  };
  const fallbackJournalDrain = async priorOutcome => {
    const recordPrior = () => {
      recordEagerBarrierOutcome(ctx, priorOutcome);
    };
    if (isAbortSignalAborted()) {
      await noteDeferredForAbortRescue();
      recordPrior();
      return resultForModel;
    }
    let peeked;
    try {
      peeked = await conflictNoticePeek(executor, ctx, {
        ...(conversationId !== void 0 ? {
          conversationId
        } : {})
      });
    } catch (error3) {
      logger93.warn(ctx, "Eager store conflict journal-drain fallback failed", {
        error: error3
      });
      recordPrior();
      return resultForModel;
    }
    if (peeked.kind !== "completed" && peeked.kind !== "timed-out") {
      recordPrior();
      return resultForModel;
    }
    const fallbackReminder = peeked.reminder;
    const fallbackEventIds = peeked.events.map(event => event.eventId);
    if (fallbackReminder === void 0 || fallbackReminder.length === 0) {
      await releaseEagerEvents(fallbackEventIds);
      recordPrior();
      return resultForModel;
    }
    if (fallbackEventIds.length === 0) {
      recordPrior();
      return resultForModel;
    }
    if (isAbortSignalAborted()) {
      await releaseEagerEvents(fallbackEventIds);
      await noteDeferredForAbortRescue();
      recordPrior();
      return resultForModel;
    }
    const decorated = `${resultForModel}

${fallbackReminder}`;
    if ((await ackIfStillLive(fallbackEventIds)) === "aborted") {
      recordPrior();
      return resultForModel;
    }
    recordEagerBarrierOutcome(ctx, "journal_fallback");
    return decorated;
  };
  if (!(deadlineMs > 0)) {
    reportWriteBarrier("skipped");
    return await fallbackJournalDrain("degraded");
  }
  const runEager = async () => {
    try {
      const result = await conflictNoticeSyncAndPeek(executor, ctx, {
        writtenPaths: [path57],
        eager: true,
        timeoutMs: deadlineMs,
        ...(conversationId !== void 0 ? {
          conversationId
        } : {})
      });
      switch (result.kind) {
        case "not-applicable":
          reportWriteBarrier("absent");
          return await fallbackJournalDrain("degraded");
        case "mount-passive":
          reportWriteBarrier("passive");
          return await fallbackJournalDrain("degraded");
        case "timed-out":
          {
            const timedOutReminder = result.reminder;
            if (timedOutReminder === void 0 || timedOutReminder.length === 0 || result.events.length === 0) {
              reportWriteBarrier("timeout");
              return await fallbackJournalDrain("timed_out");
            }
            const timedOutEventIds = result.events.map(event => event.eventId);
            if (isAbortSignalAborted()) {
              await releaseEagerEvents(timedOutEventIds);
              await noteDeferredForAbortRescue();
              reportWriteBarrier("timeout");
              return resultForModel;
            }
            const decoratedTimedOut = `${resultForModel}

${timedOutReminder}`;
            if ((await ackIfStillLive(timedOutEventIds)) === "aborted") {
              reportWriteBarrier("timeout");
              return resultForModel;
            }
            recordEagerBarrierOutcome(ctx, "attributed_timed_out");
            reportWriteBarrier("timeout");
            return decoratedTimedOut;
          }
        case "failed":
          reportWriteBarrier("error");
          return await fallbackJournalDrain("error");
        case "completed":
          break;
        default:
          {
            const _exhaustive = result;
            void _exhaustive;
            return resultForModel;
          }
      }
      const reminder = result.reminder;
      const eventIds = result.events.map(event => event.eventId);
      if (isAbortSignalAborted()) {
        await releaseEagerEvents(eventIds);
        await noteDeferredForAbortRescue();
        reportWriteBarrier(deadline.expired ? "timeout" : "synced");
        return resultForModel;
      }
      if (reminder === void 0 || reminder.length === 0) {
        reportWriteBarrier("synced");
        return await fallbackJournalDrain("clean");
      }
      const decorated = `${resultForModel}

${reminder}`;
      if ((await ackIfStillLive(eventIds)) === "aborted") {
        reportWriteBarrier(deadline.expired ? "timeout" : "synced");
        return resultForModel;
      }
      recordEagerBarrierOutcome(ctx, "attributed");
      try {
        logger93.info(ctx, "Local-sync eager conflict barrier attributed", {
          eventCount: eventIds.length
        });
      } catch {}
      reportWriteBarrier("synced");
      return decorated;
    } catch (error3) {
      logger93.warn(ctx, "Eager store conflict barrier failed", {
        error: error3
      });
      reportWriteBarrier("error");
      return await fallbackJournalDrain("error");
    }
  };
  return await Promise.race([runEager().finally(() => {
    if (raceOutcome === void 0) {
      raceOutcome = "eager";
    }
  }), delay(outerDeadlineMs).then(async () => {
    if (!claimRace("timeout")) {
      return await new Promise(() => {});
    }
    deadline.expired = true;
    await noteDeferredForAbortRescue();
    reportWriteBarrier("timeout");
    return resultForModel;
  })]);
}
var logger93, eagerStoreConflictBarrier, DEFAULT_WRITE_BARRIER_TIMEOUT_MS2;
var init_post_write_result_decoration = __esm({
  "../agent/dist/tools/core/edit/post-write-result-decoration.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist4();
    init_dist3();
    init_overridable_config();
    init_request_id();
    init_canvas_post_edit_diagnostics();
    logger93 = createLogger("@anysphere/agent");
    eagerStoreConflictBarrier = createCounter("agent.store.eager_barrier", {
      description: "Eager same-result agent-store conflict barrier outcomes."
    });
    DEFAULT_WRITE_BARRIER_TIMEOUT_MS2 = 2e3;
  }
});
var init_unified_diff_worker = __esm({
  "../agent/dist/tools/core/edit/unified-diff-worker.js"() {
    "use strict";
  }
});
function getPlanModeNonMarkdownEditErrorMessage(allTools) {
  const switchModeToolName = allTools.SWITCH_MODE?.name ?? "SwitchMode";
  return `Plan mode can only edit markdown files and canvas files. This edit was blocked because the target is not allowed in plan-mode. If the user wants implementation changes outside markdown or canvas files, use the ${switchModeToolName} tool with target_mode_id=agent first.`;
}
function assertPlanModeAllowsFileEdit(path57, stateHandler) {
  if (stateHandler.mode !== AgentMode.PLAN || isPlanModeAllowedEditPath(path57)) {
    return;
  }
  throw new ToolCallRejectedError(PLAN_MODE_NON_MARKDOWN_EDIT_ERROR);
}
function isSeaProcess() {
  return "sea" in process.versions;
}
function getPiscinaWorkerPool() {
  if (isSeaProcess()) {
    throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
  }
  if (_piscinaWorkerPool === void 0) {
    _piscinaWorkerPool = new Piscina({
      minThreads: Math.max(1, Math.floor(import_node_os26.default.availableParallelism() / 2)),
      maxThreads: Math.max(1, Math.floor(import_node_os26.default.availableParallelism() / 2)),
      execArgv: extension === "ts" ? ["--experimental-strip-types"] : void 0,
      env: sanitizedEnvForWorkers
    });
  }
  return _piscinaWorkerPool;
}
async function destroyDiffWorkerPool() {
  const pool = _piscinaWorkerPool;
  _piscinaWorkerPool = void 0;
  await pool?.destroy();
}
function createEditToolCall(editTool) {
  return new ToolCall({
    tool: {
      case: "editToolCall",
      value: editTool
    }
  });
}
function normalizeJsonPath(path57) {
  return typeof path57 === "string" ? [path57] : path57;
}
function keyMatches(actual, expected) {
  if (expected === "*") {
    return actual !== void 0;
  }
  return actual === expected;
}
function matchesJsonPath(info2, path57) {
  if (path57.length === 0) {
    return false;
  }
  const expectedKey = path57[path57.length - 1];
  if (!keyMatches(info2.key, expectedKey)) {
    return false;
  }
  const ancestors = path57.slice(0, -1);
  if (info2.stack.length !== ancestors.length + 1) {
    return false;
  }
  for (let i = 0; i < ancestors.length; i++) {
    const selector = ancestors[i];
    const stackElement = info2.stack[i + 1];
    if (!stackElement || !keyMatches(stackElement.key, selector)) {
      return false;
    }
  }
  return true;
}
async function renderEditResult(_ctx, {
  result
}, _props) {
  switch (result.case) {
    case "success":
      return createStringResult(result.value.message ?? "", false);
    case "fileNotFound":
      return createStringResult(`File not found: ${result.value.path}`, true);
    case "readPermissionDenied":
      return createStringResult(`Read permission denied: ${result.value.path}`, true);
    case "writePermissionDenied":
      if (result.value.isReadonly) {
        return createStringResult(ASK_MODE_MODEL_ERROR, true);
      }
      return createStringResult(result.value.error || `Write permission denied: ${result.value.path}`, true);
    case "rejected":
      if (result.value.reason === PLAN_MODE_NON_MARKDOWN_EDIT_ERROR) {
        return createStringResult(getPlanModeNonMarkdownEditErrorMessage(_props.allTools), true);
      }
      return createStringResult(`Rejected: ${result.value.reason}`, true);
    case "error":
      if ((result.value.modelVisibleError ?? result.value.error) === PLAN_MODE_NON_MARKDOWN_EDIT_ERROR) {
        return createStringResult(getPlanModeNonMarkdownEditErrorMessage(_props.allTools), true);
      }
      return createStringResult(`Error: ${result.value.modelVisibleError ?? result.value.error}`, true);
    case void 0:
      return createStringResult("Unknown error", true);
    default:
      {
        const _exhaustiveCheck = result;
        throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
      }
  }
}
function editTransformResultToEditResult(ctx, path57, result, options2) {
  const beforeFullFileContent = result.edit.beforeContentToReturn;
  const afterFullFileContent = result.edit.afterContentToReturn ?? result.modified;
  const exceedsFullFileTextLimit = (beforeFullFileContent?.length ?? 0) > EDIT_FULL_FILE_CONTENT_MAX_CHARS || afterFullFileContent.length > EDIT_FULL_FILE_CONTENT_MAX_CHARS;
  const omitByOption = options2?.omitBeforeAfterFileStates === true;
  const shouldOmitBeforeAfter = omitByOption || exceedsFullFileTextLimit;
  if (exceedsFullFileTextLimit && !omitByOption) {
    editCommonFullFileContentOmittedCounter.increment(ctx, 1);
  }
  const success = new EditSuccess({
    path: path57,
    beforeFullFileContent: shouldOmitBeforeAfter ? void 0 : beforeFullFileContent,
    afterFullFileContent: shouldOmitBeforeAfter ? void 0 : afterFullFileContent,
    linesAdded: result.edit.linesAdded,
    linesRemoved: result.edit.linesRemoved,
    diffString: result.edit.diffString,
    message: result.edit.resultForModel
  });
  return new EditResult({
    result: {
      case: "success",
      value: success
    }
  });
}
function isNotebookViewTypeResolutionError(errorMessage4) {
  return errorMessage4.includes("Missing viewType for");
}
async function performEdit(ctx, resourceAccessor, path57, transform2, meta, stateHandler) {
  const startTime = performance.now();
  editCommonPerformEditCounter.increment(ctx, 1);
  assertPlanModeAllowsFileEdit(path57, stateHandler);
  const readExecutor = resourceAccessor.get(readExecutorResource);
  try {
    const readArgs = new ReadArgs({
      path: path57,
      toolCallId: meta.toolCallId
    });
    const readExecId = generateSeededUuid(`${meta.toolCallId}-read`);
    let readResult;
    try {
      readResult = await readExecutor.execute(ctx, readArgs, {
        execId: readExecId,
        hookContextCollector: meta.hookContextCollector
      });
    } catch (error3) {
      const readError = error3 instanceof Error ? error3.message : String(error3);
      editCommonPerformEditErrorCounter.increment(ctx, 1, {
        error_type: "read_error"
      });
      throw new ToolCallError({
        clientVisibleErrorMessage: readError,
        modelVisibleErrorMessage: readError,
        error: readError
      });
    }
    if (readResult.result.case === void 0) {
      editCommonPerformEditErrorCounter.increment(ctx, 1, {
        error_type: "unknown"
      });
      throw new ToolCallError({
        clientVisibleErrorMessage: "Unknown error",
        modelVisibleErrorMessage: "Unknown error",
        error: "Unknown error"
      });
    }
    if (readResult.result.case !== "success") {
      switch (readResult.result.case) {
        case "fileNotFound":
          editCommonPerformEditErrorCounter.increment(ctx, 1, {
            error_type: "file_not_found"
          });
          throw new FileNotFoundError(path57, `File not found: ${path57}`, `File not found`);
        case "permissionDenied":
          editCommonPerformEditErrorCounter.increment(ctx, 1, {
            error_type: "read_permission_denied"
          });
          throw new ReadPermissionDeniedError(path57, `Read permission denied: ${path57}`, `Read permission denied: ${path57}`);
        case "invalidFile":
          editCommonPerformEditErrorCounter.increment(ctx, 1, {
            error_type: "invalid_file"
          });
          throw new InvalidFileError(path57, readResult.result.value.reason);
        case "error":
          {
            const readError = readResult.result.value.error;
            if (readError === WORKTREE_GUARD_ERROR) {
              throw new ToolCallUnexpectedEnvironmentError(readError);
            }
            if (isNotebookViewTypeResolutionError(readError)) {
              editCommonPerformEditErrorCounter.increment(ctx, 1, {
                error_type: "notebook_view_type_unresolved"
              });
              throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                error: readError,
                clientVisibleErrorMessage: readError,
                modelVisibleErrorMessage: NOTEBOOK_VIEW_TYPE_MODEL_ERROR
              });
            }
            if (readError.includes("Unable to resolve nonexistent file")) {
              editCommonPerformEditErrorCounter.increment(ctx, 1, {
                error_type: "file_not_found"
              });
              throw new FileNotFoundError(path57, readError, readError);
            }
            editCommonPerformEditErrorCounter.increment(ctx, 1, {
              error_type: "read_error"
            });
            throw new ToolCallError({
              clientVisibleErrorMessage: readError,
              modelVisibleErrorMessage: readError,
              error: readError
            });
          }
        case "rejected":
          {
            const rejectedReason = readResult.result.value.reason;
            if (rejectedReason.includes("Failed to find tool call context")) {
              editCommonPerformEditErrorCounter.increment(ctx, 1, {
                error_type: "read_error"
              });
              throw new ToolCallError({
                clientVisibleErrorMessage: `Edit rejected: ${rejectedReason}`,
                modelVisibleErrorMessage: rejectedReason,
                error: `Edit rejected: ${rejectedReason}`
              });
            }
            editCommonPerformEditErrorCounter.increment(ctx, 1, {
              error_type: "rejected"
            });
            throw new WriteRejectedError(path57, rejectedReason, `Edit rejected: ${rejectedReason}`);
          }
        default:
          {
            const _exhaustiveCheck = readResult.result;
            throw new Error(`Unhandled readResult.result: ${String(readResult.result)}`);
          }
      }
    }
    if (readResult.result.value.output.case !== "content") {
      editCommonPerformEditErrorCounter.increment(ctx, 1, {
        error_type: "binary_file"
      });
      throw new BinaryFileError("File is not a text file (binary data)", "File is not a text file (binary data)");
    }
    if (readResult.result.value.truncated) {
      editCommonPerformEditErrorCounter.increment(ctx, 1, {
        error_type: "file_too_large"
      });
      const fileSize = readResult.result.value.fileSize;
      const sizeText = fileSize > 0n ? ` (${fileSize} bytes)` : "";
      throw new FileTooLargeError(`File is too large to edit${sizeText}: ${path57}`, `File is too large to edit${sizeText}: only part of it could be read, so writing the edit would truncate it. Edit it with a shell command instead.`);
    }
    const originalContent = readResult.result.value.output.value;
    const normalizedContent = originalContent.replace(/\r\n/g, "\n");
    const transformResult = await transform2(ctx, normalizedContent);
    const modifiedContent = transformResult.modified;
    const writeResult = await performWrite(ctx, resourceAccessor, path57, modifiedContent, {
      ...transformResult.edit,
      originalContent
    }, meta, stateHandler);
    const latency = performance.now() - startTime;
    editCommonPerformEditLatencyHistogram.histogram(ctx, latency);
    editCommonPerformEditSuccessCounter.increment(ctx, 1);
    return writeResult;
  } catch (error3) {
    const latency = performance.now() - startTime;
    editCommonPerformEditLatencyHistogram.histogram(ctx, latency);
    editCommonPerformEditErrorCounter.increment(ctx, 1, {
      error_type: "exception"
    });
    throw error3;
  }
}
async function performWrite(ctx, resourceAccessor, path57, content, editInfo, meta, stateHandler) {
  editCommonPerformWriteCounter.increment(ctx, 1);
  assertPlanModeAllowsFileEdit(path57, stateHandler);
  const writeExecutor = resourceAccessor.get(writeExecutorResource);
  const writeArgs = new WriteArgs({
    path: path57,
    fileText: content,
    toolCallId: meta.toolCallId
  });
  const writeExecId = generateSeededUuid(`${meta.toolCallId}-write`);
  const writeResult = await writeExecutor.execute(ctx, writeArgs, {
    execId: writeExecId,
    hookContextCollector: meta.hookContextCollector,
    enableAgentStoreConflictNotices: meta.enableAgentStoreConflictNotices === true
  });
  if (writeResult.result.case === void 0) {
    editCommonPerformWriteErrorCounter.increment(ctx, 1, {
      error_type: "unknown"
    });
    throw new ToolCallError({
      clientVisibleErrorMessage: "Unknown error",
      modelVisibleErrorMessage: "Unknown error",
      error: "Unknown error"
    });
  }
  switch (writeResult.result.case) {
    case "success":
      {
        void stateHandler.recordFileState(writeResult.result.value.path, content, editInfo.originalContent);
        const resultForModel = await decoratePostWriteResultForModel(ctx, resourceAccessor, writeResult.result.value.path, editInfo.resultForModel, meta.toolCallId, {
          enableAgentStoreConflictNotices: meta.enableAgentStoreConflictNotices === true,
          writeBarrierTimeoutMs: meta.writeBarrierTimeoutMs,
          onWriteBarrier: meta.onWriteBarrier
        });
        return {
          modified: content,
          edit: {
            resultForModel,
            linesAdded: editInfo.linesAdded,
            linesRemoved: editInfo.linesRemoved,
            diffString: editInfo.diffString,
            beforeContentToReturn: editInfo.beforeContentToReturn ?? editInfo.originalContent,
            afterContentToReturn: editInfo.afterContentToReturn ?? content
          }
        };
      }
    case "permissionDenied":
      {
        editCommonPerformWriteErrorCounter.increment(ctx, 1, {
          error_type: "permission_denied"
        });
        const permissionDenied = writeResult.result.value;
        const detail = permissionDenied.error ? `: ${permissionDenied.error}` : "";
        throw new WritePermissionDeniedError(path57, permissionDenied.isReadonly ?? false, `Write permission denied: ${path57}${detail}`, `Write permission denied: ${path57}${detail}`);
      }
    case "noSpace":
      editCommonPerformWriteErrorCounter.increment(ctx, 1, {
        error_type: "no_space"
      });
      throw new CustomToolCallError(ToolErrorClassification.BAD_USER_DEVICE_STATE, {
        clientVisibleErrorMessage: "No space left on device",
        modelVisibleErrorMessage: "No space left on device",
        error: "No space left on device"
      });
    case "rejected":
      {
        const writeRejectedReason = writeResult.result.value.reason;
        if (writeRejectedReason.includes("Failed to find tool call context")) {
          editCommonPerformWriteErrorCounter.increment(ctx, 1, {
            error_type: "write_error"
          });
          throw new ToolCallError({
            clientVisibleErrorMessage: `Edit rejected: ${writeRejectedReason}`,
            modelVisibleErrorMessage: writeRejectedReason,
            error: `Edit rejected: ${writeRejectedReason}`
          });
        }
        editCommonPerformWriteErrorCounter.increment(ctx, 1, {
          error_type: "rejected"
        });
        throw new WriteRejectedError(path57, writeRejectedReason, `Edit rejected: ${writeRejectedReason}`);
      }
    case "error":
      {
        const writeError = writeResult.result.value.error;
        if (writeError === WORKTREE_GUARD_ERROR) {
          throw new ToolCallUnexpectedEnvironmentError(writeError);
        }
        if (isNotebookViewTypeResolutionError(writeError)) {
          editCommonPerformWriteErrorCounter.increment(ctx, 1, {
            error_type: "notebook_view_type_unresolved"
          });
          throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
            error: writeError,
            clientVisibleErrorMessage: writeError,
            modelVisibleErrorMessage: NOTEBOOK_VIEW_TYPE_MODEL_ERROR
          });
        }
        editCommonPerformWriteErrorCounter.increment(ctx, 1, {
          error_type: "write_error"
        });
        throw new ToolCallError({
          clientVisibleErrorMessage: writeError,
          modelVisibleErrorMessage: writeError,
          error: writeError
        });
      }
    default:
      {
        const _exhaustiveCheck = writeResult.result;
        throw new Error(`Unhandled writeResult.result: ${String(writeResult.result)}`);
      }
  }
}
function findOccurrencesIgnoringWhitespace(needle, haystack, eolSequence = "\n") {
  const usesCLRF = eolSequence === "\r\n";
  const normalise = s3 => s3.replace(/\r\n/g, "\n");
  haystack = normalise(haystack);
  needle = normalise(needle);
  const needleLinesRaw = needle.split("\n");
  const needleLines = needleLinesRaw.map(l => l.trim());
  if (needleLines.length === 0) return [];
  const hayLines = haystack.split("\n");
  const hayLinesTrimmed = hayLines.map(l => l.trim());
  const lineStartOffsets = [];
  let running = 0;
  for (const line of hayLines) {
    lineStartOffsets.push(running);
    running += line.length + (usesCLRF ? 2 : 1);
  }
  const hits = [];
  outer: for (let startLine = 0; startLine <= hayLines.length - needleLines.length; startLine++) {
    let startCharIndexOnFirstLine = 0;
    let endCharIndexOnLastLineExclusive = 0;
    for (let lineIdx = 0; lineIdx < needleLines.length; lineIdx++) {
      const currLineTrimmed = hayLinesTrimmed[startLine + lineIdx];
      const currLineUntrimmed = hayLines[startLine + lineIdx];
      const isFirstLine = lineIdx === 0;
      const isLastLine = lineIdx === needleLines.length - 1;
      let linesMatch = currLineTrimmed === needleLines[lineIdx];
      if (isFirstLine) {
        linesMatch = currLineTrimmed.endsWith(needleLines[lineIdx]);
        if (linesMatch) {
          startCharIndexOnFirstLine = currLineUntrimmed.lastIndexOf(needleLines[lineIdx]);
          if (currLineTrimmed === needleLines[lineIdx]) {
            startCharIndexOnFirstLine = 0;
          }
        }
      }
      if (isLastLine) {
        if (isFirstLine && linesMatch && currLineTrimmed !== needleLines[lineIdx]) {
          continue outer;
        }
        linesMatch = currLineTrimmed.startsWith(needleLines[lineIdx]);
        if (linesMatch) {
          endCharIndexOnLastLineExclusive = currLineUntrimmed.indexOf(needleLines[lineIdx]) + needleLines[lineIdx].length;
          if (currLineTrimmed === needleLines[lineIdx]) {
            endCharIndexOnLastLineExclusive = currLineUntrimmed.length;
          }
        }
      }
      if (!linesMatch) continue outer;
    }
    const startChar = lineStartOffsets[startLine] + startCharIndexOnFirstLine;
    const endLine = startLine + needleLines.length - 1;
    const end = lineStartOffsets[endLine] + endCharIndexOnLastLineExclusive;
    hits.push({
      startCharIndexZeroIndexed: startChar,
      endCharIndexExclusiveZeroIndexed: end
    });
  }
  return hits;
}
function findStringMatches(ctx, text4, searchString, useWhitespaceInsensitiveFallback = true, eolSequence = "\n") {
  if (text4 === "") {
    if (searchString === "") {
      return {
        matches: [{
          startCharIndexZeroIndexed: 0,
          endCharIndexExclusiveZeroIndexed: 0
        }],
        usedWhitespaceInsensitive: false
      };
    }
    return {
      matches: [],
      usedWhitespaceInsensitive: false
    };
  }
  if (text4 !== "" && searchString === "") {
    logger94.error(ctx, "[editV2SearchReplace] Search string is empty but text is not");
    return {
      matches: [],
      usedWhitespaceInsensitive: false
    };
  }
  const matches = [];
  let pos = 0;
  while (true) {
    pos = text4.indexOf(searchString, pos);
    if (pos === -1) break;
    matches.push({
      startCharIndexZeroIndexed: pos,
      endCharIndexExclusiveZeroIndexed: pos + searchString.length
    });
    pos += searchString.length;
  }
  if (matches.length > 0) {
    return {
      matches,
      usedWhitespaceInsensitive: false
    };
  }
  if (!useWhitespaceInsensitiveFallback) {
    return {
      matches: [],
      usedWhitespaceInsensitive: false
    };
  }
  const whitespaceInsensitiveMatches = findOccurrencesIgnoringWhitespace(searchString, text4, eolSequence);
  return {
    matches: whitespaceInsensitiveMatches,
    usedWhitespaceInsensitive: true
  };
}
function replaceAllMatches(text4, matches, newString) {
  const matchesInReverseOrder = matches.sort((a, b2) => b2.startCharIndexZeroIndexed - a.startCharIndexZeroIndexed);
  for (const match2 of matchesInReverseOrder) {
    let startIndex = match2.startCharIndexZeroIndexed;
    let endIndex = match2.endCharIndexExclusiveZeroIndexed;
    if (newString === "") {
      const lineStart = text4.lastIndexOf("\n", startIndex - 1) + 1;
      if (/^\s*$/.test(text4.slice(lineStart, startIndex))) {
        startIndex = lineStart;
      }
      const nextNL = text4.indexOf("\n", endIndex);
      if (nextNL !== -1 && /^\s*$/.test(text4.slice(endIndex, nextNL))) {
        endIndex = nextNL + 1;
      }
      if (nextNL === -1 && /^\s*$/.test(text4.slice(endIndex))) {
        endIndex = text4.length;
        if (startIndex > 0 && text4.charCodeAt(startIndex - 1) === 10) {
          startIndex -= 1;
          if (startIndex > 0 && text4.charCodeAt(startIndex - 1) === 13) {
            startIndex -= 1;
          }
        }
      }
    }
    text4 = text4.slice(0, startIndex) + newString + text4.slice(endIndex);
  }
  return text4;
}
function normalizeLineEndings(text4, eolSequence) {
  return text4.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").join(eolSequence);
}
function inferFilePathFromPatch(patchContent) {
  const lines2 = patchContent.split("\n");
  lines2.pop();
  for (const line of lines2) {
    const trimmedLine = line.trim();
    const headerMatch = PATCH_FILE_HEADER_REGEX.exec(trimmedLine);
    if (headerMatch !== null) {
      const candidate = headerMatch[1].trim();
      if (candidate.length > 0) {
        return candidate;
      }
    }
  }
  return void 0;
}