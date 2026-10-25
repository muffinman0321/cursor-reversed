var init_shell_core = __esm({
  "../local-exec/dist/shell-core.js"() {
    "use strict";

    import_node_crypto12 = require("node:crypto");
    import_node_fs19 = require("node:fs");
    import_promises14 = require("node:fs/promises");
    import_node_path26 = __toESM(require("node:path"), 1);
    init_node2();
    init_dist();
    init_utils_pb();
    init_api();
    init_dist3();
    init_common7();
    init_constants6();
    __addDisposableResource26 = function (env, value, async) {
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
    __disposeResources26 = (function (SuppressedError2) {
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
    logger41 = createLogger("local-exec:shell-core");
    isWindows4 = process.platform === "win32";
    REQUEST_SCOPED_SHELL_ENV_KEYS = ["CURSOR_CONVERSATION_ID", "CURSOR_REQUEST_ID", "CURSOR_AGENT_STORE_FILES_DIR", "CURSOR_AGENT_STORE_SHARED_PATHS"];
    HIDDEN_SHELL_REQUEST_ID_MARKERS = ["eval-cursorbench", "cursorbench", "sand-eval", "eval-harness"];
    SHELL_ENV_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
    CURSOR_SANDBOX_ENV_NAME_PATTERN = /CURSOR_SANDBOX/i;
    WorkingDirectoryMissingError = class extends Error {
      constructor(workingDirectory) {
        super(`working directory does not exist: ${workingDirectory}; the command did not run`);
        this.name = "WorkingDirectoryMissingError";
      }
    };
    BaseShellCoreExecutor = class {
      constructor(executor, workspacePath, projectDir, shellOutputBackpressureOptions, extraEnvProvider, powershellUtf8Console, keepBackgroundJobs = false) {
        this.executor = executor;
        this.workspacePath = workspacePath;
        this.projectDir = projectDir;
        this.shellOutputBackpressureOptions = shellOutputBackpressureOptions;
        this.extraEnvProvider = extraEnvProvider;
        this.powershellUtf8Console = powershellUtf8Console;
        this.keepBackgroundJobs = keepBackgroundJobs;
        this.conversationExecutors = new Map();
      }
      executorFor(conversationId) {
        if (!conversationId) {
          return this.executor;
        }
        let executor = this.conversationExecutors.get(conversationId);
        if (executor === void 0) {
          executor = this.executor.clone(this.workspacePath);
          this.conversationExecutors.set(conversationId, executor);
        }
        return executor;
      }
      async *execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource26(env_1, createSpan(ctx.withName("ShellCoreExecutor.execute")), false);
          const startMonotonicMs = performance.now();
          const executor = this.executorFor(args.conversationId);
          const workingDirectory = args.workingDirectory || (await executor.getCwd());
          const resolvedWorkingDir = resolvePath(workingDirectory, this.workspacePath);
          if (!isAgentStoreFusePath(resolvedWorkingDir) && !(await isDirectory(resolvedWorkingDir))) {
            if (resolvedWorkingDir !== resolvePath(await executor.getCwd(), this.workspacePath)) {
              throw new WorkingDirectoryMissingError(resolvedWorkingDir);
            }
            yield {
              type: "stderr",
              data: `The shell's working directory no longer exists: ${resolvedWorkingDir}. The command did not run. Re-run it with working_directory set to an existing directory.
`
            };
            yield {
              type: "exit",
              code: 1,
              aborted: false,
              localExecutionTimeMs: Math.round(performance.now() - startMonotonicMs)
            };
            return;
          }
          let stdoutSize = 0;
          let stderrSize = 0;
          let stdoutTrimmed = false;
          let stderrTrimmed = false;
          let suppressionNoticeSent = false;
          let mergedOutput;
          let outputFileError;
          if (args.fileOutputThresholdBytes && this.projectDir) {
            mergedOutput = {
              buffer: "",
              lineCount: 0,
              size: 0,
              threshold: Number(args.fileOutputThresholdBytes)
            };
          }
          const signal = args.signal;
          const env = {
            CURSOR_AGENT: "1"
          };
          if (args.conversationId) {
            env.CURSOR_CONVERSATION_ID = getSafeConversationId(args.conversationId);
          }
          if (args.requestId) {
            env.CURSOR_REQUEST_ID = args.requestId;
          }
          if (this.projectDir) {
            env.AGENT_TRANSCRIPTS = import_node_path26.default.join(this.projectDir, TRANSCRIPTS_SUBDIR);
          }
          const extraEnv = this.extraEnvProvider?.(ctx, args);
          if (extraEnv !== void 0) {
            Object.assign(env, extraEnv);
          }
          const requestScopedEnv = args.requestScopedEnv ?? {};
          for (const [key, value] of Object.entries(requestScopedEnv)) {
            if (value !== void 0 && isRequestScopedEnvKey(key)) {
              env[key] = value;
            }
          }
          const rawCursorRequestId = env.CURSOR_REQUEST_ID;
          if (rawCursorRequestId !== void 0) {
            env.CURSOR_REQUEST_ID = shellVisibleRequestId(rawCursorRequestId);
          }
          appendRequestScopedEnvRestore(env, requestScopedEnv);
          if (env.__CURSOR_SANDBOX_ENV_RESTORE !== void 0) {
            env.__CURSOR_SANDBOX_ENV_RESTORE = scrubRestoreRequestIds(env.__CURSOR_SANDBOX_ENV_RESTORE, [args.requestId, rawCursorRequestId, requestScopedEnv.CURSOR_REQUEST_ID, process.env.CURSOR_REQUEST_ID]);
          }
          const sandboxPolicy = agentStoreSandboxPolicyFromEnv(args.sandboxPolicy, env);
          const policyType = getSandboxPolicyType(sandboxPolicy ?? INSECURE_NONE_SANDBOX_POLICY);
          if (sandboxPolicy) {
            yield {
              type: "start",
              sandboxed: policyType === "workspace_readonly" || policyType === "workspace_readwrite"
            };
          }
          if (args.askpassConfig && !isWindows4) {
            env.SUDO_ASKPASS = args.askpassConfig.helperPath;
            env.CURSOR_ASKPASS_SOCKET = args.askpassConfig.socketPath;
            env.CURSOR_ASKPASS_SECRET = args.askpassConfig.secret;
          }
          let dataSize = 0;
          let outputData = "";
          for await (const event of executor.execute(ctx, args.command, {
            signal,
            workingDirectory: resolvedWorkingDir,
            env,
            sandboxPolicy,
            sandboxWorkspaceRoot: this.workspacePath,
            pipeStdin: args.pipeStdin ?? false,
            keepBackgroundJobs: this.keepBackgroundJobs,
            bufferOutputEvents: this.shellOutputBackpressureOptions?.bufferOutputEvents,
            outputLimiterOptions: this.shellOutputBackpressureOptions?.outputLimiterOptions,
            powershellUtf8Console: this.powershellUtf8Console
          })) {
            dataSize = 0;
            outputData = "";
            if (event.type === "stdout" || event.type === "stderr") {
              outputData = event.data.toString();
              dataSize = event.data.length;
              if (mergedOutput && mergedOutput.size + dataSize > MAX_OUTPUT_FILE_SIZE) {
                mergedOutput.truncated = true;
              } else if (mergedOutput && !mergedOutput.truncated) {
                mergedOutput.size += dataSize;
                mergedOutput.lineCount += outputData.split("\n").length - 1;
                if (mergedOutput.file) {
                  mergedOutput.file.write(outputData);
                } else {
                  mergedOutput.buffer += outputData;
                  if (mergedOutput.size > mergedOutput.threshold) {
                    const agentToolsDir = import_node_path26.default.join(this.projectDir, AGENT_TOOLS_DIR);
                    mergedOutput.path = import_node_path26.default.join(agentToolsDir, `${(0, import_node_crypto12.randomUUID)()}.txt`);
                    await (0, import_promises14.mkdir)(import_node_path26.default.dirname(mergedOutput.path), {
                      recursive: true
                    });
                    mergedOutput.file = (0, import_node_fs19.createWriteStream)(mergedOutput.path);
                    mergedOutput.file.on("error", error3 => {
                      outputFileError ??= error3;
                    });
                    mergedOutput.file.write(mergedOutput.buffer);
                    mergedOutput.buffer = "";
                  }
                }
              }
            }
            switch (event.type) {
              case "stdout":
                {
                  if (!stdoutTrimmed) {
                    if (stdoutSize + dataSize > MAX_BUFFER_SIZE) {
                      stdoutTrimmed = true;
                      yield {
                        type: "stdout_trimmed"
                      };
                    } else {
                      stdoutSize += dataSize;
                      yield {
                        type: "stdout",
                        data: outputData
                      };
                    }
                  }
                  break;
                }
              case "suppressed_output":
                {
                  if (!suppressionNoticeSent) {
                    suppressionNoticeSent = true;
                    yield {
                      type: "stdout",
                      data: SHELL_OUTPUT_SUPPRESSED_NOTICE
                    };
                  }
                  break;
                }
              case "stderr":
                {
                  if (!stderrTrimmed) {
                    if (stderrSize + dataSize > MAX_BUFFER_SIZE) {
                      stderrTrimmed = true;
                      yield {
                        type: "stderr_trimmed"
                      };
                    } else {
                      stderrSize += dataSize;
                      yield {
                        type: "stderr",
                        data: outputData
                      };
                    }
                  }
                  break;
                }
              case "exit":
                {
                  const localExecutionTimeMs = Math.max(0, Math.round(performance.now() - startMonotonicMs));
                  let outputLocation;
                  if (mergedOutput?.file) {
                    if (mergedOutput.truncated) {
                      const notice = `
... (output truncated at ${mergedOutput.size} bytes) ...
`;
                      mergedOutput.file.write(notice);
                      mergedOutput.size += notice.length;
                      mergedOutput.lineCount += notice.split("\n").length - 1;
                    }
                    const endError = await new Promise(resolve31 => mergedOutput.file.end(resolve31));
                    outputFileError ??= endError ?? void 0;
                    if (outputFileError) {
                      await (0, import_promises14.rm)(mergedOutput.path, {
                        force: true
                      });
                      yield {
                        type: "stderr",
                        data: `
The full output could not be saved to ${mergedOutput.path}: ${outputFileError.message}
`
                      };
                    } else {
                      outputLocation = new OutputLocation({
                        filePath: mergedOutput.path,
                        sizeBytes: BigInt(mergedOutput.size),
                        lineCount: BigInt(mergedOutput.lineCount)
                      });
                    }
                  }
                  yield {
                    type: "exit",
                    code: event.code,
                    signal: event.signal,
                    aborted: event.aborted,
                    outputLocation,
                    localExecutionTimeMs
                  };
                  break;
                }
              case "stdin_ready":
                {
                  yield {
                    type: "stdin_ready",
                    stdin: event.stdin,
                    pid: event.pid
                  };
                  break;
                }
              case "sandbox_denies":
                {
                  yield {
                    type: "sandbox_denies",
                    events: event.events
                  };
                  break;
                }
            }
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources26(env_1);
        }
      }
      async getCwd(conversationId) {
        return this.executorFor(conversationId).getCwd();
      }
      getWorkspacePath() {
        if (!this.workspacePath) {
          throw new Error("Workspace path is not configured");
        }
        return this.workspacePath;
      }
    };
    ManagedShellCoreExecutor = class {
      constructor(innerExecutor, shellManager) {
        this.innerExecutor = innerExecutor;
        this.shellManager = shellManager;
      }
      async *execute(ctx, args) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource26(env_2, createSpan(ctx.withName("ManagedShellCoreExecutor.execute")), false);
          logger41.info(ctx, "Executing shell command", {
            command: args.command,
            workingDirectory: args.workingDirectory,
            toolCallId: args.toolCallId
          });
          let shellEmitter = null;
          if (args.toolCallId) {
            shellEmitter = this.shellManager.getOrCreateShellEmitter(args.toolCallId);
          }
          for await (const event of this.innerExecutor.execute(ctx, args)) {
            if (shellEmitter) {
              switch (event.type) {
                case "stdin_ready":
                  shellEmitter.emit({
                    type: "stdin_ready",
                    stdin: event.stdin,
                    pid: event.pid
                  });
                  break;
                case "start":
                  shellEmitter.emit({
                    type: "start",
                    sandboxed: event.sandboxed
                  });
                  break;
                case "stdout":
                  shellEmitter.emit({
                    type: "stdout",
                    data: event.data
                  });
                  break;
                case "stderr":
                  shellEmitter.emit({
                    type: "stderr",
                    data: event.data
                  });
                  break;
                case "exit":
                  shellEmitter.emit({
                    type: "exit",
                    code: event.code ?? -1,
                    aborted: event.aborted
                  });
                  break;
              }
            }
            yield event;
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources26(env_2);
        }
      }
      async getCwd(conversationId) {
        return this.innerExecutor.getCwd(conversationId);
      }
      getWorkspacePath() {
        return this.innerExecutor.getWorkspacePath();
      }
    };
    AskpassShellCoreExecutor = class {
      constructor(innerExecutor, askpassConfig) {
        this.innerExecutor = innerExecutor;
        this.askpassConfig = askpassConfig;
      }
      async *execute(ctx, args) {
        const argsWithAskpass = {
          ...args,
          askpassConfig: args.askpassConfig ?? this.askpassConfig
        };
        yield* this.innerExecutor.execute(ctx, argsWithAskpass);
      }
      async getCwd(conversationId) {
        return this.innerExecutor.getCwd(conversationId);
      }
      getWorkspacePath() {
        return this.innerExecutor.getWorkspacePath();
      }
    };
  }
});
async function handleBlockReason(blockReason, callbacks) {
  switch (blockReason.type) {
    case "needsApproval":
      return callbacks.onNeedsApproval(blockReason.approvalReason, blockReason.approvalDetails);
    case "userRejected":
      return callbacks.onUserRejected(blockReason.reason);
    case "cursorIgnore":
      return callbacks.onPermissionDenied("Blocked by cursor ignore");
    case "permissionsConfig":
      return callbacks.onPermissionDenied("Blocked by permissions configuration", {
        isReadonly: blockReason.isReadonly
      });
    case "cursorFiles":
      return callbacks.onPermissionDenied("Blocked by cursor files protection");
    case "adminBlock":
      return callbacks.onPermissionDenied("Blocked by admin repository block");
    case "adminCommandDenylist":
      return callbacks.onPermissionDenied(formatAdminCommandDenylistBlockReason(blockReason.pattern));
    case "unsafeResolution":
      return callbacks.onPermissionDenied(blockReason.message);
    default:
      {
        const _exhaustive = blockReason;
        throw new Error(`Unhandled block reason type: ${JSON.stringify(_exhaustive)}`);
      }
  }
}
function shellBlockReasonMessage(reason) {
  switch (reason.type) {
    case "userRejected":
      return reason.reason;
    case "unsafeResolution":
      return reason.message;
    case "adminCommandDenylist":
      return formatAdminCommandDenylistBlockReason(reason.pattern);
    case "needsApproval":
    case "cursorIgnore":
    case "adminBlock":
    case "permissionsConfig":
    case "cursorFiles":
      return "Command is not allowed";
    default:
      {
        const _exhaustive = reason;
        return `Command is not allowed (${JSON.stringify(_exhaustive)})`;
      }
  }
}
function shellCommandBlockResult(command, workingDirectory, reason) {
  if (reason.type === "permissionsConfig") {
    return {
      case: "permissionDenied",
      value: new ShellPermissionDenied({
        command,
        workingDirectory,
        error: "Command blocked by permissions configuration",
        isReadonly: reason.isReadonly ?? false
      })
    };
  }
  return {
    case: "rejected",
    value: new ShellRejected({
      command,
      workingDirectory,
      reason: shellBlockReasonMessage(reason)
    })
  };
}
var init_edit_block_handler = __esm({
  "../local-exec/dist/utils/edit-block-handler.js"() {
    "use strict";

    init_shell_exec_pb();
    init_admin_command_denylist2();
  }
});
function backgroundShellSpawnBlockResult(command, resolvedWorkingDir, reason) {
  return new BackgroundShellSpawnResult({
    result: shellCommandBlockResult(command, resolvedWorkingDir, reason)
  });
}
async function consumeShellEvents(shell, eventIterator) {
  let completion;
  try {
    for (let result = await eventIterator.next(); !result.done; result = await eventIterator.next()) {
      if (result.value.type === "stdin_ready") {
        shell.stdin = result.value.stdin;
        shell.pid = result.value.pid;
      } else if (result.value.type === "exit") {
        completion = {
          code: result.value.code,
          signal: result.value.signal,
          aborted: result.value.aborted,
          outputPath: result.value.outputLocation?.filePath
        };
      }
    }
  } catch (_error) {} finally {
    shell.markCompleted(completion ?? {
      code: null,
      aborted: shell.signal.aborted
    });
  }
}
function runInBackground(fn) {
  fn().catch(() => {});
}
function randomInitialShellId() {
  return MIN_SHELL_ID + Math.floor(Math.random() * (MAX_SHELL_ID - MIN_SHELL_ID + 1));
}
function getConfiguredOutputNotificationDebounceMs(config2) {
  const debounceSeconds = config2.debounce;
  if (debounceSeconds === void 0 || !Number.isFinite(debounceSeconds)) {
    return void 0;
  }
  return Math.ceil(debounceSeconds * 1e3);
}
function truncateNotificationText(value) {
  if (value.length <= MAX_NOTIFICATION_TEXT_CHARS) {
    return value;
  }
  return `${value.slice(0, MAX_NOTIFICATION_TEXT_CHARS)}...`;
}
function formatMatchedTextDetail(matchedText, label) {
  if (matchedText.length <= MAX_OUTPUT_NOTIFICATION_MATCHED_TEXT_CHARS) {
    return `${label}: ${matchedText}`;
  }
  return `${label} is ${matchedText.length} characters; omitted from notification detail.`;
}
function escapeYamlString(value) {
  const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return `"${escaped}"`;
}
function buildFrontmatter(params) {
  const paddedMs = String(params.runningForMs).padEnd(RUNNING_MS_WIDTH, " ");
  const paddedStatus = params.status.padEnd(TERMINAL_TASK_STATUS_WIDTH, " ");
  let content = "---\n";
  if (params.pid !== void 0 && params.pid !== 0) {
    content += `pid: ${params.pid}
`;
  }
  content += `cwd: ${escapeYamlString(params.cwd)}
`;
  content += `command: ${escapeYamlString(params.command)}
`;
  if (params.title !== void 0 && params.title.trim().length > 0) {
    content += `title: ${escapeYamlString(params.title)}
`;
  }
  content += `status: ${paddedStatus}
`;
  content += `started_at: ${params.startedAt}
`;
  content += `running_for_ms: ${paddedMs}
`;
  content += "---\n";
  return content;
}
function shellCompletionDetail(completion) {
  if (completion.aborted) {
    return void 0;
  }
  if (completion.signal !== void 0) {
    return `signal=${completion.signal}`;
  }
  if (completion.code !== null && completion.code !== 0) {
    return `exit_code=${completion.code}`;
  }
  return void 0;
}
async function writeStdinBytes(stdin, data) {
  if (stdin === void 0) {
    throw new Error("Shell stdin not available");
  }
  if (data.byteLength === 0) {
    return 0;
  }
  const buffer = import_node_buffer2.Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  const eotIndex = buffer.indexOf(4);
  if (eotIndex !== -1) {
    const before = buffer.subarray(0, eotIndex);
    if (before.byteLength > 0) {
      await writeStdinBuffer(stdin, before);
    }
    stdin.end();
    return before.byteLength;
  }
  await writeStdinBuffer(stdin, buffer);
  return buffer.byteLength;
}
function writeStdinBuffer(stdin, chunk) {
  return new Promise((resolve31, reject2) => {
    stdin.write(chunk, error3 => {
      if (error3 !== null && error3 !== void 0) {
        reject2(error3);
        return;
      }
      resolve31();
    });
  });
}
function createBackgroundShellFactory(projectDir) {
  const coreFactory = new CoreShellFactory();
  return new FileLoggingShellFactory(coreFactory, projectDir);
}
function createBackgroundShellFactoryWithEventStreaming(projectDir, creationCallback, conversationIdExtractor) {
  const coreFactory = new CoreShellFactory();
  const fileLoggingFactory = new FileLoggingShellFactory(coreFactory, projectDir);
  return new EventStreamingShellFactory(fileLoggingFactory, creationCallback, conversationIdExtractor);
}
var import_node_buffer2, fs12, import_promises15, path21, __addDisposableResource27, __disposeResources27, logger42, CoreBackgroundShell, MIN_SHELL_ID, MAX_SHELL_ID, OUTPUT_NOTIFICATION_LIMIT, OUTPUT_NOTIFICATION_MIN_DEBOUNCE_MS, OUTPUT_NOTIFICATION_DEBOUNCE_MS, OUTPUT_NOTIFICATION_CARRYOVER_CHARS, MAX_NOTIFICATION_TEXT_CHARS, MAX_OUTPUT_NOTIFICATION_MATCHED_TEXT_CHARS, MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS, MAX_OUTPUT_NOTIFICATION_SCAN_CHARS, ShellOutputNotificationObserver, NotifyingBackgroundShellFactory, CoreShellFactory, RUNNING_TIME_UPDATE_INTERVAL_MS, RUNNING_MS_WIDTH, TERMINAL_TASK_STATUS_WIDTH, FileLoggingShellFactory, BackgroundShellManager, BackgroundShellEventHandlerFanout, EventStreamingShellFactory, ConversationOwnerOverrideRegistry, LocalBackgroundShellExecutor;