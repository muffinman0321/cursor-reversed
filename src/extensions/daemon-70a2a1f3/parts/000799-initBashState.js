async function initBashState(options2) {
  const env = {
    ...process.env,
    ...SHELL_ENV_OVERRIDES,
    ...options2?.env
  };
  const STATE_MARKER = "__CURSOR_STATE_MARKER__";
  const args = ["-O", "extglob", "-ilc", dump_bash_state_default + ` builtin printf '${STATE_MARKER}\\n'; dump_bash_state`];
  const bashPath = getBashPath(options2?.userTerminalHint);
  if (!bashPath) {
    throw new Error("Can't find Bash");
  }
  const child = spawnWithSignal(bashPath, args, {
    env,
    detached: true,
    stdio: ["ignore", "pipe", "pipe"]
  }, {
    type: "insecure_none"
  }, options2?.signal);
  let fullOutput = "";
  child.stdout?.on("data", data => {
    fullOutput += data.toString();
  });
  child.on("error", error3 => {
    console.warn(`[shell-exec] bash state init spawn failed; falling back to empty state: ${error3 instanceof Error ? error3.message : String(error3)}`);
  });
  await new Promise(resolve31 => {
    child.on("close", () => {
      resolve31(void 0);
    });
  });
  const snapshot = parseShellStateOutput(fullOutput, STATE_MARKER);
  const stateWithoutMarkers = extractStateDump(snapshot, BASH_STATE_START_MARKER, BASH_STATE_END_MARKER) ?? `${process.cwd()}
`;
  const {
    cwd,
    rest
  } = splitPwdAndState(stateWithoutMarkers);
  const useFileStateTransport = process.platform === "win32";
  const initialCwd = process.platform === "win32" ? process.cwd() : cwd;
  return new BashState(initialCwd, rest, options2?.userTerminalHint, useFileStateTransport);
}
var import_promises10, import_node_os10, import_node_path22, __addDisposableResource18, __disposeResources18, BashState;
var init_bash = __esm({
  "../shell-exec/dist/shell-state/bash.js"() {
    "use strict";

    import_promises10 = require("node:fs/promises");
    import_node_os10 = __toESM(require("node:os"), 1);
    import_node_path22 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist3();
    init_core3();
    init_state_dump();
    init_shell_types();
    init_sandbox3();
    init_runtime_env();
    __addDisposableResource18 = function (env, value, async) {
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
    __disposeResources18 = (function (SuppressedError2) {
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
    BashState = class _BashState {
      cwd;
      state;
      userTerminalHint;
      useFileStateTransport;
      commandPipeUnreadable;
      constructor(cwd, state, userTerminalHint, useFileStateTransport = false, commandPipeUnreadable = false) {
        this.cwd = cwd;
        this.state = state;
        this.userTerminalHint = userTerminalHint;
        this.useFileStateTransport = useFileStateTransport;
        this.commandPipeUnreadable = commandPipeUnreadable;
      }
      async getCwd() {
        return this.cwd;
      }
      clone(workingDirectory) {
        return new _BashState(workingDirectory ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
      }
      resetSessionCwdAfterHopCdFailure(args) {
        const {
          cwd,
          sandboxWorkspaceRoot
        } = args;
        if (import_node_path22.default.resolve(cwd) !== import_node_path22.default.resolve(this.cwd)) {
          return;
        }
        this.cwd = sandboxWorkspaceRoot !== void 0 && import_node_path22.default.resolve(sandboxWorkspaceRoot) !== import_node_path22.default.resolve(cwd) && !isFuseMountPath(sandboxWorkspaceRoot) ? sandboxWorkspaceRoot : safeFallbackSpawnCwd();
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource18(env_1, createSpan(ctx.withName("BashState.execute")), false);
          const pipeStdin = options2?.pipeStdin ?? false;
          const iterable = createWritableIterable();
          const cwd = options2?.workingDirectory ?? this.cwd;
          const env = {
            ...process.env,
            ...SHELL_ENV_OVERRIDES,
            ...options2?.env
          };
          let core2 = `builtin eval "$1"`;
          if (!pipeStdin) {
            core2 += " < /dev/null";
          }
          const sudoAliasInjection = getSudoAliasInjection(env);
          const useFileTransport = this.useFileStateTransport;
          const pipeCommand = !useFileTransport && !this.commandPipeUnreadable;
          let tempDir;
          let stateInputPath;
          let stateOutputPath;
          if (useFileTransport) {
            tempDir = await (0, import_promises10.mkdtemp)(import_node_path22.default.join(import_node_os10.default.tmpdir(), "cursor-bash-state-"));
            const dirname26 = import_node_path22.default.basename(tempDir);
            stateInputPath = import_node_path22.default.join(tempDir, "state-in");
            stateOutputPath = import_node_path22.default.join(tempDir, "state-out");
            await (0, import_promises10.writeFile)(stateInputPath, this.state, "utf8");
            await (0, import_promises10.writeFile)(stateOutputPath, "", "utf8").catch(() => {});
            const gitBashInputPath = windowsPathToGitBash(stateInputPath);
            const gitBashOutputPath = windowsPathToGitBash(stateOutputPath);
            env.CURSOR_STATE_INPUT_FILE = gitBashInputPath;
            env.CURSOR_STATE_OUTPUT_FILE = gitBashOutputPath;
          }
          const stateLoader = useFileTransport ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)";
          const stateWriter = useFileTransport ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4";
          const c = (pipeCommand ? READ_PIPED_COMMAND : "") + `${stateLoader} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + SANDBOX_TEMP_RESTORE_EVAL + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${sudoAliasInjection}${core2}; }; COMMAND_EXIT_CODE=$?; ${stateWriter}; builtin exit $COMMAND_EXIT_CODE`;
          const args = ["-O", "extglob", "-c", c, "--", ...(pipeCommand ? [] : [command])];
          const bashPath = getBashPath(this.userTerminalHint);
          if (!bashPath) {
            throw new Error("Can't find Bash");
          }
          const sandboxWorkspaceRoot = options2?.sandboxWorkspaceRoot ?? cwd;
          const resolvedPolicy = (await resolveSandboxPolicyForWorkspace(sandboxWorkspaceRoot, options2?.sandboxPolicy)).policy;
          const sandboxPolicy = resolvedPolicy.type !== "insecure_none" ? {
            ...resolvedPolicy,
            sandboxWorkspaceRoot
          } : resolvedPolicy;
          let newState = "";
          const readStateFromTransport = async () => {
            if (useFileTransport) {
              if (!stateOutputPath) {
                newState = this.state;
                return;
              }
              try {
                newState = await (0, import_promises10.readFile)(stateOutputPath, "utf8");
              } catch (error3) {
                console.warn("[shell-exec] Failed to read bash state file", error3);
                newState = this.state;
              }
            }
          };
          const cleanupStateFiles = async () => {
            if (tempDir) {
              try {
                await (0, import_promises10.rm)(tempDir, {
                  recursive: true,
                  force: true
                });
              } catch {}
            }
          };
          if (isSpawnCwdHopActive(cwd)) {
            reportEvent(span.ctx, SPAWN_CWD_HOP_USED_EVENT);
          }
          let child;
          try {
            child = spawnWithSignal(bashPath, args, {
              env,
              stdio: [pipeStdin ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", pipeCommand ? "pipe" : "ignore"],
              cwd,
              detached: true
            }, sandboxPolicy, options2?.signal);
          } catch (error3) {
            await cleanupStateFiles();
            throw error3;
          }
          child.on("spawn", async () => {
            try {
              await iterable.write({
                type: "stdin_ready",
                stdin: child.stdin ?? void 0,
                pid: child.pid
              });
            } catch (_error) {}
          });
          const outputPump = attachShellOutputStreams({
            stdout: child.stdout,
            stderr: child.stderr,
            writable: iterable,
            bufferOutputEvents: options2?.bufferOutputEvents,
            outputLimiterOptions: options2?.outputLimiterOptions
          });
          child.on("error", async error3 => {
            if (isSpawnCwdHopCdFailedError(error3, cwd)) {
              this.resetSessionCwdAfterHopCdFailure({
                cwd,
                sandboxWorkspaceRoot: options2?.sandboxWorkspaceRoot
              });
              reportEvent(span.ctx, SPAWN_CWD_HOP_CD_FAILED_EVENT);
              const hopLog = spawnCwdHopLogFields(cwd);
              console.warn(`[shell-exec] working directory is not accessible (${hopLog.cwdKind}:${hopLog.cwdHash})`);
            }
            await cleanupStateFiles();
            iterable.throw(error3);
          });
          let exitCode = null;
          let exitSignal = null;
          let closeTimeoutId = null;
          let hasEmittedExit = false;
          const emitExitAndClose = async waitForOutputPumps => {
            if (hasEmittedExit) return;
            hasEmittedExit = true;
            if (closeTimeoutId) {
              clearTimeout(closeTimeoutId);
              closeTimeoutId = null;
            }
            reportEvent(span.ctx, "exit");
            if (waitForOutputPumps) {
              try {
                await outputPump.waitForOutput();
              } catch (error3) {
                await cleanupStateFiles();
                iterable.throw(error3 instanceof Error ? error3 : new Error(String(error3)));
                return;
              }
            }
            const hopCdFailed = isSpawnCwdHopCdFailure({
              exitCode,
              stdoutBytes: outputPump.stdoutBytes,
              stdoutPrefix: outputPump.stdoutPrefix,
              cwd
            }) && newState === "";
            if (hopCdFailed) {
              outputPump.dropHeldStdout();
            }
            await outputPump.flush();
            if (pipeCommand && isPipedCommandUnreadable(exitCode, newState)) {
              this.commandPipeUnreadable = true;
            }
            if (hopCdFailed) {
              this.resetSessionCwdAfterHopCdFailure({
                cwd,
                sandboxWorkspaceRoot: options2?.sandboxWorkspaceRoot
              });
              await cleanupStateFiles();
              reportEvent(span.ctx, SPAWN_CWD_HOP_CD_FAILED_EVENT);
              const hopLog = spawnCwdHopLogFields(cwd);
              console.warn(`[shell-exec] working directory is not accessible (${hopLog.cwdKind}:${hopLog.cwdHash})`);
              iterable.throw(spawnCwdHopCdFailedError(cwd));
              return;
            }
            if (!options2?.signal?.aborted) {
              await readStateFromTransport();
              const startMarkerLine = `${BASH_STATE_START_MARKER}
`;
              const endMarkerLine = `${BASH_STATE_END_MARKER}
`;
              if (newState.startsWith(startMarkerLine) && newState.endsWith(endMarkerLine)) {
                let stateWithoutMarkers = newState.slice(startMarkerLine.length);
                stateWithoutMarkers = stateWithoutMarkers.slice(0, -(BASH_STATE_END_MARKER.length + 1));
                const {
                  cwd: nextCwd,
                  rest
                } = splitPwdAndState(stateWithoutMarkers);
                this.state = rest;
                if (process.platform !== "win32" && nextCwd?.startsWith("/")) {
                  this.cwd = nextCwd;
                }
              }
            }
            if (sandboxPolicy.captureDenies) {
              try {
                const denyEvents = await captureSandboxDenies2(child);
                if (denyEvents && denyEvents.length > 0) {
                  await iterable.write({
                    type: "sandbox_denies",
                    events: denyEvents
                  });
                }
              } catch {}
            }
            try {
              await iterable.write({
                type: "exit",
                code: exitCode,
                signal: exitSignal ?? void 0,
                data: "",
                aborted: options2?.signal?.aborted ?? false
              });
              iterable.close();
            } catch {
              iterable.close();
            }
            await cleanupStateFiles();
          };
          child.on("exit", (code, signal) => {
            exitCode = code;
            exitSignal = signal;
            const timeout2 = options2?.closeTimeout ?? 5e3;
            if (timeout2 > 0) {
              closeTimeoutId = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${timeout2}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`);
                emitExitAndClose(false);
              }, timeout2);
            }
          });
          child.on("close", async () => {
            await emitExitAndClose(true);
          });
          const inFd = child.stdio[3];
          const outFd = child.stdio[4];
          if (pipeCommand) {
            writePipedCommand(child, command);
          }
          if (!useFileTransport) {
            writeShellStatePipe(inFd, this.state);
            attachShellStateOutput(outFd, text4 => {
              newState += text4;
            });
          }
          yield* iterable;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources18(env_1);
        }
      }
    };
  }
});
var __addDisposableResource19, __disposeResources19, LazyTerminalExecutor;
var init_lazy = __esm({
  "../shell-exec/dist/shell-state/lazy.js"() {
    "use strict";

    init_dist();
    __addDisposableResource19 = function (env, value, async) {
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
    __disposeResources19 = (function (SuppressedError2) {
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
    LazyTerminalExecutor = class _LazyTerminalExecutor {
      initializer;
      promise;
      constructor(initializer3) {
        this.initializer = initializer3;
      }
      getExecutor() {
        if (this.promise === void 0) {
          this.promise = this.initializer();
        }
        return this.promise;
      }
      async getCwd() {
        const executor = await this.getExecutor();
        return executor.getCwd();
      }
      clone(workingDirectory) {
        return new _LazyTerminalExecutor(async () => {
          const executor = await this.getExecutor();
          return executor.clone(workingDirectory);
        });
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource19(env_1, createSpan(ctx.withName("LazyTerminalExecutor.execute")), false);
          const executor = await this.getExecutor();
          for await (const event of executor.execute(ctx, command, options2)) {
            yield event;
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources19(env_1);
        }
      }
    };
  }
});
function getPowerShellExecutable() {
  if (process.platform !== "win32") {
    const shell = process.env.SHELL;
    if (shell?.includes("pwsh") || shell?.includes("powershell")) {
      return shell;
    }
  }
  let pwsh = findActualExecutable("pwsh", []).cmd;
  if (pwsh !== "pwsh") {
    return pwsh;
  }
  pwsh = findActualExecutable("powershell", []).cmd;
  if (pwsh !== "powershell") {
    return pwsh;
  }
  if (process.platform === "win32") {
    pwsh = path18.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
    if ((0, import_node_fs18.existsSync)(pwsh)) {
      return pwsh;
    }
  }
  throw new Error("Neither 'pwsh' (PowerShell Core) nor 'powershell' (Windows PowerShell) found in PATH");
}
async function writeFileWithBom(filePath, content) {
  await fs10.writeFile(filePath, UTF8_BOM + content, {
    encoding: "utf8"
  });
}
async function initPowerShellState() {
  return new PowerShellState(process.cwd(), "");
}
var import_node_crypto11, import_node_fs18, fs10, import_promises11, os6, path18, __addDisposableResource20, __disposeResources20, PowerShellState, UTF8_BOM;
var init_powershell = __esm({
  "../shell-exec/dist/shell-state/powershell.js"() {
    "use strict";

    import_node_crypto11 = require("node:crypto");
    import_node_fs18 = require("node:fs");
    fs10 = __toESM(require("node:fs/promises"), 1);
    import_promises11 = require("node:fs/promises");
    os6 = __toESM(require("node:os"), 1);
    path18 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist3();
    init_core3();
    init_state_dump();
    init_shell_types();
    init_sandbox3();
    init_runtime_env();
    __addDisposableResource20 = function (env, value, async) {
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
    __disposeResources20 = (function (SuppressedError2) {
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
    PowerShellState = class _PowerShellState {
      cwd;
      state;
      constructor(cwd, state) {
        this.cwd = cwd;
        this.state = state;
      }
      async getCwd() {
        return this.cwd;
      }
      clone(workingDirectory) {
        return new _PowerShellState(workingDirectory ?? this.cwd, this.state);
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource20(env_1, createSpan(ctx.withName("PowerShellState.execute")), false);
          const pipeStdin = options2?.pipeStdin ?? false;
          const cwd = options2?.workingDirectory ?? this.cwd;
          const iterable = createWritableIterable();
          const env = {
            ...process.env,
            ...SHELL_ENV_OVERRIDES,
            ...options2?.env
          };
          const transformedCommand = shouldEnableSudoAskpass(env) ? transformSudoCommand(command) : command;
          const tempDir = os6.tmpdir();
          const stateOutFile = path18.join(tempDir, `ps-state-out-${(0, import_node_crypto11.randomUUID)()}.txt`);
          const isWindows5 = process.platform === "win32";
          const commandScript = dump_powershell_state_default(this.state, cwd, transformedCommand, stateOutFile, {
            utf8Console: isWindows5 && options2?.powershellUtf8Console === true
          });
          const scriptFile = path18.join(tempDir, `ps-script-${(0, import_node_crypto11.randomUUID)()}.ps1`);
          await writeFileWithBom(scriptFile, commandScript);
          const args = ["-ExecutionPolicy", "Bypass"];
          if (!pipeStdin) {
            args.push("-NonInteractive");
          }
          args.push("-File", scriptFile);
          const pwsh = getPowerShellExecutable();
          const sandboxWorkspaceRoot = options2?.sandboxWorkspaceRoot ?? cwd;
          const resolvedPolicy = (await resolveSandboxPolicyForWorkspace(sandboxWorkspaceRoot, options2?.sandboxPolicy)).policy;
          const sandboxPolicy = resolvedPolicy.type !== "insecure_none" ? {
            ...resolvedPolicy,
            sandboxWorkspaceRoot
          } : resolvedPolicy;
          const child = spawnWithSignal(pwsh, args, {
            env,
            stdio: [pipeStdin ? "pipe" : "ignore", "pipe", "pipe"],
            cwd,
            detached: !isWindows5
          }, sandboxPolicy, options2?.signal);
          child.on("spawn", async () => {
            try {
              await iterable.write({
                type: "stdin_ready",
                stdin: child.stdin ?? void 0,
                pid: child.pid
              });
            } catch (_error) {}
          });
          const outputPump = attachShellOutputStreams({
            stdout: child.stdout,
            stderr: child.stderr,
            writable: iterable,
            bufferOutputEvents: options2?.bufferOutputEvents,
            outputLimiterOptions: options2?.outputLimiterOptions
          });
          const cleanup = async () => {
            try {
              const newState = await fs10.readFile(stateOutFile, "utf8");
              const {
                cwd: newCwd,
                rest
              } = splitPwdAndState(newState);
              this.state = rest;
              this.cwd = newCwd.trim();
              await (0, import_promises11.rm)(stateOutFile).catch(() => {});
            } catch (_error) {}
            await (0, import_promises11.rm)(scriptFile, {
              recursive: true,
              force: true,
              maxRetries: 5
            }).catch(error3 => {
              console.warn(`[shell-exec] Could not remove PowerShell script ${scriptFile}`, error3);
            });
          };
          let exitCode = null;
          let exitSignal = null;
          let closeTimeoutId = null;
          let hasEmittedExit = false;
          const emitExitAndClose = async waitForOutputPumps => {
            if (hasEmittedExit) return;
            hasEmittedExit = true;
            if (closeTimeoutId) {
              clearTimeout(closeTimeoutId);
              closeTimeoutId = null;
            }
            reportEvent(span.ctx, "exit");
            if (waitForOutputPumps) {
              try {
                await outputPump.waitForOutput();
              } catch (error3) {
                await cleanup();
                iterable.throw(error3 instanceof Error ? error3 : new Error(String(error3)));
                return;
              }
            }
            await outputPump.flush();
            try {
              await iterable.write({
                type: "exit",
                code: exitCode,
                signal: exitSignal ?? void 0,
                data: "",
                aborted: options2?.signal?.aborted ?? false
              });
            } catch (_error) {}
            await cleanup();
            iterable.close();
          };
          child.on("exit", (code, signal) => {
            exitCode = code;
            exitSignal = signal;
            const timeout2 = options2?.closeTimeout ?? 5e3;
            if (timeout2 > 0) {
              closeTimeoutId = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${timeout2}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`);
                emitExitAndClose(false);
              }, timeout2);
            }
          });
          child.on("close", async () => {
            await emitExitAndClose(true);
          });
          child.on("error", error3 => {
            cleanup().catch(() => {});
            iterable.throw(error3);
          });
          yield* iterable;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources20(env_1);
        }
      }
    };
    UTF8_BOM = "\uFEFF";
  }
});
function createNaiveTerminalExecutor(options2) {
  const isWindows5 = process.platform === "win32";
  const shell = options2?.shell ?? (isWindows5 ? getPowerShellExecutable() : void 0);
  const cwd = process.cwd();
  return new NaiveTerminalExecutor(cwd, {
    ...options2,
    shell
  });
}
var __addDisposableResource21, __disposeResources21, NaiveTerminalExecutor;