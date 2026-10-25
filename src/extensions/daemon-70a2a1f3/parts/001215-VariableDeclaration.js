var init_shell5 = __esm({
  "../agent/dist/tools/core/shell/shell.js"() {
    "use strict";

    init_dist8();
    init_dist18();
    init_dist17();
    init_dist();
    init_dist20();
    init_dist4();
    init_sandbox_pb();
    init_shell_exec_pb();
    init_shell_tool_pb();
    init_dist3();
    init_index_esm();
    init_zod();
    init_shim();
    init_agent_config();
    init_event_tracking();
    init_request_id();
    init_common4();
    init_core2();
    init_tool_execution_timeout();
    init_background_executor();
    init_background_shell_lifecycle();
    init_command_modifiers();
    init_exec_id();
    init_formatters2();
    init_interrupted_shell_output();
    init_prompts();
    init_retry_helpers();
    init_shell_errors();
    init_shell_parser3();
    init_shell_review_gate();
    init_shell_sandbox_policy();
    init_streaming();
    __addDisposableResource100 = function (env, value, async) {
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
    __disposeResources100 = (function (SuppressedError2) {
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
    logger102 = createLogger("tools/shell");
    zshStateErrorCounter = createCounter("shell.zsh_state_error", {
      description: "Count of 'command not found: dump_zsh_state' errors in shell output",
      labelNames: []
    });
    shellMissingExitCounter = createCounter("shell.missing_exit_event", {
      description: "Count of foreground shell executions whose exec stream closed without an exit event (likely exec backend unavailable/desynced)",
      labelNames: []
    });
    shellWorkingDirectoryMissingCounter = createCounter("shell.working_directory_missing", {
      description: "Foreground shell commands whose executor threw a raw spawn ENOENT, usually a missing working directory",
      labelNames: []
    });
    SPAWN_ENOENT_ERROR_PATTERN = /(?:^|\s)spawn \S.* ENOENT\b/;
    shellOomKillCounter = createCounter("shell.oom_kill", {
      description: "Failed foreground shell commands the executor related to a kernel OOM kill, by kind",
      labelNames: ["kind"]
    });
    gitCommitTrailerCounter = createCounter("shell.modifier.git_commit_trailer", {
      description: "Git commit trailer modifier applications",
      labelNames: ["modified"]
    });
    prFooterCounter = createCounter("shell.modifier.pr_footer", {
      description: "PR generated-by footer modifier applications",
      labelNames: ["modified"]
    });
    ShellPermissionDeniedError = class extends CustomToolCallError {
      constructor(command, workingDirectory, error3, isReadonly) {
        super(ToolErrorClassification.USER_REJECTED, {
          error: error3,
          clientVisibleErrorMessage: isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${error3}`,
          modelVisibleErrorMessage: isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${error3}`
        });
        this.command = command;
        this.workingDirectory = workingDirectory;
        this.error = error3;
        this.isReadonly = isReadonly;
      }
    };
    ShellPermissionDeniedError.telemetryName = "ShellPermissionDeniedError";
    ShellSandboxUnsupportedError = class extends CustomToolCallError {
      constructor(command, workingDirectory, sandboxPolicyType, reason, isReadonly) {
        const display = `Terminal unavailable: this machine cannot enforce the '${sandboxPolicyType}' sandbox policy this command requires, because no working sandbox backend is available (${reason}). This is not a permission denial. Commands requiring this policy cannot run here unless sandbox support is set up on this machine.`;
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: display,
          clientVisibleErrorMessage: display,
          modelVisibleErrorMessage: display
        });
        this.command = command;
        this.workingDirectory = workingDirectory;
        this.isReadonly = isReadonly;
      }
    };
    ShellSandboxUnsupportedError.telemetryName = "ShellSandboxUnsupportedError";
    ShellMissingExitError = class extends CustomToolCallError {
      constructor(command, workingDirectory, interleavedOutput) {
        const display = formatShellMissingExitDisplay(interleavedOutput);
        super(ToolErrorClassification.EXEC_BACKEND_UNAVAILABLE, {
          error: display,
          clientVisibleErrorMessage: display,
          modelVisibleErrorMessage: display
        });
        this.command = command;
        this.workingDirectory = workingDirectory;
        this.interleavedOutput = interleavedOutput;
      }
    };
    ShellMissingExitError.telemetryName = "ShellMissingExitError";
    DEFAULT_TIMEOUT_MS3 = 3e4;
    PERSISTED_SHELL_SCROLLBACK_MAX_CHARS = 512 * 1024;
    PERSISTED_SHELL_SCROLLBACK_MAX_LINES = 1e3;
    MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS2 = 500;
    MAX_OUTPUT_NOTIFICATION_REASON_CHARS = 200;
    MIN_OUTPUT_NOTIFICATION_DEBOUNCE_SECONDS = 5;
    MS_PER_SECOND = 1e3;
    MAX_SHELL_WAIT_MS = 2147483647;
    timeoutAlias = defineShim({
      name: "shell_timeout_alias"
    });
    createShellTool = (resourceAccessor, options2, promptVersion = "latest") => {
      const adminCommandDenylistSnapshot = Object.freeze([...(options2?.requestContext?.adminCommandDenylist ?? [])]);
      const shellStreamExecutor = resourceAccessor.get(shellStreamExecutorResource);
      const fileOperationLockManager = options2?.fileOperationLockManager;
      const sandboxPromptEnabled = options2?.sandboxPromptEnabled ?? options2?.sandboxEnabled ?? false;
      const isBackgroundAgentForBlockUntil = options2?.agentType === AgentType.BACKGROUND;
      const defaultTimeoutMsForBlockUntil = isBackgroundAgentForBlockUntil ? BACKGROUND_SHELL_DEFAULT_BLOCK_UNTIL_MS : DEFAULT_TIMEOUT_MS3;
      const defaultBlockUntilMs = options2?.defaultBlockUntilMs ?? defaultTimeoutMsForBlockUntil;
      const useMinimalHarness = options2?.useMinimalHarness ?? false;
      const reviewGate = options2?.createReviewGate?.(options2) ?? NO_SHELL_REVIEW;
      const baseParametersSchema3 = reviewGate.addParameters(options2?.parametersSchema ?? getParametersSchema5({
        version: promptVersion,
        sandboxEnabled: options2?.sandboxEnabled ?? false,
        isReadonly: options2?.isReadonly,
        enableBlockUntilMs: options2?.enableBlockUntilMs,
        requireBlockUntilMs: options2?.requireBlockUntilMs,
        defaultBlockUntilMs,
        perCallLimitMs: options2?.perCallLimitMs,
        useMinimalHarness,
        enableJobProgressNotifications: options2?.enableJobProgressNotifications
      }));
      const parametersSchema30 = extendMachineIdParameter(baseParametersSchema3, options2?.machineIds, options2?.machineIdParameterSchema);
      const executionParametersSchema = meta => {
        const baseSchema = reviewGate.addParameters(getParametersSchema5({
          version: promptVersion,
          sandboxEnabled: options2?.sandboxEnabled ?? false,
          isReadonly: options2?.isReadonly,
          enableBlockUntilMs: options2?.enableBlockUntilMs,
          strictArgParsing: meta.strictArgParsing === true,
          requireBlockUntilMs: options2?.requireBlockUntilMs,
          defaultBlockUntilMs,
          perCallLimitMs: options2?.perCallLimitMs,
          useMinimalHarness,
          enableJobProgressNotifications: options2?.enableJobProgressNotifications
        }));
        return getExecutionParametersSchema(extendMachineIdParameter(baseSchema, options2?.machineIds, options2?.machineIdParameterSchema), promptVersion, options2?.enableBlockUntilMs);
      };
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource100(env_1, createSpan(parentCtx.withName("shellExecute")), false);
          const shellExecuteStartMs = Date.now();
          const machineId = resolveMachineIdArgument(options2?.machineIds, rawArgs);
          const shellType = options2?.shellType;
          let command = rawArgs.command;
          if (options2?.enableCoAuthoredByTrailer) {
            const modifier = addGitCommitTrailer(shellType);
            const modified = modifier(command);
            gitCommitTrailerCounter.increment(spanCtxt.ctx, 1, {
              modified: modified !== command ? "true" : "false"
            });
            command = modified;
          }
          if (options2?.enablePRGeneratedByFooter) {
            const modifier = addPRGeneratedByFooter(shellType);
            const modified = modifier(command);
            prFooterCounter.increment(spanCtxt.ctx, 1, {
              modified: modified !== command ? "true" : "false"
            });
            command = modified;
          }
          const workingDirectory = "working_directory" in rawArgs ? rawArgs.working_directory : void 0;
          const configTimeoutMs = options2?.configTimeoutMs;
          const useBackgroundAfterWait = options2?.enableBlockUntilMs ?? false;
          const executionPlan = resolveShellExecutionPlan({
            rawArgs,
            configTimeoutMs,
            enableBlockUntilMs: useBackgroundAfterWait,
            defaultBlockUntilMs,
            defaultTimeoutMsForBlockUntil,
            promptVersion
          });
          const isBackground = executionPlan.shouldStartInBackground;
          const preflightGuardDecision = options2?.preflightCommandGuard?.({
            command,
            isBackground
          });
          if (preflightGuardDecision?.allow === false) {
            throw new ShellRejectedError(command, workingDirectory, preflightGuardDecision.reason);
          }
          const hasClassifierService = !!options2?.commandClassifierService;
          logger102.info(spanCtxt.ctx, "Shell tool executing", {
            commandLength: command.length,
            hasClassifierService,
            isBackground
          });
          const classifierPromise = options2?.commandClassifierService ? options2.commandClassifierService.classifyCommand(spanCtxt.ctx, {
            command,
            shell: shellType
          }).catch(error3 => {
            logger102.warn(spanCtxt.ctx, "Command classifier failed", {
              error: error3
            });
            return null;
          }) : Promise.resolve(null);
          const description3 = ("description" in rawArgs ? rawArgs.description : void 0) ?? ("explanation" in rawArgs ? rawArgs.explanation : void 0);
          const outputNotification = options2?.enableJobProgressNotifications === true ? buildOutputNotificationConfig(rawArgs, spanCtxt.ctx, meta.toolCallId, options2?.outputNotificationLimit) : void 0;
          const analysis = analyzeShellCommand(command);
          const conversationId = getConversationId(spanCtxt.ctx);
          const requestId = getRequestId(spanCtxt.ctx);
          const secretScopeId = getSecretScopeId(spanCtxt.ctx);
          if (conversationId !== void 0) {
            const transcriptFilename = getTranscriptFilename(conversationId);
            const matchesOwnTranscript = command.includes(transcriptFilename);
            if (matchesOwnTranscript) {
              logger102.info(spanCtxt.ctx, "Model accessed agent transcript path", {
                tool: "shell",
                toolCallId: meta.toolCallId,
                wasOwnTranscript: true
              });
            }
          }
          let requestedSandboxPolicy;
          if (options2?.sandboxEnabled) {
            const perms = "required_permissions" in rawArgs ? rawArgs.required_permissions ?? [] : [];
            const set2 = new Set(perms);
            const requestsAll = set2.has("all");
            const wantsNetwork = set2.has("full_network") || set2.has("network");
            const workspaceReadwritePaths = meta.workspacePaths ?? [];
            const enableSharedBuildCache = options2?.enableSandboxSharedBuildCache;
            if (options2?.isReadonly) {
              requestedSandboxPolicy = new SandboxPolicy({
                type: SandboxPolicy_Type.WORKSPACE_READONLY,
                networkAccess: !!wantsNetwork,
                enableSharedBuildCache
              });
            } else if (requestsAll) {
              requestedSandboxPolicy = new SandboxPolicy({
                type: SandboxPolicy_Type.INSECURE_NONE,
                enableSharedBuildCache
              });
            } else {
              requestedSandboxPolicy = new SandboxPolicy({
                type: SandboxPolicy_Type.WORKSPACE_READWRITE,
                networkAccess: !!wantsNetwork,
                additionalReadwritePaths: workspaceReadwritePaths,
                enableSharedBuildCache
              });
            }
          }
          const classifierResult = await classifierPromise;
          const protoClassifierResult = classifierResult ? classifierResultToProto(classifierResult) : void 0;
          let smartModeClassifierAllowed = false;
          let smartModeApprovalProviderApproved = false;
          const throwIfToolCallAborted = ctx => {
            const abortSignal = interactionHandler.getAbortSignal(ctx);
            if (abortSignal.aborted) {
              throw new ShellAbortedError({
                command,
                workingDirectory,
                elapsedMs: Date.now() - shellExecuteStartMs,
                cause: abortSignal.reason
              });
            }
          };
          const enforceSmartModePreflight = async ctx => {
            const outcome = await reviewGate.review(ctx, {
              resourceAccessor,
              interactionHandler,
              meta,
              conversationId,
              rawArgs,
              command,
              workingDirectory,
              shellType,
              description: description3,
              executionPlan,
              isBackground,
              requestedSandboxPolicy,
              analysis,
              protoClassifierResult,
              machineId,
              shellExecuteStartMs
            });
            smartModeClassifierAllowed = outcome.classifierAllowed;
            smartModeApprovalProviderApproved = outcome.providerApproved;
            return outcome.approval;
          };
          if (isBackground === true) {
            const backgroundShellExecutor = resourceAccessor.get(backgroundShellExecutorResource);
            let effectiveRequestedSandboxPolicy = requestedSandboxPolicy;
            let smartModeApproval;
            let skipApproval = false;
            const applyBackgroundSmartModePreflight = async (ctx, updateArgs) => {
              smartModeApproval = await enforceSmartModePreflight(ctx);
              const wentThroughEnforcingClassifier = smartModeClassifierAllowed || smartModeApprovalProviderApproved || smartModeApproval !== void 0;
              effectiveRequestedSandboxPolicy = wentThroughEnforcingClassifier && options2?.isReadonly !== true ? buildClassifierEscalatedSandboxPolicy(requestedSandboxPolicy, options2?.enableSandboxSharedBuildCache) : requestedSandboxPolicy;
              skipApproval = smartModeApproval === void 0 && (smartModeClassifierAllowed || smartModeApprovalProviderApproved);
              if (updateArgs !== void 0) {
                updateArgs.backgroundArgs.sandboxPolicy = effectiveRequestedSandboxPolicy;
                updateArgs.backgroundArgs.smartModeApproval = smartModeApproval;
                updateArgs.backgroundArgs.skipApproval = skipApproval;
                updateArgs.shellArgs.requestedSandboxPolicy = effectiveRequestedSandboxPolicy;
                updateArgs.shellArgs.smartModeApproval = smartModeApproval;
                updateArgs.shellArgs.skipApproval = skipApproval;
              }
              logger102.info(ctx, "Smart Mode shell background handoff", {
                toolCallId: meta.toolCallId,
                conversationId,
                smartModeClassifierAllowed,
                smartModeApprovalProviderApproved,
                hasSmartModeApproval: smartModeApproval !== void 0,
                wentThroughEnforcingClassifier,
                skipApproval,
                effectiveRequestedSandboxPolicyType: sandboxPolicyTypeToString(effectiveRequestedSandboxPolicy?.type),
                isReadonly: options2?.isReadonly === true
              });
            };
            return executeBackgroundCommand(spanCtxt.ctx, backgroundShellExecutor, interactionHandler, {
              command,
              workingDirectory,
              toolCallId: meta.toolCallId,
              analysis,
              requestedSandboxPolicy: effectiveRequestedSandboxPolicy,
              terminalsFolder: resolveTerminalsFolder({
                terminalsFolder: options2?.terminalsFolder,
                machineId
              }),
              description: description3,
              ...(machineId !== void 0 ? {
                machineId
              } : {}),
              classifierResult: protoClassifierResult,
              smartModeApproval,
              skipApproval,
              outputNotification,
              conversationId,
              requestId,
              secretScopeId,
              adminCommandDenylist: adminCommandDenylistSnapshot,
              preflight: async (ctx, args2) => applyBackgroundSmartModePreflight(ctx, args2),
              beforeExecute: async ctx => {
                throwIfToolCallAborted(ctx);
              },
              hookContextCollector: meta.hookContextCollector
            });
          }
          const parsingResult = analysis.structured;
          const args = new ShellArgs({
            command,
            workingDirectory,
            timeout: executionPlan.backgroundAfterMs,
            toolCallId: meta.toolCallId,
            simpleCommands: analysis.legacy.simpleCommands,
            hasInputRedirect: analysis.legacy.hasInputRedirect,
            hasOutputRedirect: analysis.legacy.hasOutputRedirect,
            parsingResult,
            requestedSandboxPolicy,
            fileOutputThresholdBytes: options2?.fileOutputThresholdBytes,
            timeoutBehavior: executionPlan.timeoutBehavior,
            hardTimeout: executionPlan.hardTimeoutMs,
            description: description3,
            outputNotification,
            classifierResult: protoClassifierResult,
            conversationId,
            requestId,
            secretScopeId,
            closeStdin: options2?.enableCloseStdin === true,
            adminCommandDenylist: [...adminCommandDenylistSnapshot]
          });
          const baseToolCall = new ShellToolCall({
            args,
            result: void 0,
            description: description3
          });
          const streamingHandler = createStreamingShellHandler(interactionHandler, meta, args, {
            suppressOutputDeltas: options2?.disableTerminalOutputUiStreaming === true
          });
          const applyForegroundSmartModePreflight = async ctx => {
            const smartModeApproval = await enforceSmartModePreflight(ctx);
            if (smartModeApproval !== void 0) {
              args.smartModeApproval = smartModeApproval;
            } else if (smartModeClassifierAllowed || smartModeApprovalProviderApproved) {
              args.skipApproval = true;
            }
            const wentThroughEnforcingClassifier = smartModeClassifierAllowed || smartModeApprovalProviderApproved || smartModeApproval !== void 0;
            if (wentThroughEnforcingClassifier && options2?.isReadonly !== true) {
              args.requestedSandboxPolicy = buildClassifierEscalatedSandboxPolicy(requestedSandboxPolicy, options2?.enableSandboxSharedBuildCache);
            }
            logger102.info(ctx, "Smart Mode shell foreground handoff", {
              toolCallId: meta.toolCallId,
              conversationId,
              smartModeClassifierAllowed,
              smartModeApprovalProviderApproved,
              hasSmartModeApproval: smartModeApproval !== void 0,
              wentThroughEnforcingClassifier,
              skipApproval: args.skipApproval,
              requestedSandboxPolicyType: sandboxPolicyTypeToString(args.requestedSandboxPolicy?.type),
              isReadonly: options2?.isReadonly === true
            });
          };
          let interleavedOutput = "";
          const rethrowShellAbort = error3 => {
            if (error3 instanceof ShellAbortedError || !(error3 instanceof ToolCallAbortedError) && !(error3 instanceof Error && error3.name === "AbortError")) {
              throw error3;
            }
            throw new ShellAbortedError({
              command,
              workingDirectory,
              elapsedMs: Date.now() - shellExecuteStartMs,
              cause: interactionHandler.getAbortSignal(spanCtxt.ctx).reason ?? error3,
              partialOutput: interleavedOutput
            });
          };
          let execResult;
          try {
            execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, createShellToolCall(baseToolCall), meta.toolCallId, async ctx => {
              await applyForegroundSmartModePreflight(ctx);
              const execId = generateShellExecId(ctx, meta.toolCallId);
              let stdoutOnly = "";
              let stderrOnly = "";
              let lastOutputStream;
              let finalExitCode = null;
              let receivedExit = false;
              let aborted2 = false;
              let abortReason2;
              let finalExecutionTime = 0;
              let localExecutionTimeMs;
              let outputLocation;
              let oomKill2;
              let exitCwd = "";
              let actualSandboxPolicy;
              const steerSignal = meta.contextInjectionSignal;
              let stopSteerHandoff;
              if (steerSignal !== void 0 && !isBackground) {
                const STEER_HANDOFF_RETRY_MS = 500;
                let stopped = false;
                let handoffInFlight = false;
                let handoffAccepted = false;
                let retryTimer;
                let unsubscribe;
                const requestSteerHandoff = () => {
                  if (stopped || handoffInFlight || handoffAccepted) {
                    return;
                  }
                  handoffInFlight = true;
                  void (async () => {
                    try {
                      const forceBackgroundExecutor = resourceAccessor.get(forceBackgroundShellExecutorResource);
                      const forceBackgroundResult = await forceBackgroundExecutor.execute(ctx, new ForceBackgroundShellArgs({
                        toolCallId: meta.toolCallId
                      }), machineId !== void 0 ? {
                        execId,
                        machineId
                      } : void 0);
                      if (forceBackgroundResult.status === ForceBackgroundShellStatus.ACCEPTED) {
                        handoffAccepted = true;
                      }
                    } catch (error3) {
                      logger102.debug(ctx, "Steer-driven shell background handoff failed", {
                        toolCallId: meta.toolCallId,
                        error: error3
                      });
                    } finally {
                      handoffInFlight = false;
                      if (!stopped && !handoffAccepted && retryTimer === void 0 && steerSignal.hasPendingUserInjections()) {
                        retryTimer = setTimeout(() => {
                          retryTimer = void 0;
                          requestSteerHandoff();
                        }, STEER_HANDOFF_RETRY_MS);
                      }
                    }
                  })();
                };
                stopSteerHandoff = () => {
                  stopped = true;
                  if (retryTimer !== void 0) {
                    clearTimeout(retryTimer);
                    retryTimer = void 0;
                  }
                  unsubscribe?.();
                  unsubscribe = void 0;
                };
                unsubscribe = steerSignal.onUserInjectionAdmitted(() => {
                  requestSteerHandoff();
                });
                if (steerSignal.hasPendingUserInjections()) {
                  requestSteerHandoff();
                }
              }
              const wrappedShellStream = async function* () {
                try {
                  throwIfToolCallAborted(ctx);
                  for await (const shellStream of shellStreamExecutor.execute(ctx, args, {
                    execId,
                    hookContextCollector: meta.hookContextCollector,
                    ...(machineId !== void 0 ? {
                      machineId
                    } : {}),
                    deliverAgentStoreConflictNotices: meta.hookContextCollector !== void 0
                  })) {
                    yield shellStream;
                  }
                } catch (error3) {
                  if (ctx.canceled) {
                    aborted2 = true;
                    return;
                  }
                  const spawnEnoentError = spawnEnoentErrorMessage(error3);
                  if (spawnEnoentError !== void 0) {
                    shellWorkingDirectoryMissingCounter.increment(ctx, 1, {});
                    logger102.warn(ctx, "Shell could not start in its working directory", {
                      toolCallId: meta.toolCallId,
                      explicitWorkingDirectory: args.workingDirectory.length > 0
                    });
                    throw Object.assign(new Error(formatShellSpawnEnoentError({
                      spawnError: spawnEnoentError,
                      workingDirectory: args.workingDirectory
                    }), {
                      cause: error3
                    }), {
                      code: error3.code
                    });
                  }
                  throw error3;
                } finally {
                  stopSteerHandoff?.();
                }
              };
              for await (const shellStream of wrappedShellStream()) {
                if (shellStream.event.case === "stdout") {
                  const data = shellStream.event.value.data;
                  interleavedOutput = appendInterleavedChunk({
                    output: interleavedOutput,
                    chunk: data,
                    streamChanged: lastOutputStream === "stderr"
                  });
                  lastOutputStream = "stdout";
                  stdoutOnly += data;
                  await streamingHandler.handleShellEvent(spanCtxt.ctx, {
                    type: "stdout",
                    data
                  });
                } else if (shellStream.event.case === "stderr") {
                  const data = shellStream.event.value.data;
                  interleavedOutput = appendInterleavedChunk({
                    output: interleavedOutput,
                    chunk: data,
                    streamChanged: lastOutputStream === "stdout"
                  });
                  lastOutputStream = "stderr";
                  stderrOnly += data;
                  await streamingHandler.handleShellEvent(spanCtxt.ctx, {
                    type: "stderr",
                    data
                  });
                } else if (shellStream.event.case === "exit") {
                  receivedExit = true;
                  finalExitCode = shellStream.event.value.code | 0;
                  finalExecutionTime = Date.now() - streamingHandler.startTime;
                  localExecutionTimeMs = shellStream.event.value.localExecutionTimeMs;
                  outputLocation = shellStream.event.value.outputLocation;
                  aborted2 = shellStream.event.value.aborted;
                  abortReason2 = shellStream.event.value.abortReason;
                  oomKill2 = shellStream.event.value.oomKill;
                  exitCwd = shellStream.event.value.cwd;
                  await streamingHandler.handleShellEvent(spanCtxt.ctx, {
                    type: "exit",
                    code: finalExitCode
                  });
                } else if (shellStream.event.case === "rejected") {
                  throw new ShellRejectedError(shellStream.event.value.command, shellStream.event.value.workingDirectory, shellStream.event.value.reason);
                } else if (shellStream.event.case === "permissionDenied") {
                  getAgentEventTracker(ctx).trackShellSandboxResult(ctx, {
                    outcome: "permission_denied",
                    requestedPolicyType: sandboxPolicyTypeToString(requestedSandboxPolicy?.type),
                    toolCallId: meta.toolCallId,
                    command: shellStream.event.value.command,
                    isReadonly: shellStream.event.value.isReadonly
                  });
                  throw new ShellPermissionDeniedError(shellStream.event.value.command, shellStream.event.value.workingDirectory, shellStream.event.value.error, shellStream.event.value.isReadonly);
                } else if (shellStream.event.case === "sandboxUnsupported") {
                  throw new ShellSandboxUnsupportedError(shellStream.event.value.command, shellStream.event.value.workingDirectory, shellStream.event.value.sandboxPolicyType, shellStream.event.value.reason, shellStream.event.value.isReadonly);
                } else if (shellStream.event.case === "start") {
                  actualSandboxPolicy = shellStream.event.value.sandboxPolicy;
                } else if (shellStream.event.case === "hookContext") {
                  appendHookAdditionalContexts(meta.hookContextCollector, shellStream.event.value.hookAdditionalContexts);
                } else if (shellStream.event.case === "backgrounded") {
                  const {
                    shellId,
                    command: command2,
                    workingDirectory: workingDirectory2,
                    pid,
                    msToWait,
                    reason
                  } = shellStream.event.value;
                  recordBackgroundShellStarted(ctx, {
                    shellId,
                    pid,
                    conversationId,
                    toolCallId: meta.toolCallId,
                    hasOutputNotification: (outputNotification?.pattern.trim().length ?? 0) > 0,
                    source: "adopt"
                  });
                  return {
                    result: {
                      case: "success",
                      value: new ShellSuccess({
                        command: command2,
                        workingDirectory: workingDirectory2,
                        shellId,
                        pid,
                        stdout: stdoutOnly,
                        stderr: stderrOnly,
                        interleavedOutput,
                        executionTime: Date.now() - streamingHandler.startTime,
                        msToWait,
                        backgroundReason: reason
                      })
                    },
                    actualSandboxPolicy,
                    isBackground: true,
                    terminalsFolder: resolveTerminalsFolder({
                      terminalsFolder: options2?.terminalsFolder,
                      machineId
                    })
                  };
                }
              }
              if (!receivedExit && !aborted2) {
                if (ctx.canceled) {
                  aborted2 = true;
                } else {
                  shellMissingExitCounter.increment(ctx, 1, {});
                  logger102.error(ctx, "Shell exec stream closed without an exit event; surfacing exec-backend-unavailable instead of a fabricated exit-0 success", {
                    toolCallId: meta.toolCallId,
                    hadPartialOutput: interleavedOutput.length > 0
                  });
                  throw new ShellMissingExitError(args.command, args.workingDirectory, interleavedOutput);
                }
              }
              if (interleavedOutput.includes("command not found: dump_zsh_state")) {
                zshStateErrorCounter.increment(ctx, 1, {});
              }
              const persistInlineOutput = outputLocation === void 0;
              const baseResult = {
                command: args.command,
                workingDirectory: args.workingDirectory && (exitCwd || args.workingDirectory),
                exitCode: finalExitCode ?? 0,
                signal: aborted2 ? "SIGTERM" : "",
                stdout: persistInlineOutput ? stdoutOnly : "",
                stderr: persistInlineOutput ? stderrOnly : "",
                executionTime: finalExecutionTime,
                localExecutionTimeMs,
                outputLocation,
                interleavedOutput: persistInlineOutput ? interleavedOutput : truncatePersistedShellScrollback(interleavedOutput)
              };
              const isSuccess = finalExitCode === 0 && !aborted2;
              if (isSuccess) {
                return {
                  result: {
                    case: "success",
                    value: new ShellSuccess(baseResult)
                  },
                  actualSandboxPolicy
                };
              } else {
                return {
                  result: {
                    case: "failure",
                    value: new ShellFailure({
                      ...baseResult,
                      abortReason: abortReason2,
                      aborted: aborted2,
                      oomKill: oomKill2
                    })
                  },
                  actualSandboxPolicy
                };
              }
            }, ({
              result
            }) => createShellToolCall(new ShellToolCall({
              ...baseToolCall,
              result: new ShellResult({
                result,
                isBackground
              })
            })), meta.hookContextCollector);
          } catch (error3) {
            return rethrowShellAbort(error3);
          }
          interleavedOutput = "";
          clearInterruptedShellOutputSnapshot(meta.toolCallId);
          const oomKill = execResult.result.case === "failure" ? execResult.result.value.oomKill : void 0;
          if (oomKill !== void 0) {
            const kind = ShellOomKill_Kind[oomKill.kind]?.toLowerCase() ?? "unknown";
            shellOomKillCounter.increment(spanCtxt.ctx, 1, {
              kind
            });
            logger102.warn(spanCtxt.ctx, "Shell command OOM kill", {
              kind,
              memoryLimitBytes: oomKill.memoryLimitBytes.toString()
            });
          }
          const wasBackgroundedMidExecution = execResult.result.case === "success" && execResult.result.value.shellId !== void 0 && execResult.result.value.shellId !== 0;
          if (options2?.sandboxEnabled && !isBackground && !wasBackgroundedMidExecution) {
            const resultCase = execResult.result.case;
            let exitCode = null;
            let stderr = "";
            let commandStr = "";
            let durationMs2 = 0;
            if (resultCase === "success") {
              const successValue = execResult.result.value;
              exitCode = successValue.exitCode;
              stderr = successValue.stderr;
              commandStr = successValue.command;
              durationMs2 = successValue.executionTime;
            } else if (resultCase === "failure") {
              const failureValue = execResult.result.value;
              exitCode = failureValue.exitCode;
              stderr = failureValue.stderr;
              commandStr = failureValue.command;
              durationMs2 = failureValue.executionTime;
            }
            const requestedType = sandboxPolicyTypeToString(requestedSandboxPolicy?.type);
            const effectiveType = sandboxPolicyTypeToString(execResult.actualSandboxPolicy?.type ?? requestedSandboxPolicy?.type);
            const allowlistEscalated = requestedType !== effectiveType;
            const failureKind = exitCode !== 0 && exitCode !== null ? analyzeFailure(exitCode, stderr, commandStr) : void 0;
            getAgentEventTracker(spanCtxt.ctx).trackShellSandboxResult(spanCtxt.ctx, {
              outcome: "completed",
              requestedPolicyType: requestedType,
              toolCallId: meta.toolCallId,
              command: commandStr,
              effectivePolicyType: effectiveType,
              allowlistEscalated,
              networkAccess: requestedSandboxPolicy?.networkAccess ?? false,
              gitWritesBlocked: false,
              exitCode,
              failureKind,
              durationMs: durationMs2
            });
          }
          return new ShellResult({
            result: execResult.result,
            sandboxPolicy: execResult.actualSandboxPolicy ?? requestedSandboxPolicy,
            isBackground,
            terminalsFolder: resolveTerminalsFolder({
              terminalsFolder: options2?.terminalsFolder,
              machineId
            })
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources100(env_1);
        }
      };
      const innerExecute = withSafeParsedArgs(executionParametersSchema, execute, createShellToolCall(new ShellToolCall()), {
        emitInitialPartialToolCall: false,
        classifyParseFailure: issues => issues.length > 0 && issues.every(issue2 => issue2.path[0] === "notify_on_output") ? ToolErrorClassification.INVALID_OUTPUT_NOTIFICATION : void 0
      });
      const executeWithExclusiveLock = async (ctx, interactionHandler, argsStream, meta) => {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const replayableStream = new ReplayableAsyncIterable(argsStream);
          const _lockHandle = __addDisposableResource100(env_2, await fileOperationLockManager.waitForExclusiveLock(ctx), false);
          return await innerExecute(ctx, interactionHandler, replayableStream, meta);
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources100(env_2);
        }
      };
      const render2 = async (_ctx, result, props) => {
        return createStringResult(renderShellResultToString(result, {
          discourageAwait: props.allTools.AWAIT !== void 0,
          promptVersion,
          sandboxPromptEnabled,
          useMinimalHarness
        }));
      };
      const name17 = getToolName6(promptVersion);
      const enableTerminalFiles = options2?.enableTerminalFiles ?? false;
      const isReadonly = options2?.isReadonly ?? false;
      const enableGithubTools = options2?.enableGithubTools ?? true;
      const enableBlockUntilMs = options2?.enableBlockUntilMs ?? false;
      const requireBlockUntilMs = options2?.requireBlockUntilMs ?? false;
      return createZodAgentTool("SHELL", {
        name: name17,
        executionAliases: ["bash", "Bash"],
        descriptionGenerator: props => getDescription4({
          version: promptVersion,
          enableTerminalFiles,
          sandboxEnabled: sandboxPromptEnabled,
          isReadonly,
          enableGithubTools,
          useMinimalHarness,
          compactShellDescription: options2?.compactShellDescription,
          compactShellFileGuidance: options2?.compactShellFileGuidance,
          enableBlockUntilMs,
          requireBlockUntilMs,
          defaultBlockUntilMs,
          enableTmuxGuidance: options2?.enableTmuxGuidance,
          tmuxSharedSessionName: options2?.tmuxSharedSessionName,
          tmuxSelfHostedMachine: options2?.tmuxSelfHostedMachine,
          enableJobCompletionNotifications: options2?.enableJobCompletionNotifications,
          enableJobProgressNotifications: options2?.enableJobProgressNotifications,
          includeCommandSubstitutionWarning: options2?.includeCommandSubstitutionWarning,
          allTools: props.allTools,
          enablePrCreationForgeGuidance: options2?.enablePrCreationForgeGuidance,
          sandboxNetworkInfo: options2?.sandboxNetworkInfo
        }),
        parameters: parametersSchema30,
        execute: fileOperationLockManager !== void 0 ? executeWithExclusiveLock : innerExecute,
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof ShellRejectedError) {
            return createShellToolCall(new ShellToolCall({
              result: new ShellResult({
                result: {
                  case: "rejected",
                  value: new ShellRejected({
                    command: error3.command,
                    workingDirectory: error3.workingDirectory,
                    reason: error3.reason
                  })
                }
              })
            }));
          }
          if (error3 instanceof ShellPermissionDeniedError) {
            return createShellToolCall(new ShellToolCall({
              result: new ShellResult({
                result: {
                  case: "permissionDenied",
                  value: new ShellPermissionDenied({
                    command: error3.command,
                    workingDirectory: error3.workingDirectory,
                    error: error3.error,
                    isReadonly: error3.isReadonly
                  })
                }
              })
            }));
          }
          if (error3 instanceof ShellAbortedError) {
            const cause = error3.cause;
            const args = new ShellArgs({
              command: error3.command,
              workingDirectory: error3.workingDirectory
            });
            if (isToolCallDeadlineReason(cause)) {
              return createShellToolCall(new ShellToolCall({
                args,
                result: new ShellResult({
                  result: {
                    case: "failure",
                    value: new ShellFailure({
                      command: error3.command,
                      workingDirectory: error3.workingDirectory,
                      interleavedOutput: error3.partialOutput,
                      executionTime: error3.elapsedMs,
                      aborted: true,
                      abortReason: ShellAbortReason.TIMEOUT
                    })
                  }
                })
              }));
            }
            if (isFusedStepGuardTimeoutReason(cause)) {
              return createShellToolCall(new ShellToolCall({
                args,
                result: new ShellResult({
                  result: {
                    case: "timeout",
                    value: new ShellTimeout({
                      command: error3.command,
                      workingDirectory: error3.workingDirectory,
                      timeoutMs: cause.fuseGuardMs
                    })
                  }
                })
              }));
            }
            return createShellToolCall(new ShellToolCall({
              args,
              result: new ShellResult({
                result: {
                  case: "spawnError",
                  value: new ShellSpawnError({
                    command: error3.command,
                    workingDirectory: error3.workingDirectory,
                    error: "Aborted"
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createShellToolCall(new ShellToolCall({
            result: new ShellResult({
              result: {
                case: "spawnError",
                value: new ShellSpawnError({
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