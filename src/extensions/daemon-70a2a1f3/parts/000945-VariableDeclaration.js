var init_shell4 = __esm({
  "../local-exec/dist/shell.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_shell_exec_pb();
    init_common7();
    init_forced_egress();
    init_int32();
    init_sandbox_conversion();
    init_ignore_service();
    init_shell_timeout();
    init_edit_block_handler();
    __addDisposableResource53 = function (env, value, async) {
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
    __disposeResources53 = (function (SuppressedError2) {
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
    LocalShellExecutor = class {
      constructor(permissionsService, coreExecutor, ignoreService, _pendingDecisionProvider) {
        this.permissionsService = permissionsService;
        this.coreExecutor = coreExecutor;
        this.ignoreService = ignoreService;
      }
      buildResultFromExit(base) {
        if ((base.exitCode ?? -1) === 0) {
          return new ShellResult({
            result: {
              case: "success",
              value: new ShellSuccess({
                ...base,
                stdout: base.outputLocation ? "" : base.stdout,
                stderr: base.outputLocation ? "" : base.stderr
              })
            },
            sandboxPolicy: convertInternalToProtoPolicy(base.sandboxPolicy)
          });
        }
        return new ShellResult({
          result: {
            case: "failure",
            value: new ShellFailure({
              ...base,
              aborted: base.abortReason !== void 0,
              stdout: base.outputLocation ? "" : base.stdout,
              stderr: base.outputLocation ? "" : base.stderr
            })
          },
          sandboxPolicy: convertInternalToProtoPolicy(base.sandboxPolicy)
        });
      }
      async executeWithPolicy(ctx, args, workingDirectory, timeout2, policy) {
        const startTime = Date.now();
        const timeoutController = new AbortController();
        const combinedSignal = ctx.signal ? AbortSignal.any([ctx.signal, timeoutController.signal]) : timeoutController.signal;
        const timer2 = setTimeout(() => {
          timeoutController.abort();
        }, timeout2);
        try {
          let stdout = "";
          let stderr = "";
          let exitCode = null;
          let abortReason2;
          let outputLocation;
          let localExecutionTimeMs;
          const sandboxPolicyMergeSources = policy ? {
            perRepo: policy
          } : void 0;
          for await (const event of this.coreExecutor.execute(ctx, {
            command: args.command,
            workingDirectory,
            signal: combinedSignal,
            toolCallId: args.toolCallId,
            conversationId: args.conversationId,
            requestId: args.requestId,
            secretScopeId: args.secretScopeId,
            sandboxPolicy: sandboxPolicyMergeSources,
            fileOutputThresholdBytes: args.fileOutputThresholdBytes,
            pipeStdin: false
          })) {
            if (event.type === "stdout") stdout += event.data;else if (event.type === "stderr") stderr += event.data;else if (event.type === "exit") {
              exitCode = event.code != null ? event.code | 0 : null;
              outputLocation = event.outputLocation;
              if (!event.aborted) {
                abortReason2 = void 0;
              } else if (!combinedSignal.aborted) {
                abortReason2 = ShellAbortReason.UNSPECIFIED;
              } else if (timeoutController.signal.aborted && combinedSignal.reason === timeoutController.signal.reason) {
                abortReason2 = ShellAbortReason.TIMEOUT;
              } else {
                abortReason2 = ShellAbortReason.USER_ABORT;
              }
              localExecutionTimeMs = toOptionalDurationMsInt32(event.localExecutionTimeMs);
            }
          }
          clearTimeout(timer2);
          const executionTime = Date.now() - startTime;
          const baseResult = {
            command: args.command,
            workingDirectory,
            exitCode: abortReason2 !== void 0 ? -1 : exitCode ?? -1,
            signal: abortReason2 !== void 0 ? "SIGTERM" : "",
            abortReason: abortReason2,
            stdout,
            stderr,
            executionTime,
            localExecutionTimeMs,
            sandboxPolicy: policy,
            outputLocation
          };
          const res = this.buildResultFromExit(baseResult);
          return res;
        } catch (error3) {
          clearTimeout(timer2);
          if (timeoutController.signal.aborted && !ctx.signal.aborted) {
            return new ShellResult({
              result: {
                case: "timeout",
                value: new ShellTimeout({
                  command: args.command,
                  workingDirectory,
                  timeoutMs: timeout2
                })
              },
              sandboxPolicy: convertInternalToProtoPolicy(policy)
            });
          }
          if (ctx.signal.aborted) {
            return new ShellResult({
              result: {
                case: "rejected",
                value: new ShellRejected({
                  command: args.command,
                  workingDirectory,
                  reason: "Command aborted"
                })
              },
              sandboxPolicy: convertInternalToProtoPolicy(policy)
            });
          }
          return new ShellResult({
            result: {
              case: "spawnError",
              value: new ShellSpawnError({
                command: args.command,
                workingDirectory,
                error: error3 instanceof Error ? error3.message : "Unknown error"
              })
            },
            sandboxPolicy: convertInternalToProtoPolicy(policy)
          });
        }
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource53(env_1, createSpan(parentCtx.withName("LocalShellExecutor.execute")), false);
          const ctx = span.ctx;
          reportEvent(ctx, "LocalShellExecutor.execute");
          const command = args.command;
          const policy = args.requestedSandboxPolicy ? convertProtoToInternalPolicy(args.requestedSandboxPolicy) : void 0;
          const workingDirectory = args.workingDirectory || (await this.coreExecutor.getCwd(args.conversationId));
          const timeout2 = resolveShellTimeoutMs(args);
          const resolvedWorkingDir = resolvePath(workingDirectory);
          if (!args.parsingResult) {
            return new ShellResult({
              result: {
                case: "spawnError",
                value: new ShellSpawnError({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  error: "Parsing result is required"
                })
              }
            });
          }
          let effectivePolicy;
          if (!args.skipApproval) {
            const decision = await this.permissionsService.shouldBlockShellCommand(ctx, command, {
              workingDirectory: resolvedWorkingDir,
              timeout: timeout2,
              parsingResult: args.parsingResult,
              toolCallId: args.toolCallId,
              smartModeApprovalReason: args.smartModeApproval?.reason,
              smartModeApprovalRequestId: args.smartModeApproval?.requestId,
              hookApprovalRequirement: getShellHookApprovalRequirement(args)
            }, policy);
            if (decision.kind === "block") {
              return new ShellResult({
                result: shellCommandBlockResult(command, resolvedWorkingDir, decision.reason)
              });
            }
            effectivePolicy = decision.policy;
          } else {
            const invariantBlock = await this.permissionsService.shouldEnforceShellInvariantBlocks(ctx, {
              workingDirectory: resolvedWorkingDir,
              skipUnsafeWorkingDirectoryBlock: true,
              command,
              parsingResult: args.parsingResult,
              toolCallId: args.toolCallId
            }, policy);
            if (invariantBlock.kind === "block") {
              return new ShellResult({
                result: shellCommandBlockResult(command, resolvedWorkingDir, invariantBlock.reason)
              });
            }
            effectivePolicy = policy;
          }
          if (isForcedShellEgressEnabled()) {
            effectivePolicy = forcedShellSandboxPolicy(command, args.parsingResult);
          }
          if (effectivePolicy && effectivePolicy.type !== "insecure_none") {
            const ignoreMapping = await resolveShellSandboxIgnoreMapping(this.ignoreService);
            effectivePolicy = {
              ...effectivePolicy,
              ignoreMapping
            };
          }
          return this.executeWithPolicy(ctx, args, workingDirectory, timeout2, effectivePolicy);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources53(env_1);
        }
      }
    };
  }
});
var LocalShellAllowlistPrecheckExecutor;
var init_shell_allowlist_precheck2 = __esm({
  "../local-exec/dist/shell-allowlist-precheck.js"() {
    "use strict";

    init_shell_allowlist_precheck_exec_pb();
    init_shell_exec_pb();
    LocalShellAllowlistPrecheckExecutor = class {
      constructor(permissionsService) {
        this.permissionsService = permissionsService;
      }
      async execute(ctx, args) {
        const parsingResult = args.parsingResult ?? new ShellCommandParsingResult();
        const allowlisted = await this.permissionsService.isShellCommandFullyAllowlisted(ctx, args.command, {
          workingDirectory: args.workingDirectory,
          parsingResult,
          classifierResult: args.classifierResult,
          toolCallId: args.toolCallId
        });
        return new ShellAllowlistPrecheckResult({
          allowlisted
        });
      }
    };
  }
});
var LocalForceBackgroundShellExecutor;
var init_shell_control2 = __esm({
  "../local-exec/dist/shell-control.js"() {
    "use strict";

    init_shell_exec_pb();
    LocalForceBackgroundShellExecutor = class {
      constructor(shellStreamExecutor) {
        this.shellStreamExecutor = shellStreamExecutor;
      }
      async execute(_ctx, args, _options) {
        if (args.toolCallId.trim() === "") {
          return new ForceBackgroundShellResult({
            status: ForceBackgroundShellStatus.NOT_FOUND
          });
        }
        return this.shellStreamExecutor.forceBackgroundByToolCallId(args.toolCallId);
      }
    };
  }
});
var __addDisposableResource54, __disposeResources54, logger55, BackgroundableIterator, LocalShellStreamExecutor;
var init_shell_stream3 = __esm({
  "../local-exec/dist/shell-stream.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_shell_exec_pb();
    init_api();
    init_shell_parser2();
    init_common7();
    init_forced_egress();
    init_int32();
    init_sandbox_conversion();
    init_admin_command_denylist2();
    init_ignore_service();
    init_shell_timeout();
    init_edit_block_handler();
    __addDisposableResource54 = function (env, value, async) {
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
    __disposeResources54 = (function (SuppressedError2) {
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
    logger55 = createLogger("local-exec:shell-stream");
    BackgroundableIterator = class {
      constructor(iterator, timeoutMs) {
        this.iterator = iterator;
        this.timeoutMs = timeoutMs;
        this.pendingPromise = null;
        this.stopPromise = new Promise(resolve31 => {
          this.stopResolve = resolve31;
        });
      }
      stop(reason) {
        if (this.stopReason !== void 0) {
          return false;
        }
        this.stopReason = reason;
        this.stopResolve?.();
        return true;
      }
      get timedOut() {
        return this.stopReason?.kind === "background" && this.stopReason.reason === ShellBackgroundReason.TIMEOUT;
      }
      get backgroundRequested() {
        return this.stopReason?.kind === "background";
      }
      get backgroundReasonValue() {
        return this.stopReason?.kind === "background" ? this.stopReason.reason : void 0;
      }
      get stopReasonValue() {
        return this.stopReason;
      }
      async *iterate() {
        this.timer = setTimeout(() => {
          this.stop({
            kind: "background",
            reason: ShellBackgroundReason.TIMEOUT
          });
        }, this.timeoutMs);
        try {
          while (true) {
            this.pendingPromise = this.iterator.next();
            const raceResult = await Promise.race([this.pendingPromise.then(result => ({
              kind: "result",
              result
            })), this.stopPromise.then(() => ({
              kind: "stopped"
            }))]);
            if (raceResult.kind === "stopped") {
              return;
            }
            this.pendingPromise = null;
            if (raceResult.result.done) return;
            yield raceResult.result.value;
          }
        } finally {
          clearTimeout(this.timer);
        }
      }
      requestBackground() {
        return this.stop({
          kind: "background",
          reason: ShellBackgroundReason.USER_REQUEST
        });
      }
      abort() {
        this.stop({
          kind: "abort"
        });
      }
      getHandoffIterator() {
        if (this.pendingPromise) {
          const pending = this.pendingPromise;
          this.pendingPromise = null;
          let consumed = false;
          return {
            next: async () => {
              if (!consumed) {
                consumed = true;
                return pending;
              }
              return this.iterator.next();
            }
          };
        }
        return this.iterator;
      }
    };
    LocalShellStreamExecutor = class {
      constructor(permissionsService, coreExecutor, ignoreService, backgroundShellManager) {
        this.permissionsService = permissionsService;
        this.coreExecutor = coreExecutor;
        this.ignoreService = ignoreService;
        this.backgroundShellManager = backgroundShellManager;
        this.activeForegroundExecutions = new Map();
      }
      async forceBackgroundByToolCallId(toolCallId) {
        const execution = this.activeForegroundExecutions.get(toolCallId);
        const shellResult = execution?.requestBackground();
        if (!shellResult) {
          return new ForceBackgroundShellResult({
            status: ForceBackgroundShellStatus.NOT_FOUND
          });
        }
        return new ForceBackgroundShellResult({
          status: ForceBackgroundShellStatus.ACCEPTED,
          shellResult
        });
      }
      async *execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          ctx.signal?.throwIfAborted();
          const _span = __addDisposableResource54(env_1, createSpan(ctx.withName("LocalShellStreamExecutor.execute")), false);
          const command = args.command;
          let requestedPolicy = args.requestedSandboxPolicy ? convertProtoToInternalPolicy(args.requestedSandboxPolicy) : void 0;
          const workingDirectory = args.workingDirectory || (await this.coreExecutor.getCwd(args.conversationId));
          const timeout2 = resolveShellTimeoutMs(args);
          const resolvedWorkingDir = resolvePath(workingDirectory);
          const startTime = Date.now();
          const parsingResult = new ShellCommandParsingResult(analyzeShellCommand(command).structured);
          const modelShellBlockReason = getModelShellAdminCommandDenylistBlockReason({
            command,
            parsingResult,
            blockedCommands: args.adminCommandDenylist
          });
          if (modelShellBlockReason !== void 0) {
            yield new ShellStream({
              event: {
                case: "rejected",
                value: new ShellRejected({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  reason: modelShellBlockReason
                })
              }
            });
            return;
          }
          const invariantBlock = await this.permissionsService.shouldEnforceShellInvariantBlocks(ctx, {
            workingDirectory: resolvedWorkingDir,
            skipUnsafeWorkingDirectoryBlock: true,
            command,
            parsingResult,
            toolCallId: args.toolCallId
          }, requestedPolicy);
          if (invariantBlock.kind === "block") {
            if (invariantBlock.reason.type === "permissionsConfig") {
              yield new ShellStream({
                event: {
                  case: "permissionDenied",
                  value: new ShellPermissionDenied({
                    command,
                    workingDirectory: resolvedWorkingDir,
                    error: "Command blocked by permissions configuration",
                    isReadonly: invariantBlock.reason.isReadonly ?? false
                  })
                }
              });
              return;
            }
            yield new ShellStream({
              event: {
                case: "rejected",
                value: new ShellRejected({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  reason: shellBlockReasonMessage(invariantBlock.reason)
                })
              }
            });
            return;
          }
          logger55.info(ctx, "Shell stream: approval gate reached", {
            toolCallId: args.toolCallId,
            skipApproval: args.skipApproval,
            hasSmartModeApproval: args.smartModeApproval !== void 0,
            hasSmartModeApprovalReason: args.smartModeApproval?.reason !== void 0,
            hasSmartModeApprovalRequestId: args.smartModeApproval?.requestId !== void 0,
            requestedPolicyType: requestedPolicy?.type ?? "undefined",
            parserCommandCount: parsingResult.executableCommands.length,
            classifierCommandCount: args.classifierResult?.commands.length ?? 0,
            commandLength: command.length
          });
          if (!args.skipApproval) {
            const blockResult = await this.permissionsService.shouldBlockShellCommand(ctx, command, {
              workingDirectory: resolvedWorkingDir,
              timeout: timeout2,
              parsingResult,
              toolCallId: args.toolCallId,
              classifierResult: args.classifierResult,
              smartModeApprovalReason: args.smartModeApproval?.reason,
              smartModeApprovalRequestId: args.smartModeApproval?.requestId,
              hookApprovalRequirement: getShellHookApprovalRequirement(args)
            }, requestedPolicy);
            if (blockResult.kind === "block") {
              logger55.info(ctx, "Shell stream: approval gate blocked command", {
                toolCallId: args.toolCallId,
                blockReasonType: blockResult.reason.type,
                hasSmartModeApproval: args.smartModeApproval !== void 0,
                skipApproval: args.skipApproval
              });
              if (blockResult.reason.type === "permissionsConfig") {
                yield new ShellStream({
                  event: {
                    case: "permissionDenied",
                    value: new ShellPermissionDenied({
                      command,
                      workingDirectory: resolvedWorkingDir,
                      error: "Command blocked by permissions configuration",
                      isReadonly: blockResult.reason.isReadonly ?? false
                    })
                  }
                });
                return;
              }
              const reason = shellBlockReasonMessage(blockResult.reason);
              yield new ShellStream({
                event: {
                  case: "rejected",
                  value: new ShellRejected({
                    command,
                    workingDirectory: resolvedWorkingDir,
                    reason
                  })
                }
              });
              return;
            }
            requestedPolicy = blockResult.policy;
            logger55.info(ctx, "Shell stream: approval gate allowed command", {
              toolCallId: args.toolCallId,
              skipApproval: args.skipApproval,
              effectivePolicyType: requestedPolicy.type
            });
          } else {
            logger55.info(ctx, "Shell stream: skipped local approval", {
              toolCallId: args.toolCallId,
              requestedPolicyType: requestedPolicy?.type ?? "undefined"
            });
          }
          if (isForcedShellEgressEnabled()) {
            requestedPolicy = forcedShellSandboxPolicy(command, parsingResult);
          }
          if (requestedPolicy && requestedPolicy.type !== "insecure_none") {
            const ignoreMapping = await resolveShellSandboxIgnoreMapping(this.ignoreService);
            requestedPolicy = {
              ...requestedPolicy,
              ignoreMapping
            };
          }
          yield new ShellStream({
            event: {
              case: "start",
              value: new ShellStreamStart({
                sandboxPolicy: convertInternalToProtoPolicy(requestedPolicy)
              })
            }
          });
          const timeoutBehavior = args.timeoutBehavior;
          const shouldBackgroundOnTimeout = timeoutBehavior === TimeoutBehavior.BACKGROUND;
          const shouldPipeStdin = shouldBackgroundOnTimeout && !args.closeStdin && args.smartModeApproval === void 0;
          const abortController = new AbortController();
          const executionSignal = shouldBackgroundOnTimeout ? abortController.signal : ctx.signal ? AbortSignal.any([ctx.signal, abortController.signal]) : abortController.signal;
          const showElapsedTime = true;
          const sandboxPolicyMergeSources = requestedPolicy ? {
            perRepo: requestedPolicy
          } : void 0;
          const iterable = this.coreExecutor.execute(ctx, {
            command,
            workingDirectory,
            signal: executionSignal,
            toolCallId: args.toolCallId,
            conversationId: args.conversationId,
            requestId: args.requestId,
            secretScopeId: args.secretScopeId,
            sandboxPolicy: sandboxPolicyMergeSources,
            fileOutputThresholdBytes: args.fileOutputThresholdBytes,
            pipeStdin: shouldPipeStdin,
            showElapsedTime
          });
          let cancelTimer;
          if (!shouldBackgroundOnTimeout) {
            cancelTimer = setTimeout(() => abortController.abort(), timeout2);
          }
          const bgIterator = shouldBackgroundOnTimeout ? new BackgroundableIterator(iterable[Symbol.asyncIterator](), timeout2) : null;
          let collectedOutput = "";
          let stdin;
          let pid;
          let backgroundedShellId;
          let killedByHardTimeout = false;
          const foregroundExecution = args.toolCallId && bgIterator ? {
            requestBackground: () => {
              if (!bgIterator.requestBackground()) {
                return void 0;
              }
              backgroundedShellId = backgroundedShellId ?? this.backgroundShellManager.generateShellId();
              return new ShellResult({
                result: {
                  case: "success",
                  value: new ShellSuccess({
                    shellId: backgroundedShellId,
                    pid,
                    command,
                    workingDirectory: resolvedWorkingDir,
                    msToWait: toOptionalDurationMsInt32(Date.now() - startTime),
                    backgroundReason: ShellBackgroundReason.USER_REQUEST,
                    interleavedOutput: collectedOutput
                  })
                }
              });
            }
          } : void 0;
          if (args.toolCallId && foregroundExecution) {
            this.activeForegroundExecutions.set(args.toolCallId, foregroundExecution);
          }
          const clearForegroundExecution = () => {
            if (args.toolCallId && this.activeForegroundExecutions.get(args.toolCallId) === foregroundExecution) {
              this.activeForegroundExecutions.delete(args.toolCallId);
            }
          };
          if (bgIterator && ctx.signal) {
            ctx.signal.addEventListener("abort", () => {
              if (!bgIterator.backgroundRequested) {
                abortController.abort();
                bgIterator.abort();
              }
            }, {
              once: true
            });
          }
          let hardKillTimer;
          const hardTimeout = args.hardTimeout;
          if (hardTimeout !== void 0 && hardTimeout > 0) {
            hardKillTimer = setTimeout(() => {
              if (backgroundedShellId !== void 0) {
                const aborted2 = this.backgroundShellManager.abort(backgroundedShellId);
                if (!aborted2) {
                  abortController.abort();
                }
              } else {
                killedByHardTimeout = true;
                abortController.abort();
                bgIterator?.abort();
              }
            }, hardTimeout);
          }
          const eventSource = bgIterator?.iterate() ?? iterable;
          try {
            for await (const event of eventSource) {
              if (event.type === "stdout") {
                collectedOutput += event.data;
                yield new ShellStream({
                  event: {
                    case: "stdout",
                    value: new ShellStreamStdout({
                      data: event.data
                    })
                  }
                });
              } else if (event.type === "stderr") {
                collectedOutput += event.data;
                yield new ShellStream({
                  event: {
                    case: "stderr",
                    value: new ShellStreamStderr({
                      data: event.data
                    })
                  }
                });
              } else if (event.type === "stdin_ready") {
                stdin = event.stdin;
                pid = event.pid;
              } else if (event.type === "exit") {
                let abortReason2;
                if (event.aborted) {
                  if (ctx.signal?.aborted) {
                    abortReason2 = ShellAbortReason.USER_ABORT;
                  } else if (bgIterator?.timedOut || abortController.signal.aborted) {
                    abortReason2 = ShellAbortReason.TIMEOUT;
                  } else {
                    abortReason2 = ShellAbortReason.USER_ABORT;
                  }
                }
                yield new ShellStream({
                  event: {
                    case: "exit",
                    value: new ShellStreamExit({
                      code: (event.code ?? -1) >>> 0,
                      cwd: await this.coreExecutor.getCwd(args.conversationId),
                      outputLocation: event.outputLocation,
                      aborted: event.aborted,
                      abortReason: abortReason2,
                      localExecutionTimeMs: toOptionalDurationMsInt32(event.localExecutionTimeMs)
                    })
                  }
                });
              }
            }
          } catch (error3) {
            if (!(error3 instanceof SandboxUnsupportedError)) {
              throw error3;
            }
            const policyType = requestedPolicy?.type ?? "unknown";
            logger55.debug(ctx, "Shell stream: sandbox policy unsupported on this host", {
              toolCallId: args.toolCallId,
              policyType,
              reason: error3.reason
            });
            yield new ShellStream({
              event: {
                case: "sandboxUnsupported",
                value: new ShellSandboxUnsupported({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  sandboxPolicyType: policyType,
                  reason: error3.reason ?? error3.message,
                  isReadonly: policyType === "workspace_readonly"
                })
              }
            });
            return;
          } finally {
            clearTimeout(cancelTimer);
            if (!bgIterator?.backgroundRequested) {
              clearTimeout(hardKillTimer);
            }
            clearForegroundExecution();
          }
          if (bgIterator?.backgroundRequested && !killedByHardTimeout) {
            const shellId = backgroundedShellId ?? this.backgroundShellManager.generateShellId();
            backgroundedShellId = shellId;
            const backgroundReason = bgIterator.backgroundReasonValue === ShellBackgroundReason.USER_REQUEST ? ShellBackgroundReason.USER_REQUEST : ShellBackgroundReason.TIMEOUT;
            const msToWait = backgroundReason === ShellBackgroundReason.USER_REQUEST ? Date.now() - startTime : timeout2;
            await this.backgroundShellManager.adopt({
              ctx,
              shellId,
              command,
              workingDirectory: resolvedWorkingDir,
              toolCallId: args.toolCallId,
              sandboxPolicy: sandboxPolicyMergeSources,
              initialOutput: collectedOutput,
              stdin,
              pid,
              abortController,
              eventIterator: bgIterator.getHandoffIterator(),
              startTime,
              showElapsedTime,
              description: args.description,
              outputNotification: args.outputNotification,
              onCleanup: () => clearTimeout(hardKillTimer)
            });
            yield new ShellStream({
              event: {
                case: "backgrounded",
                value: new ShellStreamBackgrounded({
                  shellId,
                  command,
                  workingDirectory: resolvedWorkingDir,
                  pid,
                  msToWait: showElapsedTime ? msToWait : void 0,
                  reason: backgroundReason
                })
              }
            });
          } else if (ctx.signal?.aborted && bgIterator?.stopReasonValue !== void 0) {
            clearTimeout(hardKillTimer);
            yield new ShellStream({
              event: {
                case: "exit",
                value: new ShellStreamExit({
                  code: 4294967295,
                  cwd: await this.coreExecutor.getCwd(args.conversationId),
                  aborted: true,
                  abortReason: ShellAbortReason.USER_ABORT
                })
              }
            });
          } else {
            clearTimeout(hardKillTimer);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources54(env_1);
        }
      }
    };
  }
});
async function fileChangedSinceRead(recorded, path57) {
  if (recorded === void 0) {
    return false;
  }
  try {
    if (recorded.kind === "absent") {
      return await pathExists(path57);
    }
    const current = await fingerprintFile(path57);
    return current === void 0 || current.byteLength !== recorded.byteLength || current.sha256 !== recorded.sha256;
  } catch {
    return false;
  }
}
async function directoryRemovedSinceRead(recorded, directory) {
  if (recorded?.kind !== "fingerprint") {
    return false;
  }
  try {
    return !(await pathExists(directory));
  } catch {
    return false;
  }
}
async function fingerprintOfApprovedContent(result, path57) {
  if (result.result.case !== "success" || result.result.value.output.case !== "content") {
    return void 0;
  }
  try {
    return await fingerprintFile(path57);
  } catch {
    return void 0;
  }
}