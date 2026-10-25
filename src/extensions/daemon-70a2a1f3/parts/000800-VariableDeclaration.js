var init_naive = __esm({
  "../shell-exec/dist/shell-state/naive.js"() {
    "use strict";

    init_dist();
    init_dist3();
    init_core3();
    init_shell_types();
    init_powershell();
    init_sandbox3();
    init_runtime_env();
    __addDisposableResource21 = function (env, value, async) {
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
    __disposeResources21 = (function (SuppressedError2) {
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
    NaiveTerminalExecutor = class _NaiveTerminalExecutor {
      cwd;
      options;
      deps;
      constructor(cwd, options2, deps) {
        this.cwd = cwd;
        this.options = options2;
        this.deps = deps;
      }
      async getCwd() {
        return this.cwd;
      }
      clone(workingDirectory) {
        return new _NaiveTerminalExecutor(workingDirectory ?? this.cwd, this.options, this.deps);
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource21(env_1, createSpan(ctx.withName("NaiveTerminalExecutor.execute")), false);
          const iterable = createWritableIterable();
          const pipeStdin = options2?.pipeStdin ?? false;
          const env = {
            ...process.env,
            ...SHELL_ENV_OVERRIDES,
            ...options2?.env
          };
          const transformedCommand = shouldEnableSudoAskpass(env) ? transformSudoCommand(command) : command;
          const cwd = options2?.workingDirectory ?? this.cwd;
          const sandboxWorkspaceRoot = options2?.sandboxWorkspaceRoot ?? cwd;
          const resolveSandboxPolicyForWorkspace2 = this.deps?.resolveSandboxPolicyForWorkspace ?? resolveSandboxPolicyForWorkspace;
          const resolvedPolicy = (await resolveSandboxPolicyForWorkspace2(sandboxWorkspaceRoot, options2?.sandboxPolicy)).policy;
          const sandboxPolicy = resolvedPolicy.type !== "insecure_none" ? {
            ...resolvedPolicy,
            sandboxWorkspaceRoot
          } : resolvedPolicy;
          const isWindows5 = process.platform === "win32";
          const spawnWithSignal2 = this.deps?.spawnWithSignal ?? spawnWithSignal;
          const child = spawnWithSignal2(this.options?.shell || process.env.SHELL || "/bin/sh", [...(this.options?.shellArgs ?? []), "-c", transformedCommand], {
            env,
            cwd,
            stdio: [pipeStdin ? "pipe" : "ignore", "pipe", "pipe"],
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
          const attachShellOutputStreams2 = this.deps?.attachShellOutputStreams ?? attachShellOutputStreams;
          const outputPump = attachShellOutputStreams2({
            stdout: child.stdout,
            stderr: child.stderr,
            writable: iterable,
            bufferOutputEvents: options2?.bufferOutputEvents,
            outputLimiterOptions: options2?.outputLimiterOptions
          });
          child.on("error", error3 => {
            iterable.throw(error3);
          });
          child.on("exit", async (code, signal) => {
            reportEvent(span.ctx, "exit");
            await outputPump.flush();
            if (sandboxPolicy.captureDenies ?? false) {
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
                code,
                signal: signal ?? void 0,
                data: "",
                aborted: options2?.signal?.aborted ?? false
              });
              iterable.close();
            } catch (_error) {
              iterable.close();
            }
          });
          yield* iterable;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources21(env_1);
        }
      }
    };
  }
});
function getZshPath() {
  const shell = process.env.SHELL;
  if (shell?.includes("zsh")) {
    return shell;
  }
  return findActualExecutable("zsh", []).cmd;
}
async function initZshLightState(options2) {
  const env = {
    ...process.env,
    ...SHELL_ENV_OVERRIDES,
    ...options2?.env
  };
  const STATE_MARKER = "__CURSOR_STATE_MARKER__";
  const args = ["-o", "extendedglob", "-ilc", `${dump_zsh_state_light_default} builtin printf '${STATE_MARKER}\\n'; dump_zsh_state_light`];
  const child = spawnWithSignal(getZshPath(), args, {
    env,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true
  }, {
    type: "insecure_none"
  }, options2?.signal);
  let fullOutput = "";
  child.stdout?.on("data", data => {
    fullOutput += data.toString();
  });
  child.on("error", error3 => {
    console.warn(`[shell-exec] zsh-light state init spawn failed; falling back to empty state: ${error3 instanceof Error ? error3.message : String(error3)}`);
  });
  await new Promise(resolve31 => {
    child.on("close", () => {
      resolve31(void 0);
    });
  });
  const snapshot = parseShellStateOutput(fullOutput, STATE_MARKER);
  const markerLine = `${ZSH_STATE_LIGHT_MARKER}
`;
  const stateWithoutMarker = snapshot.startsWith(markerLine) ? snapshot.slice(markerLine.length) : `${process.cwd()}
`;
  const {
    cwd,
    rest
  } = splitPwdAndState(stateWithoutMarker);
  return new ZshLightState(cwd, rest);
}
var __addDisposableResource22, __disposeResources22, ZshLightState;
var init_zsh_light = __esm({
  "../shell-exec/dist/shell-state/zsh-light.js"() {
    "use strict";

    init_dist();
    init_dist3();
    init_core3();
    init_state_dump();
    init_shell_types();
    init_sandbox3();
    init_runtime_env();
    __addDisposableResource22 = function (env, value, async) {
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
    __disposeResources22 = (function (SuppressedError2) {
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
    ZshLightState = class _ZshLightState {
      cwd;
      state;
      commandPipeUnreadable;
      constructor(cwd, state, commandPipeUnreadable = false) {
        this.cwd = cwd;
        this.state = state;
        this.commandPipeUnreadable = commandPipeUnreadable;
      }
      async getCwd() {
        return this.cwd;
      }
      clone(workingDirectory) {
        return new _ZshLightState(workingDirectory ?? this.cwd, this.state, this.commandPipeUnreadable);
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource22(env_1, createSpan(ctx.withName("ZshLightState.execute")), false);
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
          const pipeCommand = canPipeCommand() && !this.commandPipeUnreadable;
          const c = (pipeCommand ? READ_PIPED_COMMAND : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${dump_zsh_state_light_default} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + SANDBOX_TEMP_RESTORE_EVAL + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${sudoAliasInjection}${core2}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`;
          const args = ["-c", c, "--", ...(pipeCommand ? [] : [command])];
          const sandboxWorkspaceRoot = options2?.sandboxWorkspaceRoot ?? cwd;
          const resolvedPolicy = (await resolveSandboxPolicyForWorkspace(sandboxWorkspaceRoot, options2?.sandboxPolicy)).policy;
          const sandboxPolicy = resolvedPolicy.type !== "insecure_none" ? {
            ...resolvedPolicy,
            sandboxWorkspaceRoot
          } : resolvedPolicy;
          const child = spawnWithSignal(getZshPath(), args, {
            env,
            stdio: [pipeStdin ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", pipeCommand ? "pipe" : "ignore"],
            cwd,
            detached: true
          }, sandboxPolicy, options2?.signal);
          let newState = "";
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
          child.on("error", error3 => {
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
                iterable.throw(error3 instanceof Error ? error3 : new Error(String(error3)));
                return;
              }
            }
            await outputPump.flush();
            if (pipeCommand && isPipedCommandUnreadable(exitCode, newState)) {
              this.commandPipeUnreadable = true;
            }
            if (!options2?.signal?.aborted) {
              const markerLine = `${ZSH_STATE_LIGHT_MARKER}
`;
              if (newState.startsWith(markerLine)) {
                const stateWithoutMarker = newState.slice(markerLine.length);
                const {
                  cwd: nextCwd,
                  rest
                } = splitPwdAndState(stateWithoutMarker);
                if (nextCwd?.startsWith("/")) {
                  this.state = rest;
                  this.cwd = nextCwd;
                }
              }
            }
            if (sandboxPolicy.captureDenies ?? false) {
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
            } catch (_error) {
              iterable.close();
            }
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
          writeShellStatePipe(inFd, this.state);
          attachShellStateOutput(outFd, text4 => {
            newState += text4;
          });
          yield* iterable;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources22(env_1);
        }
      }
    };
  }
});
function getZshPath2() {
  const shell = process.env.SHELL;
  if (shell?.includes("zsh")) {
    return shell;
  }
  return findActualExecutable("zsh", []).cmd;
}
async function initZshState(options2) {
  const env = {
    ...process.env,
    ...SHELL_ENV_OVERRIDES,
    ...options2?.env
  };
  const STATE_MARKER = "__CURSOR_STATE_MARKER__";
  const args = ["-o", "extendedglob", "-ilc", `${dump_zsh_state_default} builtin printf '${STATE_MARKER}\\n'; dump_zsh_state`];
  const child = spawnWithSignal(getZshPath2(), args, {
    env,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true
  }, {
    type: "insecure_none"
  }, options2?.signal);
  let fullOutput = "";
  child.stdout?.on("data", data => {
    fullOutput += data.toString();
  });
  child.on("error", error3 => {
    console.warn(`[shell-exec] zsh state init spawn failed; falling back to empty state: ${error3 instanceof Error ? error3.message : String(error3)}`);
  });
  await new Promise(resolve31 => {
    child.on("close", () => {
      resolve31(void 0);
    });
  });
  const snapshot = parseShellStateOutput(fullOutput, STATE_MARKER);
  const stateWithoutMarkers = extractStateDump(snapshot, ZSH_STATE_START_MARKER, ZSH_STATE_END_MARKER) ?? `${process.cwd()}
`;
  const {
    cwd,
    rest
  } = splitPwdAndState(stateWithoutMarkers);
  return new ZshState(cwd, rest);
}
var __addDisposableResource23, __disposeResources23, ZshState;
var init_zsh = __esm({
  "../shell-exec/dist/shell-state/zsh.js"() {
    "use strict";

    init_dist();
    init_dist3();
    init_core3();
    init_state_dump();
    init_shell_types();
    init_sandbox3();
    init_runtime_env();
    __addDisposableResource23 = function (env, value, async) {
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
    __disposeResources23 = (function (SuppressedError2) {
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
    ZshState = class _ZshState {
      cwd;
      state;
      commandPipeUnreadable;
      constructor(cwd, state, commandPipeUnreadable = false) {
        this.cwd = cwd;
        this.state = state;
        this.commandPipeUnreadable = commandPipeUnreadable;
      }
      async getCwd() {
        return this.cwd;
      }
      clone(workingDirectory) {
        return new _ZshState(workingDirectory ?? this.cwd, this.state, this.commandPipeUnreadable);
      }
      async *execute(ctx, command, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource23(env_1, createSpan(ctx.withName("ZshState.execute")), false);
          const pipeStdin = options2?.pipeStdin ?? false;
          const keepBackgroundJobs = options2?.keepBackgroundJobs ?? false;
          const iterable = createWritableIterable();
          const cwd = options2?.workingDirectory ?? this.cwd;
          const env = {
            ...process.env,
            ...SHELL_ENV_OVERRIDES,
            ...options2?.env
          };
          let core2 = `builtin eval "$1"`;
          if (keepBackgroundJobs) {
            core2 += " 3<&- 4>&-";
          }
          if (!pipeStdin) {
            core2 += " < /dev/null";
          }
          const sudoAliasInjection = getSudoAliasInjection(env);
          const pipeCommand = canPipeCommand() && !this.commandPipeUnreadable;
          const c = (pipeCommand ? READ_PIPED_COMMAND : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${dump_zsh_state_default} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + SANDBOX_TEMP_RESTORE_EVAL + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${sudoAliasInjection}${core2}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`;
          const args = ["-c", c, "--", ...(pipeCommand ? [] : [command])];
          const sandboxWorkspaceRoot = options2?.sandboxWorkspaceRoot ?? cwd;
          const resolvedPolicy = (await resolveSandboxPolicyForWorkspace(sandboxWorkspaceRoot, options2?.sandboxPolicy)).policy;
          const sandboxPolicy = resolvedPolicy.type !== "insecure_none" ? {
            ...resolvedPolicy,
            sandboxWorkspaceRoot
          } : resolvedPolicy;
          const child = spawnWithSignal(getZshPath2(), args, {
            env,
            stdio: [pipeStdin ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", pipeCommand ? "pipe" : "ignore"],
            cwd,
            detached: true
          }, sandboxPolicy, options2?.signal);
          let newState = "";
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
          child.on("error", error3 => {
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
                iterable.throw(error3 instanceof Error ? error3 : new Error(String(error3)));
                return;
              }
            }
            await outputPump.flush();
            if (pipeCommand && isPipedCommandUnreadable(exitCode, newState)) {
              this.commandPipeUnreadable = true;
            }
            if (!options2?.signal?.aborted) {
              const startMarkerLine = `${ZSH_STATE_START_MARKER}
`;
              const endMarkerLine = `${ZSH_STATE_END_MARKER}
`;
              if (newState.startsWith(startMarkerLine) && newState.endsWith(endMarkerLine)) {
                let stateWithoutMarkers = newState.slice(startMarkerLine.length);
                stateWithoutMarkers = stateWithoutMarkers.slice(0, -(ZSH_STATE_END_MARKER.length + 1));
                const {
                  cwd: nextCwd,
                  rest
                } = splitPwdAndState(stateWithoutMarkers);
                if (nextCwd?.startsWith("/")) {
                  this.state = rest;
                  this.cwd = nextCwd;
                }
              }
            }
            if (sandboxPolicy.captureDenies ?? false) {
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
            } catch (_error) {
              iterable.close();
            }
          };
          child.on("exit", (code, signal) => {
            exitCode = code;
            exitSignal = signal;
            const timeout2 = options2?.closeTimeout ?? 5e3;
            if (timeout2 > 0) {
              closeTimeoutId = setTimeout(() => {
                if (hasEmittedExit) {
                  return;
                }
                const warning = `[shell-exec] Close event did not fire within ${timeout2}ms after exit. This may indicate a background process is holding file descriptors open. `;
                if (keepBackgroundJobs) {
                  console.warn(`${warning}Leaving it running because keepBackgroundJobs is set.`);
                } else {
                  console.warn(`${warning}Killing detached process group.`);
                  killDetachedProcessGroup(child.pid, "SIGKILL");
                }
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
          writeShellStatePipe(inFd, this.state);
          attachShellStateOutput(outFd, text4 => {
            newState += text4;
          });
          yield* iterable;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources23(env_1);
        }
      }
    };
  }
});
var init_shell_state = __esm({
  "../shell-exec/dist/shell-state/index.js"() {
    "use strict";

    init_bash();
    init_core3();
    init_lazy();
    init_naive();
    init_powershell();
    init_zsh_light();
    init_zsh();
  }
});
function getShellExecutablePath(shell) {
  switch (shell) {
    case KnownShellExecutor.Zsh:
    case KnownShellExecutor.ZshLight:
      return findActualExecutable("zsh", []).cmd;
    case KnownShellExecutor.Bash:
      return findActualExecutable("bash", []).cmd;
    case KnownShellExecutor.PowerShell:
      return getPowerShellExecutable();
    default:
      return process.env.SHELL || "/bin/sh";
  }
}
function commandExists(command) {
  try {
    return findActualExecutable(command, []).cmd !== command;
  } catch (_e2) {
    return false;
  }
}
function getGitBashPathFromExePath(exepath) {
  const normalizedExePath = exepath.replace(/[\\/]+$/, "");
  const basename19 = import_node_path23.default.win32.basename(normalizedExePath).toLowerCase();
  if (basename19 === "bash.exe") {
    return normalizedExePath;
  }
  if (basename19 === "bin") {
    return import_node_path23.default.win32.join(normalizedExePath, "bash.exe");
  }
  return import_node_path23.default.win32.join(normalizedExePath, "bin", "bash.exe");
}
function detectGitBashFromEnvironment() {
  if (process.platform !== "win32") {
    return void 0;
  }
  const msystem = process.env.MSYSTEM;
  if (!msystem) {
    return void 0;
  }
  const exepath = process.env.EXEPATH;
  if (exepath) {
    return getGitBashPathFromExePath(exepath);
  }
  const commonPaths = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
  for (const candidatePath of commonPaths) {
    try {
      const result = findActualExecutable(candidatePath, []);
      if (result.cmd === candidatePath) {
        return candidatePath;
      }
    } catch {}
  }
  return "C:\\Program Files\\Git\\bin\\bash.exe";
}
function getSuggestedShell(userTerminalHint) {
  if (userTerminalHint === KnownShellExecutor.ZshLight) {
    return KnownShellExecutor.ZshLight;
  }
  const shell = userTerminalHint || process.env.SHELL || "";
  const isWindows5 = process.platform === "win32";
  const gitBashFromEnv = isWindows5 && !userTerminalHint ? detectGitBashFromEnvironment() : void 0;
  const isGitBash = gitBashFromEnv !== void 0 || /git.*bash\.exe$/i.test(shell) || /program.*git.*bin.*bash\.exe$/i.test(shell);
  const bashIsOkay = !isWindows5 || isGitBash;
  if (shell.includes("zsh")) {
    return KnownShellExecutor.Zsh;
  } else if (shell.includes("bash") && bashIsOkay) {
    return KnownShellExecutor.Bash;
  } else if (shell.includes("pwsh") || shell.includes("powershell")) {
    return KnownShellExecutor.PowerShell;
  } else if (gitBashFromEnv) {
    return KnownShellExecutor.Bash;
  } else {
    if (isWindows5) {
      if (commandExists("pwsh") || commandExists("powershell")) {
        return KnownShellExecutor.PowerShell;
      }
    }
    if (commandExists("zsh")) {
      return KnownShellExecutor.Zsh;
    } else if (commandExists("bash") && bashIsOkay) {
      return KnownShellExecutor.Bash;
    } else if (commandExists("pwsh") || commandExists("powershell")) {
      return KnownShellExecutor.PowerShell;
    } else {
      return KnownShellExecutor.Naive;
    }
  }
}
function createDefaultTerminalExecutor(options2, shells) {
  let effectiveOptions = options2;
  if (!options2?.userTerminalHint) {
    const gitBashPath = detectGitBashFromEnvironment();
    if (gitBashPath) {
      effectiveOptions = {
        ...options2,
        userTerminalHint: gitBashPath
      };
    }
  }
  const suggestedShell = getSuggestedShell(effectiveOptions?.userTerminalHint ?? "");
  const initBash = shells?.initBashState ?? initBashState;
  const initPowerShell = shells?.initPowerShellState ?? initPowerShellState;
  const initZsh = shells?.initZshState ?? initZshState;
  const initZshLight = shells?.initZshLightState ?? initZshLightState;
  switch (suggestedShell) {
    case KnownShellExecutor.Zsh:
      return new LazyTerminalExecutor(() => initZsh(effectiveOptions));
    case KnownShellExecutor.Bash:
      return new LazyTerminalExecutor(() => initBash(effectiveOptions));
    case KnownShellExecutor.PowerShell:
      return new LazyTerminalExecutor(() => initPowerShell());
    case KnownShellExecutor.ZshLight:
      return new LazyTerminalExecutor(() => initZshLight(effectiveOptions));
    default:
      {
        const resolvePowerShell = shells?.getPowerShellExecutable ?? getPowerShellExecutable;
        return createNaiveTerminalExecutor({
          env: effectiveOptions?.env,
          shell: process.platform === "win32" ? resolvePowerShell() : void 0
        });
      }
  }
}
var import_node_path23, INSECURE_NONE_SANDBOX_POLICY;
var init_terminal = __esm({
  "../shell-exec/dist/terminal/index.js"() {
    "use strict";

    import_node_path23 = __toESM(require("node:path"), 1);
    init_dist3();
    init_shell_state();
    init_shell_types();
    INSECURE_NONE_SANDBOX_POLICY = {
      perUser: {
        type: "insecure_none"
      }
    };
  }
});
var api_exports = {};
__export(api_exports, {
  BashState: () => BashState,
  INSECURE_NONE_SANDBOX_POLICY: () => INSECURE_NONE_SANDBOX_POLICY,
  KnownShellExecutor: () => KnownShellExecutor,
  NaiveTerminalExecutor: () => NaiveTerminalExecutor,
  OutputSuppressionController: () => OutputSuppressionController,
  PowerShellState: () => PowerShellState,
  SHELL_OUTPUT_SUPPRESSED_NOTICE: () => SHELL_OUTPUT_SUPPRESSED_NOTICE,
  SandboxUnsupportedError: () => SandboxUnsupportedError,
  ZshState: () => ZshState,
  configureRipgrepPath: () => configureRipgrepPath,
  configureSandboxPrereqs: () => configureSandboxPrereqs2,
  createDefaultTerminalExecutor: () => createDefaultTerminalExecutor,
  createIgnoreMapping: () => createIgnoreMapping,
  createNaiveTerminalExecutor: () => createNaiveTerminalExecutor,
  getHardcodedAllowedReadPaths: () => getHardcodedAllowedReadPaths,
  getLastSandboxFailureReason: () => getLastSandboxFailureReason,
  getPowerShellExecutable: () => getPowerShellExecutable,
  getRipgrepBinaryPath: () => getRipgrepBinaryPath,
  getSandboxPolicyType: () => getSandboxPolicyType,
  getSandboxProjectDir: () => getSandboxProjectDir,
  getShellExecutablePath: () => getShellExecutablePath,
  getSuggestedShell: () => getSuggestedShell,
  isAllowAllNetworkByPolicy: () => isAllowAllNetworkByPolicy,
  isHardcodedWriteProtected: () => isHardcodedWriteProtected,
  isNetworkEnabledByPolicy: () => isNetworkEnabledByPolicy,
  isRipgrepConfigured: () => isRipgrepConfigured,
  isSandboxSupported: () => isSandboxSupported,
  loadSandboxPolicyFromFileOrUndefined: () => loadSandboxPolicyFromFileOrUndefined,
  mergeAdditionalReadPaths: () => mergeAdditionalReadPaths,
  mergeNetworkPolicies: () => mergeNetworkPolicies,
  mergePathsIntersection: () => mergePathsIntersection,
  mergePathsUnion: () => mergePathsUnion,
  mergeReadBoundary: () => mergeReadBoundary,
  networkAllowAllPolicy: () => networkAllowAllPolicy,
  networkDisabledPolicy: () => networkDisabledPolicy,
  parseSandboxPolicyJson: () => parseSandboxPolicyJson,
  primeSandboxSupport: () => primeSandboxSupport,
  resolvePolicyPaths: () => resolvePolicyPaths,
  resolveRipgrepFromPath: () => resolveRipgrepFromPath,
  resolveSandboxPolicyForWorkspace: () => resolveSandboxPolicyForWorkspace,
  spawnInSandbox: () => spawnInSandbox,
  spawnWithSignal: () => spawnWithSignal,
  withConfiguredRipgrepEnv: () => withConfiguredRipgrepEnv
});