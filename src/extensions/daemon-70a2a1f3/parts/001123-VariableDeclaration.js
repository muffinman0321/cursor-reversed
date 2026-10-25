var init_await = __esm({
  "../agent/dist/tools/core/await.js"() {
    "use strict";

    import_node_buffer3 = require("node:buffer");
    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_await_tool_pb();
    init_ls_exec_pb();
    init_read_exec_pb();
    init_subagent_exec_pb();
    init_dist3();
    init_index_esm();
    init_zod();
    init_shim();
    init_request_id();
    init_common4();
    init_core2();
    init_lenient_number();
    init_tool_execution_timeout();
    init_background_shell_lifecycle();
    __addDisposableResource77 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources77 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    logger91 = createLogger("await-tool");
    DEFAULT_BLOCK_UNTIL_MS = 3e4;
    SHELL_CHECK_SLICE_MS = 250;
    AWAIT_TOOL_MODEL_NAME_DEFAULT = "Await";
    AWAIT_TOOL_MODEL_NAME_SHELL_ONLY = "AwaitShell";
    WAITING_FOR_SUBAGENT_DESCRIPTION = "Set this to true if you are waiting for subagent(s) to complete. Remember you should NOT be doing this and instead end your turn or do parallel work.";
    WAITING_FOR_SUBAGENT_ERROR = "You should NOT wait for subagents to complete. End your turn instead; completions are queued, or do parallel work.";
    taskIdAlias = defineShim({
      name: "await_task_id_alias"
    });
    terminalPathAlias = defineShim({
      name: "await_terminal_path_alias",
      refusalReasons: ["not_a_terminal_path"]
    });
    noneTaskId = defineShim({
      name: "await_none_task_id"
    });
    SHELL_RUNNING_FOR_MS_REFRESH_MS = 5e3;
    SHELL_CLOCK_SKEW_TOLERANCE_MS = 1e3;
    WAKE_REASON_CONTEXT_INJECTION = "context_injection";
    snapshotReadSequence = 0;
    createAwaitTool = (resourceAccessor, options2, promptVersion) => {
      promptVersion = promptVersion ?? "latest";
      const baseEnableSubagentAwaiting = options2.enableSubagentAwaiting === true;
      const useTrainingShellOnlyPrompt = options2.useTrainingShellOnlyPrompt === true;
      const enableAwaitForSubagents = options2.enableAwaitForSubagents !== false;
      const enableSubagentAwaiting = baseEnableSubagentAwaiting && enableAwaitForSubagents && !useTrainingShellOnlyPrompt;
      const modelFacingToolName = !enableSubagentAwaiting && !useTrainingShellOnlyPrompt ? AWAIT_TOOL_MODEL_NAME_SHELL_ONLY : AWAIT_TOOL_MODEL_NAME_DEFAULT;
      const includeWaitingForSubagentSignal = options2.fixClaudeSubagentAwait === true && modelFacingToolName === AWAIT_TOOL_MODEL_NAME_SHELL_ONLY;
      const enableBoundedSubagentAwait = options2.enableBoundedSubagentAwait === true;
      const enableJobCompletionNotifications = options2.enableJobCompletionNotifications === true;
      const promptCacheTTLMs = options2.promptCacheTTLMs;
      const enableAwaitTerminalPathCompat = options2.enableAwaitTerminalPathCompat === true;
      const defaultBlockUntilMs = options2.defaultBlockUntilMs ?? DEFAULT_BLOCK_UNTIL_MS;
      const requireBlockUntilMs = options2.requireBlockUntilMs === true;
      const perCallLimitMs = resolvePerCallLimitMs(options2.perCallLimitMs);
      const idArg = awaitIdArgName({
        enableSubagentAwaiting,
        useTrainingShellOnlyPrompt
      });
      const baseParametersSchema3 = buildAwaitParametersSchema({
        enableSubagentAwaiting,
        defaultBlockUntilMs,
        requireBlockUntilMs,
        useTrainingShellOnlyPrompt,
        includeWaitingForSubagentSignal,
        perCallLimitMs,
        machineIds: options2.machineIds,
        machineIdParameterSchema: options2.machineIdParameterSchema
      });
      const parsingParametersSchema = external_exports.preprocess(rawArgs => normalizeAwaitArgsInput(rawArgs, {
        enableAwaitTerminalPathCompat
      }), baseParametersSchema3);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource77(env_1, createSpan(parentCtx.withName("awaitExecute")), false);
          const ctx = spanCtxt.ctx;
          const machineId = resolveMachineIdArgument(options2.machineIds, rawArgs);
          const writtenTaskId = rawArgs.task_id ?? rawArgs.shell_id ?? "";
          const taskId = normalizeAwaitTaskId(writtenTaskId);
          if (taskId === "" && writtenTaskId.trim() !== "") {
            const shims = new ShimCall();
            shims.report(noneTaskId.applied(taskId));
            shims.flush(ctx);
          }
          const blockUntilMs = Math.min(toPositiveInt(rawArgs.block_until_ms, defaultBlockUntilMs), options2.maxBlockUntilMs ?? Number.POSITIVE_INFINITY);
          const args = new AwaitArgs({
            taskId,
            blockUntilMs,
            regex: rawArgs.pattern
          });
          const baseToolCall = new AwaitToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(ctx, createAwaitToolCall(baseToolCall), meta.toolCallId, async toolCtx => {
            if (includeWaitingForSubagentSignal && rawArgs.waiting_for_subagent === true) {
              throw waitingForSubagentError();
            }
            const startMs = Date.now();
            const deadlineMs = startMs + blockUntilMs;
            const steerSignal = meta.contextInjectionSignal;
            if (!taskId) {
              if (blockUntilMs === 0) {
                throw new ToolCallArgParseError(`Invalid arguments:
${idArg}: ${idlessZeroWaitMessage(idArg)}`);
              }
              const sleepStartMs = Date.now();
              logger91.debug(ctx, "nal.await_stall.sleep_start", {
                blockUntilMs,
                callId: meta.toolCallId
              });
              const sleepOutcome = await sleepOrAbortOrSteerRelease(toolCtx, blockUntilMs, steerSignal);
              const actualSleepMs = Date.now() - sleepStartMs;
              logger91.debug(ctx, "nal.await_stall.sleep_completed", {
                blockUntilMs,
                actualSleepMs,
                sleepOutcome,
                callId: meta.toolCallId
              });
              const runtimeMs = sleepOutcome === "steer_release" ? actualSleepMs : blockUntilMs;
              return new AwaitResult({
                result: {
                  case: "success",
                  value: new AwaitSuccess({
                    awaitResult: {
                      case: "complete",
                      value: new AwaitTaskComplete({
                        taskId: "",
                        runtimeMs: BigInt(runtimeMs),
                        outputFilePath: "",
                        outputLength: BigInt(0),
                        regexRequested: false,
                        regexMatch: void 0,
                        wakeReason: sleepOutcome === "steer_release" ? WAKE_REASON_CONTEXT_INJECTION : void 0
                      })
                    }
                  })
                }
              });
            }
            const regexRequested = rawArgs.pattern !== void 0 && rawArgs.pattern.trim().length > 0;
            const regex = buildRegex(rawArgs.pattern);
            if (!isShellTaskId(taskId)) {
              if (!enableSubagentAwaiting) {
                throw waitingForSubagentError();
              }
              if (regexRequested) {
                throw new ToolCallArgParseError("Regex awaiting is not available for subagents. Run Await without regex, or await a shell task id instead.");
              }
              const parentConversationId = getConversationId(toolCtx);
              if ((parentConversationId ?? "").trim().length === 0) {
                throw new Error("Awaiting subagent tasks requires a non-empty conversationId in the agent context");
              }
              let fallbackTranscriptPath;
              const getFallbackTranscriptPath = async () => {
                if (fallbackTranscriptPath !== void 0) {
                  return fallbackTranscriptPath;
                }
                fallbackTranscriptPath = options2.agentTranscriptsFolder ? await resolveSubagentTranscriptPath(toolCtx, resourceAccessor, taskId, options2.agentTranscriptsFolder, meta.toolCallId, parentConversationId) : void 0;
                return fallbackTranscriptPath;
              };
              const readSubagentTranscriptSnapshot = async path57 => path57 ? readSnapshot(toolCtx, resourceAccessor, path57, meta.toolCallId).catch(() => ({
                exists: false,
                content: "",
                outputLength: 0
              })) : {
                exists: false,
                content: "",
                outputLength: 0
              };
              const buildSubagentAwaitSuccess = awaitResult => new AwaitResult({
                result: {
                  case: "success",
                  value: new AwaitSuccess({
                    awaitResult
                  })
                }
              });
              const [awaitCtx, cancelAwait] = toolCtx.withCancel();
              const rawSubagentAwaitPromise = (async () => {
                if (enableBoundedSubagentAwait) {
                  const subagentAwaitExecutor = resourceAccessor.get(subagentAwaitExecutorResource);
                  return await subagentAwaitExecutor.execute(awaitCtx, new SubagentAwaitArgs({
                    agentId: taskId,
                    timeoutMs: blockUntilMs
                  }));
                }
                const subagentExecutor = (() => {
                  try {
                    return resourceAccessor.get(subagentExecutorResource);
                  } catch {
                    throw new Error("Awaiting subagent ids is not available in this environment (subagent executor resource is not registered).");
                  }
                })();
                logger91.debug(toolCtx, "nal.await_stall.legacy_subagent_fallback", {
                  taskId,
                  blockUntilMs,
                  callId: meta.toolCallId,
                  reason: "bounded_await_disabled_for_client"
                });
                const legacyTimeoutMs = blockUntilMs === 0 ? 1 : blockUntilMs;
                const legacyCtx = toolCtx.withTimeout(legacyTimeoutMs);
                const legacyResult = await subagentExecutor.execute(legacyCtx, new SubagentArgs({
                  toolCallId: meta.toolCallId,
                  resumeAgentId: taskId,
                  parentConversationId,
                  prompt: "",
                  readonly: true,
                  runInBackground: false,
                  subagentType: options2.defaultSubagentType ?? "generalPurpose",
                  modelId: options2.defaultModelId ?? "default-model"
                }));
                switch (legacyResult.result.case) {
                  case "success":
                    {
                      const success = legacyResult.result.value;
                      return new SubagentAwaitResult({
                        result: {
                          case: "complete",
                          value: new SubagentAwaitComplete({
                            agentId: success.agentId || taskId,
                            finalMessage: success.finalMessage,
                            transcriptPath: await getFallbackTranscriptPath(),
                            toolCallCount: success.toolCallCount
                          })
                        }
                      });
                    }
                  case "error":
                    {
                      const subagentError = legacyResult.result.value;
                      const errorMessage4 = subagentError.error || "";
                      if (isTimeoutLikeError(errorMessage4)) {
                        return new SubagentAwaitResult({
                          result: {
                            case: "stillRunning",
                            value: new SubagentAwaitStillRunning({
                              agentId: subagentError.agentId || taskId,
                              transcriptPath: await getFallbackTranscriptPath()
                            })
                          }
                        });
                      }
                      if (isNoRunningBackgroundSubagentError(errorMessage4)) {
                        return new SubagentAwaitResult({
                          result: {
                            case: "notFound",
                            value: new SubagentAwaitNotFound({
                              agentId: subagentError.agentId || taskId
                            })
                          }
                        });
                      }
                      return new SubagentAwaitResult({
                        result: {
                          case: "error",
                          value: new SubagentAwaitError({
                            agentId: subagentError.agentId || taskId,
                            error: errorMessage4
                          })
                        }
                      });
                    }
                  case void 0:
                    return new SubagentAwaitResult({
                      result: {
                        case: "error",
                        value: new SubagentAwaitError({
                          agentId: taskId,
                          error: "Unknown legacy subagent await result"
                        })
                      }
                    });
                  default:
                    {
                      const _exhaustive = legacyResult.result;
                      throw new Error(`Unhandled legacy subagent result case: ${_exhaustive}`);
                    }
                }
              })();
              let subagentWaitSteerReleased = false;
              let subagentAwaitResult;
              {
                let unsubscribeSteer;
                const steerReleasePromise = new Promise(resolve31 => {
                  if (steerSignal === void 0) {
                    return;
                  }
                  if (steerSignal.hasPendingUserInjections()) {
                    resolve31("steer_release");
                    return;
                  }
                  unsubscribeSteer = steerSignal.onUserInjectionAdmitted(() => {
                    resolve31("steer_release");
                  });
                });
                try {
                  const raced = await Promise.race([rawSubagentAwaitPromise.then(result => ({
                    kind: "result",
                    result
                  }), error3 => ({
                    kind: "error",
                    error: error3
                  })), steerReleasePromise.then(() => ({
                    kind: "steer_release"
                  }))]);
                  if (raced.kind === "error") {
                    throw raced.error;
                  }
                  if (raced.kind === "steer_release") {
                    subagentWaitSteerReleased = true;
                    cancelAwait();
                    rawSubagentAwaitPromise.catch(() => void 0);
                    subagentAwaitResult = new SubagentAwaitResult({
                      result: {
                        case: "stillRunning",
                        value: new SubagentAwaitStillRunning({
                          agentId: taskId,
                          transcriptPath: await getFallbackTranscriptPath()
                        })
                      }
                    });
                  } else {
                    subagentAwaitResult = raced.result;
                  }
                } finally {
                  unsubscribeSteer?.();
                }
              }
              throwIfAborted(toolCtx);
              switch (subagentAwaitResult.result.case) {
                case "complete":
                  {
                    const complete = subagentAwaitResult.result.value;
                    const transcriptPath = complete.transcriptPath ?? (await getFallbackTranscriptPath());
                    const transcriptSnapshot = await readSubagentTranscriptSnapshot(transcriptPath);
                    const runtimeMs = Math.max(0, Date.now() - startMs);
                    return buildSubagentAwaitSuccess({
                      case: "complete",
                      value: new AwaitTaskComplete({
                        taskId,
                        runtimeMs: BigInt(runtimeMs),
                        outputFilePath: transcriptPath ?? "",
                        outputLength: BigInt(transcriptSnapshot.outputLength),
                        regexRequested: false,
                        regexMatch: void 0
                      })
                    });
                  }
                case "stillRunning":
                  {
                    const stillRunning = subagentAwaitResult.result.value;
                    const transcriptPath = stillRunning.transcriptPath ?? (await getFallbackTranscriptPath());
                    const transcriptSnapshot = await readSubagentTranscriptSnapshot(transcriptPath);
                    const runtimeMs = Math.max(0, Date.now() - startMs);
                    return buildSubagentAwaitSuccess({
                      case: "stillRunning",
                      value: new AwaitTaskStillRunning({
                        taskId,
                        runtimeMs: BigInt(runtimeMs),
                        outputFilePath: transcriptPath ?? "",
                        outputLength: BigInt(transcriptSnapshot.outputLength),
                        regexRequested: false,
                        regexMatch: void 0,
                        wakeReason: subagentWaitSteerReleased ? WAKE_REASON_CONTEXT_INJECTION : void 0
                      })
                    });
                  }
                case "notFound":
                  {
                    const transcriptPath = await getFallbackTranscriptPath();
                    const transcriptSnapshot = await readSubagentTranscriptSnapshot(transcriptPath);
                    if (transcriptSnapshot.exists) {
                      const runtimeMs = Math.max(0, Date.now() - startMs);
                      return buildSubagentAwaitSuccess({
                        case: "complete",
                        value: new AwaitTaskComplete({
                          taskId,
                          runtimeMs: BigInt(runtimeMs),
                          outputFilePath: transcriptPath ?? "",
                          outputLength: BigInt(transcriptSnapshot.outputLength),
                          regexRequested: false,
                          regexMatch: void 0
                        })
                      });
                    }
                    throw new Error("Subagent not found");
                  }
                case "error":
                  {
                    const errorMessage4 = subagentAwaitResult.result.value.error || "";
                    if (isTimeoutLikeError(errorMessage4) || isNoRunningBackgroundSubagentError(errorMessage4)) {
                      throwIfAborted(toolCtx);
                    }
                    const reason = errorMessage4.replace(/^\[([a-z_]+)\](?:\s|$)/, "");
                    throw new Error(reason.length > 0 ? `Subagent ${taskId} failed: ${reason}` : `Subagent ${taskId} failed`);
                  }
                case void 0:
                  throw new Error("Unknown subagent await result");
                default:
                  {
                    const _exhaustive = subagentAwaitResult.result;
                    throw new Error(`Unhandled subagent await result case: ${_exhaustive}`);
                  }
              }
            }
            const terminalsFolder = resolveTerminalsFolder({
              terminalsFolder: options2.terminalsFolder,
              machineId
            });
            const outputPath = terminalsFolder ? normalizePathJoin(terminalsFolder, `${taskId}.txt`) : "";
            if (!outputPath) {
              throw new Error("Cannot await shell task: terminals folder is unavailable");
            }
            let steerReleasedMidSleep = false;
            let runningForMsHeader;
            while (true) {
              throwIfAborted(toolCtx);
              const snapshot = await readSnapshot(toolCtx, resourceAccessor, outputPath, meta.toolCallId, machineId).catch(error3 => {
                throw new Error(error3 instanceof Error ? error3.message : "Failed to read shell output");
              });
              if (!snapshot.exists) {
                throw new Error(`No shell found for id ${taskId}`);
              }
              const footer = snapshot.exists ? parseShellFooter(snapshot.content) : {
                isComplete: false,
                runtimeMs: void 0,
                exitCode: void 0
              };
              const runningForMs = snapshot.exists ? parseShellRunningForMs(snapshot.content) : void 0;
              const nowMs = Date.now();
              if (runningForMs !== void 0 && runningForMs !== runningForMsHeader?.runningForMs) {
                runningForMsHeader = {
                  runningForMs,
                  readAtMs: nowMs
                };
              }
              const runtimeMs = footer.runtimeMs ?? (!footer.isComplete && runningForMsHeader !== void 0 ? runningShellAgeMs(nowMs, parseShellStartedAtMs(snapshot.content), runningForMsHeader) : runningForMs) ?? Math.max(0, nowMs - startMs);
              const regexSearchContent = extractShellBodyBetweenMetadataDelimiters(snapshot.content);
              const shellRegexMatch = getRegexMatch(regex, regexSearchContent);
              const matchedRegex = snapshot.exists && shellRegexMatch.matched;
              const regexMatch = regexRequested && shellRegexMatch.matched ? truncateMiddle(shellRegexMatch.firstMatch) : void 0;
              if (footer.isComplete) {
                const frontmatterStatus = parseShellFrontmatterStatus(snapshot.content);
                if (frontmatterStatus === "succeeded" || frontmatterStatus === "failed" || frontmatterStatus === "aborted") {
                  const shellAborted = frontmatterStatus === "aborted";
                  recordBackgroundShellExited(toolCtx, taskId, {
                    exitCode: shellAborted ? null : footer.exitCode ?? null,
                    aborted: shellAborted
                  });
                }
                return new AwaitResult({
                  result: {
                    case: "success",
                    value: new AwaitSuccess({
                      awaitResult: {
                        case: "complete",
                        value: new AwaitTaskComplete({
                          taskId,
                          runtimeMs: BigInt(Math.max(0, runtimeMs)),
                          outputFilePath: outputPath,
                          outputLength: BigInt(snapshot.outputLength),
                          regexRequested,
                          regexMatch,
                          exitCode: footer.exitCode
                        })
                      }
                    })
                  }
                });
              }
              if (matchedRegex) {
                return new AwaitResult({
                  result: {
                    case: "success",
                    value: new AwaitSuccess({
                      awaitResult: {
                        case: "stillRunning",
                        value: new AwaitTaskStillRunning({
                          taskId,
                          runtimeMs: BigInt(Math.max(0, runtimeMs)),
                          outputFilePath: outputPath,
                          outputLength: BigInt(snapshot.outputLength),
                          regexRequested,
                          regexMatch
                        })
                      }
                    })
                  }
                });
              }
              const timedOut = blockUntilMs === 0 || Date.now() >= deadlineMs;
              const steerReleased = steerReleasedMidSleep || steerSignal?.hasPendingUserInjections() === true;
              if (timedOut || steerReleased) {
                return new AwaitResult({
                  result: {
                    case: "success",
                    value: new AwaitSuccess({
                      awaitResult: {
                        case: "stillRunning",
                        value: new AwaitTaskStillRunning({
                          taskId,
                          runtimeMs: BigInt(Math.max(0, runtimeMs)),
                          outputFilePath: outputPath,
                          outputLength: BigInt(snapshot.outputLength),
                          regexRequested,
                          regexMatch,
                          wakeReason: steerReleased ? WAKE_REASON_CONTEXT_INJECTION : void 0
                        })
                      }
                    })
                  }
                });
              }
              const sliceOutcome = await sleepOrAbortOrSteerRelease(toolCtx, SHELL_CHECK_SLICE_MS, steerSignal);
              if (sliceOutcome === "steer_release") {
                steerReleasedMidSleep = true;
              }
            }
          }, result => createAwaitToolCall(new AwaitToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources77(env_1);
        }
      };
      const render2 = async (_ctx, output, _props) => {
        const formatSleepLine = runtimeMs => {
          const ms2 = toNumberLike(runtimeMs ?? BigInt(0));
          if (ms2 <= 0) {
            return "Slept briefly.";
          }
          const seconds = Math.max(1, Math.ceil(ms2 / 1e3));
          return `Slept for ${seconds}s.`;
        };
        const formatRegexLine = value => {
          if (!value.regexRequested) {
            return "";
          }
          if (value.regexMatch !== void 0 && value.regexMatch.length > 0) {
            return `Pattern matched: ${value.regexMatch ?? ""}`.trimEnd();
          }
          return "Pattern did NOT match.";
        };
        const normalizedResult = normalizeAwaitResult(output.result);
        switch (normalizedResult.case) {
          case "complete":
            {
              const value = normalizedResult.value;
              if (value.taskId.trim().length === 0) {
                const sleepLine = formatSleepLine(value.runtimeMs);
                return createStringResult(value.wakeReason === WAKE_REASON_CONTEXT_INJECTION ? `${sleepLine} Sleep released early: a new user message is arriving.` : sleepLine);
              }
              const regexLine = formatRegexLine(value);
              const shellExitCode = isShellTaskId(value.taskId) ? value.exitCode : void 0;
              let firstLine;
              if (isShellTaskId(value.taskId)) {
                const runtimeMs = (value.runtimeMs ?? BigInt(0)).toString();
                const exitCodeText = shellExitCode !== void 0 ? String(shellExitCode) : "unknown";
                firstLine = `Task completed in ${runtimeMs}ms with exit code: ${exitCodeText}.`;
              } else {
                firstLine = "Task complete.";
              }
              if (regexLine.length > 0) {
                firstLine = `${firstLine} ${regexLine}`;
              }
              return createStringResult(`${firstLine}
output_file_path: ${value.outputFilePath}
output_length: ${value.outputLength.toString()}`);
            }
          case "stillRunning":
            {
              const value = normalizedResult.value;
              const regexLine = formatRegexLine(value);
              let firstLine = isShellTaskId(value.taskId) ? `Task still running after ${(value.runtimeMs ?? BigInt(0)).toString()}ms...` : "Task still running.";
              if (value.wakeReason === WAKE_REASON_CONTEXT_INJECTION) {
                firstLine = `${firstLine} Wait released early: a new user message is arriving.`;
              }
              const firstLineWithRegex = regexLine.length > 0 ? `${firstLine} ${regexLine}` : firstLine;
              return createStringResult(`${firstLineWithRegex}
output_file_path: ${value.outputFilePath}
output_length: ${value.outputLength.toString()}`);
            }
          case "error":
            return createStringResult(`Error awaiting task: ${normalizedResult.value.error}`);
          case void 0:
            return createStringResult("Unknown error");
        }
      };
      function getDescription6(args) {
        const {
          version: version4,
          enableSubagentAwaiting: enableSubagentAwaiting2,
          hasShell,
          taskToolName,
          enableJobCompletionNotifications: enableJobCompletionNotifications2,
          promptCacheTTLMs: promptCacheTTLMs2
        } = args;
        if (useTrainingShellOnlyPrompt) {
          return "Poll a background shell.";
        }
        switch (version4) {
          case "cursor-0226":
          case "dsv3-1205":
          case "dsv3-1018":
          case "gpt5-codex":
          case "codex-cloud":
          case "latest":
          case "haiku":
            return enableJobCompletionNotifications2 ? buildNotifyFirstAwaitDescription({
              enableSubagentAwaiting: enableSubagentAwaiting2,
              hasShell,
              toolName: modelFacingToolName,
              taskToolName,
              promptCacheTTLMs: promptCacheTTLMs2,
              perCallLimitMs
            }) : buildLegacyAwaitDescription({
              enableSubagentAwaiting: enableSubagentAwaiting2,
              hasShell
            });
          default:
            {
              const _exhaustive = version4;
              throw new Error(`Unhandled version: ${_exhaustive}`);
            }
        }
      }
      return createZodAgentTool("AWAIT", {
        name: modelFacingToolName,
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Use to sleep and check shell progress. Never sleep using shell."
        },
        descriptionGenerator: props => {
          const shellToolName = props.allTools.SHELL?.name;
          const taskToolName = props.allTools.TASK?.name;
          const mentionSubagents = enableSubagentAwaiting && taskToolName !== void 0;
          const hasShellTool = shellToolName !== void 0;
          const description3 = getDescription6({
            version: promptVersion,
            enableSubagentAwaiting: mentionSubagents,
            hasShell: hasShellTool,
            taskToolName,
            enableJobCompletionNotifications,
            promptCacheTTLMs
          });
          return description3;
        },
        parameters: baseParametersSchema3,
        execute: withSafeParsedArgs(parsingParametersSchema, execute, createAwaitToolCall(new AwaitToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createAwaitToolCall(new AwaitToolCall({
            result: new AwaitResult({
              result: {
                case: "error",
                value: new AwaitError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
function isAbsoluteCrossPlatform(filePath) {
  return import_node_path84.default.posix.isAbsolute(filePath) || import_node_path84.default.win32.isAbsolute(filePath);
}
function normalizeFilePathForCodeLineage(filePath, projectFolder, osPlatform) {
  const trimmedPath = filePath.trim();
  if (trimmedPath.length === 0) {
    return trimmedPath;
  }
  const pathModule = osPlatform?.toLowerCase().includes("windows") === true ? import_node_path84.default.win32 : import_node_path84.default.posix;
  let normalizedPath = trimmedPath;
  if (projectFolder !== void 0 && isAbsoluteCrossPlatform(trimmedPath) && isAbsoluteCrossPlatform(projectFolder)) {
    const relativePath2 = pathModule.relative(projectFolder, trimmedPath);
    const isOutsideProject = relativePath2.startsWith("..") || isAbsoluteCrossPlatform(relativePath2);
    if (!isOutsideProject && relativePath2.length > 0) {
      normalizedPath = relativePath2;
    }
  }
  const withPosixSeparators = normalizedPath.replace(/\\/g, "/");
  if (isAbsoluteCrossPlatform(withPosixSeparators)) {
    return withPosixSeparators;
  }
  return withPosixSeparators.replace(/^\.\//, "").replace(/^\/+/, "");
}
function createAiAttributionToolCall(aiAttributionTool) {
  return new ToolCall({
    tool: {
      case: "aiAttributionToolCall",
      value: aiAttributionTool
    }
  });
}
function resultToString2(result) {
  switch (result.result.case) {
    case "success":
      return result.result.value.attributionText;
    case "error":
      return `Failed to get AI attribution: ${result.result.value.error}`;
    case void 0:
      return "An unknown error occurred.";
  }
}
function getToolName2(version4) {
  switch (version4) {
    case "dsv3-1018":
      return CODE_LINEAGE_SNAKE_CASE;
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return CODE_LINEAGE_PASCAL_CASE;
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}