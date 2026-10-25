var init_ls3 = __esm({
  "../local-exec/dist/ls.js"() {
    "use strict";

    import_promises34 = require("node:fs/promises");
    import_node_path57 = require("node:path");
    init_dist();
    init_ls_exec_pb();
    init_dist3();
    init_common7();
    init_int32();
    init_ripgrep_stream();
    init_sandbox_conversion();
    init_ignore_service();
    __addDisposableResource39 = function (env, value, async) {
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
    __disposeResources39 = (function (SuppressedError2) {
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
    DEFAULT_CHARACTER_BUDGET = 2500;
    DEFAULT_TIMEOUT_MS2 = 5e3;
    LocalLsExecutor = class {
      constructor(permissionsService, ignoreService, workspacePath) {
        this.permissionsService = permissionsService;
        this.ignoreService = ignoreService;
        this.workspacePath = workspacePath;
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource39(env_1, createSpan(parentCtx.withName("LocalLsExecutor.execute")), false);
          const ctx = span.ctx;
          const resolvedPath = resolvePath(args.path, this.workspacePath);
          try {
            let pathStats;
            try {
              pathStats = await (0, import_promises34.stat)(resolvedPath);
            } catch (error3) {
              if (error3.code === "ENOENT") {
                if (isCursorTerminalsDirectory(resolvedPath)) {
                  return new LsResult({
                    result: {
                      case: "error",
                      value: new LsError({
                        path: resolvedPath,
                        error: `No active terminals.`
                      })
                    }
                  });
                }
                return new LsResult({
                  result: {
                    case: "error",
                    value: new LsError({
                      path: resolvedPath,
                      error: `Path does not exist: ${resolvedPath}`
                    })
                  }
                });
              }
              return new LsResult({
                result: {
                  case: "error",
                  value: new LsError({
                    path: resolvedPath,
                    error: error3.message
                  })
                }
              });
            }
            if (!pathStats.isDirectory()) {
              return new LsResult({
                result: {
                  case: "error",
                  value: new LsError({
                    path: resolvedPath,
                    error: `Path is not a directory: ${resolvedPath}`
                  })
                }
              });
            }
            const sandboxPolicy = convertProtoToInternalPolicy(args.sandboxPolicy);
            const timeoutMs = args.timeoutMs ?? DEFAULT_TIMEOUT_MS2;
            const ctx2 = parentCtx.withTimeout(timeoutMs);
            const {
              tree,
              didTimeout
            } = await this.getDirectoryTree(ctx2, resolvedPath, args.ignore, sandboxPolicy);
            if (didTimeout) {
              return new LsResult({
                result: {
                  case: "timeout",
                  value: new LsTimeout({
                    directoryTreeRoot: tree
                  })
                }
              });
            }
            return new LsResult({
              result: {
                case: "success",
                value: new LsSuccess({
                  directoryTreeRoot: tree
                })
              }
            });
          } catch (error3) {
            return new LsResult({
              result: {
                case: "error",
                value: new LsError({
                  path: resolvedPath,
                  error: error3 instanceof Error ? error3.message : "Unknown error occurred"
                })
              }
            });
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources39(env_1);
        }
      }
      async getDirectoryTree(parentCtx, directoryPath, ignoreGlobs, sandboxPolicy) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource39(env_2, createSpan(parentCtx.withName("LocalLsExecutor.getDirectoryTree")), false);
          return await this.buildTreeFromRipgrepStream(parentCtx, directoryPath, ignoreGlobs, sandboxPolicy, DEFAULT_CHARACTER_BUDGET);
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources39(env_2);
        }
      }
      async buildTreeFromRipgrepStream(ctx, directoryPath, ignoreGlobs, sandboxPolicy, characterBudget) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource39(env_3, createSpan(ctx.withName("LocalLsExecutor.buildTreeFromRipgrepStream")), false);
          const normalizedRoot = (0, import_node_path57.resolve)(directoryPath);
          const rootNode = new LsDirectoryTreeNode({
            absPath: normalizedRoot,
            childrenDirs: [],
            childrenFiles: [],
            childrenWereProcessed: true,
            fullSubtreeExtensionCounts: {}
          });
          const dirNodes = new Map();
          dirNodes.set(normalizedRoot, rootNode);
          const state = {
            charactersUsed: normalizedRoot.length,
            budgetExceeded: false
          };
          const [cursorIgnoreFiles, repoBlockExcludeGlobs] = await Promise.all([this.ignoreService.listCursorIgnoreFilesByRoot(directoryPath), this.ignoreService.getRepoBlockExcludeGlobs(directoryPath)]);
          const allExcludeGlobs = [...ignoreGlobs, ...repoBlockExcludeGlobs];
          const {
            lines: lines2,
            didTimeout
          } = ripwalk(ctx, {
            root: directoryPath,
            excludeGlobs: allExcludeGlobs,
            caseSensitive: true,
            cursorIgnoreFiles,
            sandboxPolicy,
            source: "ls"
          });
          for await (const line of lines2) {
            if (!line) continue;
            const filePath = (0, import_node_path57.resolve)(directoryPath, line);
            const resolvedForIgnore = await resolvePathForIgnoreService(filePath);
            if (resolvedForIgnore === null || (await this.ignoreService.isCursorIgnored(resolvedForIgnore)) || (await this.ignoreService.isRepoBlocked(resolvedForIgnore))) {
              continue;
            }
            this.addPathToTree(filePath, normalizedRoot, dirNodes, state, characterBudget);
          }
          this.sortTreeChildren(rootNode);
          return {
            tree: rootNode,
            didTimeout: await didTimeout
          };
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources39(env_3);
        }
      }
      addPathToTree(filePath, normalizedRoot, dirNodes, state, characterBudget) {
        const fileName = (0, import_node_path57.basename)(filePath);
        const dirPath = (0, import_node_path57.dirname)(filePath);
        this.ensureDirectoryPath(dirPath, normalizedRoot, dirNodes, state.budgetExceeded);
        const parentNode = dirNodes.get(dirPath);
        if (!parentNode) return;
        const fileCharCost = fileName.length;
        if (!state.budgetExceeded && state.charactersUsed + fileCharCost <= characterBudget) {
          const fileNode = new LsDirectoryTreeNode_File({
            name: fileName
          });
          parentNode.childrenFiles.push(fileNode);
          state.charactersUsed += fileCharCost;
        } else {
          if (!state.budgetExceeded) {
            state.budgetExceeded = true;
            let currentDir2 = dirPath;
            while (currentDir2.startsWith(normalizedRoot)) {
              const node = dirNodes.get(currentDir2);
              if (node) {
                node.childrenWereProcessed = false;
              }
              const parentDir = (0, import_node_path57.dirname)(currentDir2);
              if (parentDir === currentDir2) break;
              currentDir2 = parentDir;
            }
          }
          const extension4 = (0, import_node_path57.extname)(filePath);
          let currentDir = dirPath;
          while (currentDir.startsWith(normalizedRoot)) {
            const node = dirNodes.get(currentDir);
            if (node) {
              node.fullSubtreeExtensionCounts[extension4] ??= 0;
              node.fullSubtreeExtensionCounts[extension4] = clampInt32(node.fullSubtreeExtensionCounts[extension4] + 1);
              node.numFiles ??= 0;
              node.numFiles = clampInt32(node.numFiles + 1);
            }
            const parentDir = (0, import_node_path57.dirname)(currentDir);
            if (parentDir === currentDir) break;
            currentDir = parentDir;
          }
        }
      }
      ensureDirectoryPath(dirPath, rootPath, dirNodes, budgetExceeded) {
        if (dirNodes.has(dirPath) || dirPath === rootPath) {
          return;
        }
        const parentPath = (0, import_node_path57.dirname)(dirPath);
        if (parentPath !== dirPath && parentPath.startsWith(rootPath)) {
          this.ensureDirectoryPath(parentPath, rootPath, dirNodes, budgetExceeded);
        }
        const dirNode = new LsDirectoryTreeNode({
          absPath: dirPath,
          childrenDirs: [],
          childrenFiles: [],
          childrenWereProcessed: !budgetExceeded,
          fullSubtreeExtensionCounts: {}
        });
        dirNodes.set(dirPath, dirNode);
        const parentNode = dirNodes.get(parentPath);
        if (parentNode) {
          parentNode.childrenDirs.push(dirNode);
        }
      }
      sortTreeChildren(node) {
        node.childrenDirs.sort((a, b2) => (0, import_node_path57.basename)(a.absPath).localeCompare((0, import_node_path57.basename)(b2.absPath)));
        node.childrenFiles.sort((a, b2) => a.name.localeCompare(b2.name));
        for (const childDir of node.childrenDirs) {
          this.sortTreeChildren(childDir);
        }
      }
    };
  }
});
var init_mcp_loader_with_custom_clients = __esm({
  "../local-exec/dist/mcp/mcp-loader-with-custom-clients.js"() {
    "use strict";

    init_dist29();
  }
});
var init_mcp8 = __esm({
  "../local-exec/dist/mcp/index.js"() {
    "use strict";

    init_mcp_loader_with_custom_clients();
  }
});
function windowsCmdShellArgs(command) {
  return ["/d", "/s", "/c", `"${command}"`];
}
function appendCappedOutput(current, chunk) {
  const remainingChars = MAX_BUFFER_SIZE - current.length;
  if (remainingChars <= 0) {
    return current;
  }
  return current + chunk.slice(0, remainingChars);
}
function getProcessReturncode(code, signal) {
  if (code !== null) {
    return code;
  }
  return signal === null ? -1 : -import_node_os17.constants.signals[signal];
}
var import_node_child_process13, import_node_os17, __addDisposableResource40, __disposeResources40, MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS, MINI_SWE_AGENT_OUTPUT_LIMIT, MINI_SWE_AGENT_OUTPUT_EDGE_CHARS, MINI_SWE_AGENT_ENV, MiniSweAgentOutputAccumulator, LocalMiniSweAgentBashExecutor;
var init_mini_swe_agent_bash2 = __esm({
  "../local-exec/dist/miniswe/mini-swe-agent-bash.js"() {
    "use strict";

    import_node_child_process13 = require("node:child_process");
    import_node_os17 = require("node:os");
    init_dist();
    init_shell_exec_pb();
    init_api();
    init_dist3();
    init_common7();
    init_constants6();
    init_forced_egress();
    init_int32();
    init_sandbox_conversion();
    init_edit_block_handler();
    __addDisposableResource40 = function (env, value, async) {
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
    __disposeResources40 = (function (SuppressedError2) {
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
    MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS = 3e4;
    MINI_SWE_AGENT_OUTPUT_LIMIT = 1e4;
    MINI_SWE_AGENT_OUTPUT_EDGE_CHARS = 5e3;
    MINI_SWE_AGENT_ENV = {
      PAGER: "cat",
      MANPAGER: "cat",
      LESS: "-R",
      PIP_PROGRESS_BAR: "off",
      TQDM_DISABLE: "1"
    };
    MiniSweAgentOutputAccumulator = class {
      constructor() {
        this.fullOutput = "";
        this.outputHead = "";
        this.outputTail = "";
        this.totalChars = 0;
      }
      append(chunk) {
        if (chunk.length === 0) {
          return;
        }
        const previousTotalChars = this.totalChars;
        this.totalChars += chunk.length;
        if (this.outputHead.length < MINI_SWE_AGENT_OUTPUT_EDGE_CHARS) {
          this.outputHead = (this.outputHead + chunk).slice(0, MINI_SWE_AGENT_OUTPUT_EDGE_CHARS);
        }
        this.outputTail = (this.outputTail + chunk).slice(-MINI_SWE_AGENT_OUTPUT_EDGE_CHARS);
        if (previousTotalChars < MINI_SWE_AGENT_OUTPUT_LIMIT) {
          const charsToKeep = Math.min(chunk.length, MINI_SWE_AGENT_OUTPUT_LIMIT - previousTotalChars);
          this.fullOutput += chunk.slice(0, charsToKeep);
        }
        if (this.totalChars > MINI_SWE_AGENT_OUTPUT_LIMIT) {
          this.fullOutput = "";
        }
      }
      getOutput() {
        return this.totalChars <= MINI_SWE_AGENT_OUTPUT_LIMIT ? this.fullOutput : void 0;
      }
      getTruncation() {
        if (this.totalChars <= MINI_SWE_AGENT_OUTPUT_LIMIT) {
          return void 0;
        }
        return {
          outputHead: this.outputHead,
          outputTail: this.outputTail,
          elidedChars: this.totalChars - MINI_SWE_AGENT_OUTPUT_LIMIT
        };
      }
    };
    LocalMiniSweAgentBashExecutor = class {
      constructor(permissionsService, ignoreService, defaultCwd) {
        this.permissionsService = permissionsService;
        this.ignoreService = ignoreService;
        this.defaultCwd = defaultCwd;
      }
      buildResult({
        args,
        workingDirectory,
        processResult,
        sandboxPolicy
      }) {
        const base = {
          command: args.command,
          workingDirectory,
          exitCode: processResult.returncode,
          signal: processResult.signal,
          stdout: processResult.stdout,
          stderr: processResult.exceptionInfo || processResult.stderr,
          interleavedOutput: processResult.output,
          outputHead: processResult.outputTruncation?.outputHead,
          outputTail: processResult.outputTruncation?.outputTail,
          elidedChars: processResult.outputTruncation?.elidedChars,
          executionTime: processResult.localExecutionTimeMs ?? 0,
          localExecutionTimeMs: processResult.localExecutionTimeMs
        };
        const aborted2 = processResult.exceptionInfo.length > 0;
        const result = processResult.returncode === 0 && !aborted2 ? {
          case: "success",
          value: new ShellSuccess(base)
        } : {
          case: "failure",
          value: new ShellFailure({
            ...base,
            aborted: aborted2,
            abortReason: processResult.abortReason
          })
        };
        return new ShellResult({
          result,
          sandboxPolicy: convertInternalToProtoPolicy(sandboxPolicy)
        });
      }
      async runProcess({
        ctx,
        args,
        workingDirectory,
        sandboxPolicy,
        timeoutMs
      }) {
        const startTime = performance.now();
        const sandboxWorkspaceRoot = this.defaultCwd;
        const resolvedSandboxPolicy = (await resolveSandboxPolicyForWorkspace(sandboxWorkspaceRoot, sandboxPolicy ? {
          perRepo: sandboxPolicy
        } : void 0)).policy;
        const executionPolicy = resolvedSandboxPolicy.type !== "insecure_none" ? {
          ...resolvedSandboxPolicy,
          sandboxWorkspaceRoot
        } : resolvedSandboxPolicy;
        return await new Promise(resolve31 => {
          const output = new MiniSweAgentOutputAccumulator();
          let stdout = "";
          let stderr = "";
          let settled = false;
          let timedOut = false;
          let exceptionInfo = "";
          let abortReason2;
          let timeout2;
          let removeAbortListener = () => {};
          const env = withConfiguredRipgrepEnv({
            ...process.env,
            ...MINI_SWE_AGENT_ENV,
            CURSOR_AGENT: "1"
          });
          const spawnOptions = {
            cwd: workingDirectory,
            env,
            stdio: ["pipe", "pipe", "pipe"],
            detached: process.platform !== "win32",
            windowsVerbatimArguments: process.platform === "win32"
          };
          const shellCommand = process.platform === "win32" ? {
            executable: process.env.ComSpec ?? "cmd.exe",
            args: windowsCmdShellArgs(args.command)
          } : {
            executable: "/bin/sh",
            args: ["-c", args.command]
          };
          const child = executionPolicy.type === "insecure_none" ? spawnWorkload(import_node_child_process13.spawn, shellCommand.executable, shellCommand.args, spawnOptions) : spawnInSandbox(shellCommand.executable, shellCommand.args, spawnOptions, executionPolicy);
          child.stdin?.end();
          const finish = result => {
            if (settled) {
              return;
            }
            settled = true;
            clearTimeout(timeout2);
            removeAbortListener();
            resolve31({
              ...result,
              output: output.getOutput(),
              outputTruncation: output.getTruncation(),
              localExecutionTimeMs: toOptionalDurationMsInt32(performance.now() - startTime)
            });
          };
          timeout2 = setTimeout(() => {
            timedOut = true;
            if (abortReason2 === void 0) {
              exceptionInfo = `An error occurred while executing the command: Command timed out after ${timeoutMs}ms`;
              abortReason2 = ShellAbortReason.TIMEOUT;
              removeAbortListener();
            }
            if (child.pid !== void 0 && process.platform !== "win32") {
              try {
                process.kill(-child.pid, "SIGKILL");
                return;
              } catch {}
            }
            child.kill("SIGKILL");
          }, timeoutMs);
          const abort = () => {
            if (abortReason2 !== void 0) {
              return;
            }
            exceptionInfo = "An error occurred while executing the command: Command aborted";
            abortReason2 = ShellAbortReason.USER_ABORT;
            if (child.pid !== void 0 && process.platform !== "win32") {
              try {
                process.kill(-child.pid, "SIGTERM");
                return;
              } catch {}
            }
            child.kill("SIGTERM");
          };
          if (ctx.signal.aborted) {
            abort();
          } else {
            ctx.signal.addEventListener("abort", abort, {
              once: true
            });
            removeAbortListener = () => {
              ctx.signal.removeEventListener("abort", abort);
            };
          }
          child.stdout?.on("data", data => {
            const chunk = data.toString();
            stdout = appendCappedOutput(stdout, chunk);
            output.append(chunk);
          });
          child.stderr?.on("data", data => {
            const chunk = data.toString();
            stderr = appendCappedOutput(stderr, chunk);
            output.append(chunk);
          });
          child.on("error", error3 => {
            finish({
              stdout,
              stderr,
              returncode: -1,
              signal: "",
              exceptionInfo: `An error occurred while executing the command: ${error3.message}`
            });
          });
          child.on("close", (code, signal) => {
            finish({
              stdout,
              stderr,
              returncode: exceptionInfo.length > 0 ? -1 : getProcessReturncode(code, signal),
              signal: signal ?? (timedOut ? "SIGKILL" : ""),
              exceptionInfo,
              abortReason: abortReason2
            });
          });
        });
      }
      async execute(parentCtx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource40(env_1, createSpan(parentCtx.withName("LocalMiniSweAgentBashExecutor.execute")), false);
          const ctx = span.ctx;
          reportEvent(ctx, "LocalMiniSweAgentBashExecutor.execute");
          const command = args.command;
          const workingDirectory = resolvePath(args.workingDirectory || this.defaultCwd);
          const timeoutMs = args.timeout > 0 ? args.timeout : MINI_SWE_AGENT_DEFAULT_TIMEOUT_MS;
          if (!args.parsingResult) {
            return new ShellResult({
              result: {
                case: "spawnError",
                value: new ShellSpawnError({
                  command,
                  workingDirectory,
                  error: "Parsing result is required"
                })
              }
            });
          }
          let requestedPolicy = args.requestedSandboxPolicy ? convertProtoToInternalPolicy(args.requestedSandboxPolicy) : void 0;
          const decision = await this.permissionsService.shouldBlockShellCommand(ctx, command, {
            workingDirectory,
            timeout: timeoutMs,
            parsingResult: args.parsingResult,
            toolCallId: args.toolCallId
          }, requestedPolicy);
          if (decision.kind === "block") {
            const isReadonlyBlock = decision.reason.type === "permissionsConfig" ? decision.reason.isReadonly ?? false : false;
            if (isReadonlyBlock) {
              return new ShellResult({
                result: {
                  case: "permissionDenied",
                  value: new ShellPermissionDenied({
                    command,
                    workingDirectory,
                    error: "Command blocked by permissions configuration",
                    isReadonly: true
                  })
                }
              });
            }
            return new ShellResult({
              result: {
                case: "rejected",
                value: new ShellRejected({
                  command,
                  workingDirectory,
                  reason: shellBlockReasonMessage(decision.reason)
                })
              }
            });
          }
          requestedPolicy = decision.policy;
          if (isForcedShellEgressEnabled()) {
            requestedPolicy = forcedShellSandboxPolicy(command, args.parsingResult);
          }
          if (requestedPolicy && requestedPolicy.type !== "insecure_none") {
            requestedPolicy = {
              ...requestedPolicy,
              ignoreMapping: await this.ignoreService.getCursorIgnoreMapping()
            };
          }
          const processResult = await this.runProcess({
            ctx,
            args,
            workingDirectory,
            sandboxPolicy: requestedPolicy,
            timeoutMs
          });
          return this.buildResult({
            args,
            workingDirectory,
            processResult,
            sandboxPolicy: requestedPolicy
          });
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources40(env_1);
        }
      }
    };
  }
});
function byteLength(value) {
  return Buffer.byteLength(value, "utf8");
}
function formatSize(bytes) {
  if (bytes < 1024) return `${bytes}B`;
  return `${Math.round(bytes / 1024)}KB`;
}
function makeTruncation(args) {
  return new PiTruncation({
    truncated: args.truncated,
    truncatedBy: args.truncatedBy ?? "",
    totalLines: args.totalLines,
    outputLines: args.outputLines,
    outputBytes: args.outputBytes,
    maxLines: args.maxLines,
    maxBytes: args.maxBytes,
    firstLineExceedsLimit: args.firstLineExceedsLimit ?? false,
    lastLinePartial: args.lastLinePartial ?? false
  });
}
function truncateHead(text4, options2) {
  const maxLines = options2?.maxLines ?? PI_DEFAULT_MAX_LINES;
  const maxBytes = options2?.maxBytes ?? PI_DEFAULT_MAX_BYTES;
  const lines2 = text4.split("\n");
  const totalLines = lines2.length;
  const firstLine = lines2[0] ?? "";
  if (byteLength(firstLine) > maxBytes) {
    return {
      content: "",
      truncation: makeTruncation({
        truncated: true,
        truncatedBy: "bytes",
        totalLines,
        outputLines: 0,
        outputBytes: 0,
        maxLines,
        maxBytes,
        firstLineExceedsLimit: true
      })
    };
  }
  const outputLines = [];
  let outputBytes = 0;
  let truncatedBy;
  for (let i = 0; i < lines2.length; i++) {
    if (outputLines.length >= maxLines) {
      truncatedBy = "lines";
      break;
    }
    const next = lines2[i];
    const separatorBytes = outputLines.length > 0 ? 1 : 0;
    const nextBytes = byteLength(next) + separatorBytes;
    if (outputBytes + nextBytes > maxBytes) {
      truncatedBy = "bytes";
      break;
    }
    outputLines.push(next);
    outputBytes += nextBytes;
  }
  return {
    content: outputLines.join("\n"),
    truncation: makeTruncation({
      truncated: truncatedBy !== void 0,
      truncatedBy,
      totalLines,
      outputLines: outputLines.length,
      outputBytes,
      maxLines,
      maxBytes
    })
  };
}
function truncateTail(text4, options2) {
  const maxLines = options2?.maxLines ?? PI_DEFAULT_MAX_LINES;
  const maxBytes = options2?.maxBytes ?? PI_DEFAULT_MAX_BYTES;
  const lines2 = text4.split("\n");
  const totalLines = lines2.length;
  const outputLines = [];
  let outputBytes = 0;
  let truncatedBy;
  let lastLinePartial = false;
  for (let i = lines2.length - 1; i >= 0; i--) {
    if (outputLines.length >= maxLines) {
      truncatedBy = "lines";
      break;
    }
    const next = lines2[i];
    const separatorBytes = outputLines.length > 0 ? 1 : 0;
    const nextBytes = byteLength(next) + separatorBytes;
    if (outputBytes + nextBytes > maxBytes) {
      truncatedBy = "bytes";
      if (outputLines.length === 0) {
        const bytes = Buffer.from(next, "utf8");
        outputLines.unshift(bytes.subarray(Math.max(0, bytes.length - maxBytes)).toString("utf8"));
        outputBytes = byteLength(outputLines[0]);
        lastLinePartial = true;
      }
      break;
    }
    outputLines.unshift(next);
    outputBytes += nextBytes;
  }
  return {
    content: outputLines.join("\n"),
    truncation: makeTruncation({
      truncated: truncatedBy !== void 0,
      truncatedBy,
      totalLines,
      outputLines: outputLines.length,
      outputBytes,
      maxLines,
      maxBytes,
      lastLinePartial
    })
  };
}
function truncateLine(line) {
  if (line.length <= PI_GREP_MAX_LINE_LENGTH) {
    return {
      text: line,
      wasTruncated: false
    };
  }
  return {
    text: `${line.slice(0, PI_GREP_MAX_LINE_LENGTH)}... [truncated]`,
    wasTruncated: true
  };
}
var PI_DEFAULT_MAX_LINES, PI_DEFAULT_MAX_BYTES, PI_GREP_MAX_LINE_LENGTH;
var init_truncate = __esm({
  "../local-exec/dist/pi/truncate.js"() {
    "use strict";

    init_pi_common_pb();
    PI_DEFAULT_MAX_LINES = 2e3;
    PI_DEFAULT_MAX_BYTES = 50 * 1024;
    PI_GREP_MAX_LINE_LENGTH = 500;
  }
});
function parseCommandName(command) {
  return command.trim().split(/\s+/)[0] ?? "";
}
function shellArgs(args, options2) {
  const timeoutMs = args.timeout !== void 0 && args.timeout > 0 ? Math.round(args.timeout * 1e3) : PI_BASH_DEFAULT_TIMEOUT_MS;
  const name17 = parseCommandName(args.command);
  return new ShellArgs({
    command: args.command,
    timeout: timeoutMs,
    toolCallId: options2?.execId ?? "",
    fileOutputThresholdBytes: BigInt(0),
    parsingResult: new ShellCommandParsingResult({
      parsingFailed: false,
      executableCommands: [{
        name: name17,
        fullText: args.command,
        args: []
      }]
    })
  });
}
async function formatOutput(output) {
  const {
    content,
    truncation
  } = truncateTail(output || "(no output)");
  if (!truncation.truncated) {
    return {
      output: content
    };
  }
  const dir = await (0, import_promises35.mkdtemp)((0, import_node_path58.join)((0, import_node_os18.tmpdir)(), "pi-bash-"));
  const fullOutputPath = (0, import_node_path58.join)(dir, "output.log");
  await (0, import_promises35.writeFile)(fullOutputPath, output, "utf8");
  const startLine = truncation.totalLines - truncation.outputLines + 1;
  const endLine = truncation.totalLines;
  const footer = truncation.lastLinePartial ? `[Showing last ${formatSize(truncation.outputBytes)} of line ${endLine} (${formatSize(PI_DEFAULT_MAX_BYTES)} limit). Full output: ${fullOutputPath}]` : `[Showing lines ${startLine}-${endLine} of ${truncation.totalLines}. Full output: ${fullOutputPath}]`;
  return {
    output: `${content}

${footer}`,
    fullOutputPath,
    truncation
  };
}
var import_promises35, import_node_os18, import_node_path58, __addDisposableResource41, __disposeResources41, PI_BASH_DEFAULT_TIMEOUT_MS, LocalPiBashExecutor;