var init_grep3 = __esm({
  "../local-exec/dist/grep.js"() {
    "use strict";

    import_node_fs28 = require("node:fs");
    import_promises33 = require("node:fs/promises");
    import_node_path56 = require("node:path");
    init_dist();
    init_grep_exec_pb();
    init_api();
    init_dist3();
    init_common7();
    init_grep_output_parse();
    init_int32();
    init_mcp_disk_freshness_on_access();
    init_ripgrep_invocation_recorder();
    init_sandbox_conversion();
    init_ignore_service();
    __addDisposableResource38 = function (env, value, async) {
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
    __disposeResources38 = (function (SuppressedError2) {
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
    SORT_STAT_TIMEOUT_MS = 2e3;
    logger49 = createLogger("local-exec/grep");
    GREP_CLIENT_LIMIT_LINES = 2e3;
    LocalGrepExecutor = class _LocalGrepExecutor {
      constructor(ignoreService, grepProvider, workspacePath, options2) {
        this.ignoreService = ignoreService;
        this.grepProvider = grepProvider;
        this.workspacePath = workspacePath;
        const firstWorkspacePath = Array.isArray(this.workspacePath) ? this.workspacePath[0] : this.workspacePath;
        this.singleWorkspacePath = Array.isArray(this.workspacePath) && this.workspacePath.length > 1 ? void 0 : firstWorkspacePath;
        this.mcpStateAccessor = options2?.mcpStateAccessor;
        this.permissionsService = options2?.permissionsService;
      }
      computeRelativeTarget(path57, root) {
        const resolvedPath = resolvePath(path57, this.singleWorkspacePath ?? root);
        if (resolvedPath === root) {
          return ".";
        }
        return (0, import_node_path56.relative)(root, resolvedPath);
      }
      isRootIndependentSearchPath(path57) {
        return (0, import_node_path56.isAbsolute)(path57) || /^~(?=$|[/\\])/.test(path57) || path57.startsWith("file://");
      }
      resolveSearchTargets(path57, workspacePaths) {
        const rootIndependent = this.isRootIndependentSearchPath(path57);
        return workspacePaths.map(root => {
          const resolvedRoot = (0, import_node_path56.resolve)(root);
          return {
            root,
            resolvedRoot,
            target: resolvePath(path57, rootIndependent ? void 0 : resolvedRoot)
          };
        });
      }
      findOutsideTargets(path57, workspacePaths) {
        if (path57 === void 0 || path57 === "") {
          return void 0;
        }
        const targets = this.resolveSearchTargets(path57, workspacePaths);
        if (targets.some(({
          resolvedRoot,
          target
        }) => isPathInsideWorkspaceRoot(target, resolvedRoot))) {
          return void 0;
        }
        return [...new Set(targets.map(({
          target
        }) => target))];
      }
      searchTarget(root, params) {
        if (!params.path) {
          return ".";
        }
        const target = resolvePath(params.path, this.singleWorkspacePath ?? root);
        return isPathInsideWorkspaceRoot(target, (0, import_node_path56.resolve)(root)) ? this.computeRelativeTarget(params.path, root) : target;
      }
      sortsAfterRipgrep(root, params) {
        return params.sort === void 0 && (0, import_node_path56.isAbsolute)(this.searchTarget(root, params));
      }
      async buildArgs(root, params, mode) {
        const args = [];
        const listFiles = isGlobFileListing(params, mode);
        const ignoreFiles = await this.ignoreService.listCursorIgnoreFilesByRoot(root);
        for (const ignoreFile of ignoreFiles) {
          args.push("--cursor-ignore", ignoreFile);
        }
        if (mode === "content") {
          args.push("--line-number", "--with-filename", "--no-heading", "-0");
          if (params.contextBefore !== void 0) {
            args.push("--before-context", String(params.contextBefore));
          }
          if (params.contextAfter !== void 0) {
            args.push("--after-context", String(params.contextAfter));
          }
          args.push("--max-columns", String(1e3), "--max-columns-preview");
          if (params.context !== void 0 && params.contextBefore === void 0 && params.contextAfter === void 0) {
            args.push("--before-context", String(params.context), "--after-context", String(params.context));
          }
        } else if (mode === "files_with_matches") {
          args.push(listFiles ? "--files" : "-l");
        } else if (mode === "count") {
          args.push("-c", "--with-filename");
        } else {
          const _exhaustive = mode;
          throw new Error(`Unknown output mode: ${mode}`);
        }
        if (params.caseInsensitive === true) {
          args.push("--ignore-case");
        } else {
          args.push("--case-sensitive");
        }
        if (params.type) {
          args.push("--type", params.type);
        }
        if (params.glob) {
          args.push("--iglob", params.glob);
          if (listFiles) {
            args.push("--iglob", "!**/.git");
          }
        }
        if (params.multiline) {
          args.push("--multiline", "--multiline-dotall");
        }
        const sortAfterRipgrep = this.sortsAfterRipgrep(root, params);
        const sortMode = sortAfterRipgrep ? "none" : params.sort ?? "modified";
        if (sortAfterRipgrep) {
          args.push("--line-buffered");
        }
        if (sortMode !== "none") {
          const flag = params.sortAscending === true ? "--sort" : "--sortr";
          args.push(flag, sortMode);
        }
        args.push("--no-config", "--color=never");
        args.push("--hidden");
        args.push("--follow");
        if (!listFiles) {
          args.push("--regexp", params.pattern);
        }
        args.push("--");
        args.push(this.searchTarget(root, params));
        return args;
      }
      async filterBlockedFiles(items, root) {
        const boundaryBlocker = await this.permissionsService?.getFileReadBoundaryBlocker?.();
        const filtered = [];
        for (const item of items) {
          const requestedPath = resolvePath(item.file, root);
          const resolved = await resolvePathForIgnoreService(requestedPath);
          if (resolved === null || (await this.isPostRipgrepBlocked(resolved)) || boundaryBlocker !== void 0 && (await boundaryBlocker(requestedPath, resolved))) {
            continue;
          }
          filtered.push(item);
        }
        return filtered;
      }
      async isPostRipgrepBlocked(filePath) {
        const [cursorIgnored, repoBlocked] = await Promise.all([this.ignoreService.isCursorIgnored(filePath), this.ignoreService.isRepoBlocked(filePath)]);
        return cursorIgnored || repoBlocked;
      }
      throwOnRipgrepFailure(res, root, params) {
        if ((res.stderr !== "" || res.exitCode === 2) && res.stdout.trim() === "" && !hasOnlyUnreadableEntriesBelowTarget({
          stderr: res.stderr,
          target: this.searchTarget(root, params)
        })) {
          throw new Error(res.stderr || `ripgrep exited with code ${res.exitCode}`);
        }
      }
      async runFilesMode(ctx, root, params, sandboxPolicy, logContext) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource38(env_2, createSpan(ctx.withName("LocalGrepExecutor.runFilesMode")), false);
          const args = await this.buildArgs(root, params, "files_with_matches");
          const res = await this.executeRg(_span.ctx, root, args, void 0, sandboxPolicy, logContext);
          this.throwOnRipgrepFailure(res, root, params);
          const {
            files,
            totalFiles,
            clientTruncated,
            ripgrepTruncated
          } = parseFilesOutput(res.stdout, _LocalGrepExecutor.CLIENT_LIMIT_LINES, _LocalGrepExecutor.HARD_MAX_OUTPUT_LINES);
          let filteredFiles = (await this.filterBlockedFiles(files.map(file => ({
            file
          })), root)).map(({
            file
          }) => file);
          if (this.sortsAfterRipgrep(root, params)) {
            filteredFiles = await sortNewestFirst(filteredFiles, file => resolvePath(file, root));
          }
          const blockedFileCount = files.length - filteredFiles.length;
          const filesResult = new GrepFilesResult({
            files: filteredFiles,
            totalFiles: clampInt32(totalFiles - blockedFileCount),
            clientTruncated,
            ripgrepTruncated: ripgrepTruncated || res.timedOut || res.stdoutByteCapped
          });
          return new GrepUnionResult({
            result: {
              case: "files",
              value: filesResult
            }
          });
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources38(env_2);
        }
      }
      async runCountMode(ctx, root, params, sandboxPolicy, logContext) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource38(env_3, createSpan(ctx.withName("LocalGrepExecutor.runCountMode")), false);
          const args = await this.buildArgs(root, params, "count");
          const res = await this.executeRg(_span.ctx, root, args, void 0, sandboxPolicy, logContext);
          this.throwOnRipgrepFailure(res, root, params);
          const {
            counts,
            totalFiles,
            totalMatches,
            clientTruncated,
            ripgrepTruncated
          } = parseCountOutput(res.stdout, _LocalGrepExecutor.CLIENT_LIMIT_LINES, _LocalGrepExecutor.HARD_MAX_OUTPUT_LINES);
          let filteredCounts = await this.filterBlockedFiles(counts, root);
          if (this.sortsAfterRipgrep(root, params)) {
            filteredCounts = await sortNewestFirst(filteredCounts, c => resolvePath(c.file, root));
          }
          const filteredTotalMatches = filteredCounts.reduce((sum, c) => sum + c.count, 0);
          const blockedFileCount = counts.length - filteredCounts.length;
          const pageMatchTotal = counts.reduce((sum, c) => sum + c.count, 0);
          const blockedMatchTotal = pageMatchTotal - filteredTotalMatches;
          const countResult = new GrepCountResult({
            counts: filteredCounts.map(c => new GrepFileCount({
              file: c.file,
              count: clampInt32(c.count)
            })),
            totalFiles: clampInt32(totalFiles - blockedFileCount),
            totalMatches: clampInt32(totalMatches - blockedMatchTotal),
            clientTruncated,
            ripgrepTruncated: ripgrepTruncated || res.timedOut || res.stdoutByteCapped
          });
          return new GrepUnionResult({
            result: {
              case: "count",
              value: countResult
            }
          });
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources38(env_3);
        }
      }
      async runContentMode(ctx, root, params, sandboxPolicy, logContext) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource38(env_4, createSpan(ctx.withName("LocalGrepExecutor.runContentMode")), false);
          const args = await this.buildArgs(root, params, "content");
          const hasContext = params.context !== void 0 || params.contextBefore !== void 0 || params.contextAfter !== void 0;
          const lineBudget = _LocalGrepExecutor.CLIENT_LIMIT_LINES * (hasContext ? 2 : 1);
          const res = await this.executeRg(_span.ctx, root, args, lineBudget, sandboxPolicy, logContext);
          this.throwOnRipgrepFailure(res, root, params);
          const {
            byFile,
            totalLines,
            totalMatchedLines,
            clientTruncated,
            ripgrepTruncated
          } = parseContentOutput(res.stdout, _LocalGrepExecutor.CLIENT_LIMIT_LINES, lineBudget, _span.ctx);
          const entries = Array.from(byFile.values());
          const filteredEntries = await this.filterBlockedFiles(entries, root);
          const blockedEntries = entries.filter(e => !filteredEntries.includes(e));
          const blockedLineCount = blockedEntries.reduce((sum, e) => sum + e.matches.length, 0);
          const blockedMatchedLineCount = blockedEntries.reduce((sum, e) => sum + e.matches.filter(m2 => !m2.isContextLine).length, 0);
          const orderedEntries = this.sortsAfterRipgrep(root, params) ? await sortNewestFirst(filteredEntries, e => resolvePath(e.file, root)) : filteredEntries;
          const contentRes = new GrepContentResult({
            matches: orderedEntries.map(f2 => new GrepFileMatch({
              file: f2.file,
              matches: f2.matches.map(m2 => new GrepContentMatch({
                lineNumber: m2.lineNumber,
                content: m2.content,
                isContextLine: m2.isContextLine
              }))
            })),
            totalLines: clampInt32(totalLines - blockedLineCount),
            totalMatchedLines: clampInt32(totalMatchedLines - blockedMatchedLineCount),
            clientTruncated,
            ripgrepTruncated: ripgrepTruncated || res.timedOut || res.stdoutByteCapped
          });
          return new GrepUnionResult({
            result: {
              case: "content",
              value: contentRes
            }
          });
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources38(env_4);
        }
      }
      async executeIndexedGrepWithTimeout(ctx, workspacePaths, args, logContext) {
        if (this.grepProvider.executeIndexedGrep === void 0) {
          return void 0;
        }
        const [indexedCtx, cancelIndexedCtx] = ctx.withTimeoutAndCancel(_LocalGrepExecutor.INDEXED_GREP_CONTEXT_TIMEOUT_MS);
        const diagnostics = {
          phase: "provider"
        };
        const startedAt = performance.now();
        try {
          return await withTimeout(this.grepProvider.executeIndexedGrep(indexedCtx, workspacePaths, args, diagnostics), _LocalGrepExecutor.INDEXED_GREP_TIMEOUT_MS, `Indexed grep timed out after ${_LocalGrepExecutor.INDEXED_GREP_TIMEOUT_MS / 1e3}s`);
        } catch (error3) {
          if (error3 instanceof TimeoutError) {
            logger49.debug(ctx, "indexed_grep.timeout_fallback", {
              ...logContext,
              totalMs: Math.round(performance.now() - startedAt),
              ...diagnostics
            });
            return void 0;
          }
          throw error3;
        } finally {
          cancelIndexedCtx();
        }
      }
      async executeRg(ctx, cwd, args, lineBudget, sandboxPolicy, logContext) {
        const span = createSpan(ctx.withName("LocalGrepExecutor.executeRg"));
        const enc = "utf8";
        const maxBytes = 8 * 1024 * 1024;
        lineBudget = lineBudget ?? _LocalGrepExecutor.HARD_MAX_OUTPUT_LINES;
        return new Promise((resolve31, reject2) => {
          let exited = false;
          let spanEnded = false;
          const endSpan = () => {
            if (!spanEnded) {
              spanEnded = true;
              span.span.end();
            }
          };
          if (ctx.signal.aborted) {
            endSpan();
            reject2(new Error("Grep was cancelled"));
            return;
          }
          let proc;
          let timeoutId;
          try {
            const p2 = sandboxPolicy;
            proc = spawnInSandbox(getRipgrepBinaryPath(), args, {
              cwd
            }, p2);
            if (isRipgrepInvocationRecordingEnabled()) {
              const regexpIdx = args.indexOf("--regexp");
              const patternLength = regexpIdx >= 0 && regexpIdx + 1 < args.length ? args[regexpIdx + 1].length : 0;
              let includeGlobCount = 0;
              for (const a of args) {
                if (a === "--iglob") {
                  includeGlobCount++;
                }
              }
              recordRipgrepInvocation({
                timestamp: Date.now(),
                source: "agent_grep_tool",
                mode: logContext.outputMode,
                patternLength,
                hasPath: logContext.targetPath !== void 0,
                includeGlobCount,
                excludeGlobCount: 0,
                sandboxPolicyType: p2.type,
                toolCallId: logContext.toolCallId,
                execId: logContext.execId
              });
            }
          } catch (e) {
            endSpan();
            if (isEnoentSpawnError(e)) {
              const errnoErr = e;
              const rgPath = getRipgrepBinaryPath();
              logger49.error(ctx, "rg_diagnostics.spawn_throw", void 0, buildRipgrepEnoentMetadata(rgPath, cwd, errnoErr, logContext));
              if (safeExists(cwd) === false) {
                return reject2(createPathDoesNotExistError(cwd));
              }
            }
            return reject2(e);
          }
          const chunksStdout = [];
          const chunksStderr = [];
          let totalStdout = 0;
          let totalStderr = 0;
          let seenLines = 0;
          let lineBudgetExceeded = false;
          let stdoutByteCapped = false;
          timeoutId = setTimeout(() => {
            if (!exited) {
              try {
                endSpan();
                const printed = Buffer.concat(chunksStdout).toString(enc);
                const complete = printed.slice(0, printed.lastIndexOf("\n") + 1);
                if (complete === "") {
                  reject2(new Error(`Timed out after ${_LocalGrepExecutor.MAIN_TIMEOUT_MS / 1e3}s`));
                } else {
                  resolve31({
                    stdout: complete,
                    stderr: "",
                    exitCode: 0,
                    timedOut: true,
                    stdoutByteCapped
                  });
                }
                proc.kill();
              } catch {}
            }
          }, _LocalGrepExecutor.MAIN_TIMEOUT_MS);
          const onAbort = () => {
            clearTimeout(timeoutId);
            endSpan();
            reject2(new Error("Grep was cancelled"));
            try {
              proc.kill();
            } catch {}
          };
          ctx.signal.addEventListener("abort", onAbort, {
            once: true
          });
          proc.stdout?.on("data", d => {
            if (stdoutByteCapped || lineBudgetExceeded) {
              return;
            }
            totalStdout += d.length;
            if (totalStdout > maxBytes) {
              stdoutByteCapped = true;
              try {
                proc.kill();
              } catch {}
              return;
            }
            if (lineBudget !== void 0) {
              let truncateIndex = -1;
              let linesInChunk = 0;
              for (let i = 0; i < d.length; i++) {
                if (d[i] === 10) {
                  linesInChunk++;
                  if (seenLines + linesInChunk >= lineBudget) {
                    truncateIndex = i + 1;
                    lineBudgetExceeded = true;
                    try {
                      proc.kill();
                    } catch {}
                    break;
                  }
                }
              }
              seenLines += linesInChunk;
              const bufferToAdd = truncateIndex >= 0 ? d.subarray(0, truncateIndex) : d;
              chunksStdout.push(bufferToAdd);
            } else {
              chunksStdout.push(d);
            }
          });
          proc.stderr?.on("data", d => {
            totalStderr += d.length;
            if (totalStderr <= maxBytes) {
              chunksStderr.push(d);
            }
          });
          proc.on("error", err => {
            clearTimeout(timeoutId);
            ctx.signal.removeEventListener("abort", onAbort);
            endSpan();
            if (isEnoentSpawnError(err)) {
              const rgPath = getRipgrepBinaryPath();
              const errnoErr = err;
              logger49.error(ctx, "rg_diagnostics.spawn_enoent", void 0, buildRipgrepEnoentMetadata(rgPath, cwd, errnoErr, logContext));
              if (safeExists(cwd) === false) {
                reject2(createPathDoesNotExistError(cwd));
                return;
              }
            }
            reject2(err);
          });
          proc.on("close", code => {
            exited = true;
            clearTimeout(timeoutId);
            ctx.signal.removeEventListener("abort", onAbort);
            const kept = Buffer.concat(chunksStdout).toString(enc);
            const stdout = stdoutByteCapped ? kept.slice(0, kept.lastIndexOf("\n") + 1) : kept;
            const stderr = Buffer.concat(chunksStderr).toString(enc);
            endSpan();
            resolve31({
              stdout,
              stderr,
              exitCode: code ?? 0,
              timedOut: false,
              stdoutByteCapped
            });
          });
        });
      }
      async checkOutsideTarget(path57, targets) {
        if (targets.length !== 1 || targets[0] === void 0) {
          return {
            error: `Path '${path57}' points to a different folder from each workspace root; use an absolute path`
          };
        }
        const resolvedTarget = await resolvePathForIgnoreService(targets[0]);
        if (resolvedTarget === null) {
          return {
            error: unresolvedTargetPathError(path57)
          };
        }
        if (await this.ignoreService.isCursorIgnored(resolvedTarget)) {
          return {
            error: `Path '${path57}' is filtered out by .cursorignore`
          };
        }
        return {
          resolvedTarget
        };
      }
      async execute(ctx, args, options2) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource38(env_5, createSpan(ctx.withName("LocalGrepExecutor.execute")), false);
          const workspacePaths = Array.isArray(this.workspacePath) ? this.workspacePath : [this.workspacePath ?? process.cwd()];
          const mode = args.outputMode ?? "content";
          const logContext = {
            toolCallId: args.toolCallId,
            execId: options2?.execId,
            outputMode: mode,
            targetPath: args.path,
            workspacePaths
          };
          const sandboxPolicy = convertProtoToInternalPolicy(args.sandboxPolicy);
          const guardInfo = this.grepProvider.getWorktreeGuardInfo?.(workspacePaths);
          const shouldBlock = shouldBlockWorktreePath({
            targetPath: args.path,
            workspacePaths,
            mainWorktreePath: guardInfo?.mainWorktreePath
          });
          if (shouldBlock) {
            return new GrepResult({
              result: {
                case: "error",
                value: new GrepError({
                  error: WORKTREE_GUARD_ERROR
                })
              }
            });
          }
          const outsideTargets = this.findOutsideTargets(args.path, workspacePaths);
          let searchArgs = args;
          let searchWorkspacePaths = workspacePaths;
          try {
            if (args.path && outsideTargets !== void 0) {
              const checked2 = await this.checkOutsideTarget(args.path, outsideTargets);
              if ("error" in checked2) {
                return new GrepResult({
                  result: {
                    case: "error",
                    value: new GrepError({
                      error: checked2.error
                    })
                  }
                });
              }
              if (this.mcpStateAccessor !== void 0) {
                scheduleDiskMcpDiscoveryFreshnessOnMcpsPathAccess(ctx, this.mcpStateAccessor, checked2.resolvedTarget);
              }
              searchWorkspacePaths = workspacePaths.slice(0, 1);
              searchArgs = args.clone();
              searchArgs.path = outsideTargets[0];
            } else if (searchArgs.path) {
              const allowedWorkspacePaths = [];
              let hasIgnoredTarget = false;
              for (const {
                root,
                resolvedRoot,
                target
              } of this.resolveSearchTargets(searchArgs.path, workspacePaths)) {
                if (!isPathInsideWorkspaceRoot(target, resolvedRoot)) {
                  continue;
                }
                const resolvedTargetPath = await resolvePathForIgnoreService(target);
                if (resolvedTargetPath === null) {
                  continue;
                }
                if (await this.ignoreService.isCursorIgnored(resolvedTargetPath)) {
                  hasIgnoredTarget = true;
                  continue;
                }
                allowedWorkspacePaths.push(root);
                if (this.mcpStateAccessor !== void 0) {
                  scheduleDiskMcpDiscoveryFreshnessOnMcpsPathAccess(ctx, this.mcpStateAccessor, resolvedTargetPath);
                }
              }
              if (allowedWorkspacePaths.length === 0) {
                const error3 = hasIgnoredTarget ? `Path '${searchArgs.path}' is filtered out by .cursorignore` : unresolvedTargetPathError(searchArgs.path);
                return new GrepResult({
                  result: {
                    case: "error",
                    value: new GrepError({
                      error: error3
                    })
                  }
                });
              }
              searchWorkspacePaths = allowedWorkspacePaths;
            }
            let workspaceResults = {};
            const indexedResults = outsideTargets === void 0 ? await this.executeIndexedGrepWithTimeout(_span.ctx, searchWorkspacePaths, searchArgs, logContext) : void 0;
            if (indexedResults !== void 0) {
              workspaceResults = indexedResults;
              for (const [root, unionResult] of Object.entries(workspaceResults)) {
                const result = unionResult.result;
                switch (result.case) {
                  case "content":
                    result.value.matches = await this.filterBlockedFiles(result.value.matches, root);
                    break;
                  case "files":
                    result.value.files = (await this.filterBlockedFiles(result.value.files.map(file => ({
                      file
                    })), root)).map(({
                      file
                    }) => file);
                    break;
                  case "count":
                    result.value.counts = await this.filterBlockedFiles(result.value.counts, root);
                    break;
                }
              }
            } else {
              for (const root of searchWorkspacePaths) {
                if (safeExists(root) === false) {
                  return new GrepResult({
                    result: {
                      case: "error",
                      value: new GrepError({
                        error: `Path does not exist: ${root}`
                      })
                    }
                  });
                }
                let results;
                if (mode === "content") {
                  results = await this.runContentMode(_span.ctx, root, searchArgs, sandboxPolicy, logContext);
                } else if (mode === "files_with_matches") {
                  results = await this.runFilesMode(_span.ctx, root, searchArgs, sandboxPolicy, logContext);
                } else if (mode === "count") {
                  results = await this.runCountMode(_span.ctx, root, searchArgs, sandboxPolicy, logContext);
                } else {
                  const _exhaustive = mode;
                  throw new Error(`Unknown output mode: ${mode}`);
                }
                workspaceResults[root] = results;
              }
            }
            const dedupedResults = deduplicateCrossWorkspaceResults(workspaceResults, searchWorkspacePaths);
            const success = new GrepSuccess({
              pattern: searchArgs.pattern,
              path: searchArgs.path !== void 0 && this.isRootIndependentSearchPath(searchArgs.path) ? resolvePath(searchArgs.path) : searchArgs.path,
              outputMode: mode,
              workspaceResults: dedupedResults
            });
            return new GrepResult({
              result: {
                case: "success",
                value: success
              }
            });
          } catch (e) {
            if (searchArgs.path) {
              const resolvedPath = resolvePath(searchArgs.path, this.singleWorkspacePath);
              try {
                await (0, import_promises33.stat)(resolvedPath);
              } catch (_e2) {
                return new GrepResult({
                  result: {
                    case: "error",
                    value: new GrepError({
                      error: `Path does not exist: ${resolvedPath}`
                    })
                  }
                });
              }
            }
            return new GrepResult({
              result: {
                case: "error",
                value: new GrepError({
                  error: e instanceof Error ? e.message : String(e)
                })
              }
            });
          }
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources38(env_5);
        }
      }
    };
    LocalGrepExecutor.MAIN_TIMEOUT_MS = 25e3;
    LocalGrepExecutor.INDEXED_GREP_TIMEOUT_MS = 25e3;
    LocalGrepExecutor.INDEXED_GREP_CONTEXT_TIMEOUT_MS = LocalGrepExecutor.INDEXED_GREP_TIMEOUT_MS + 100;
    LocalGrepExecutor.HARD_MAX_OUTPUT_LINES = 1e4;
    LocalGrepExecutor.CLIENT_LIMIT_LINES = GREP_CLIENT_LIMIT_LINES;
  }
});
var init_platform2 = __esm({
  "../local-exec/dist/grove/platform.js"() {
    "use strict";
  }
});
var init_process = __esm({
  "../local-exec/dist/grove/process.js"() {
    "use strict";
  }
});
var daemonRecordSchema, statusMountSchema, statusSchema;
var init_sources = __esm({
  "../local-exec/dist/grove/sources.js"() {
    "use strict";

    init_zod();
    init_platform2();
    daemonRecordSchema = external_exports.object({
      record_v: external_exports.number().int().nullish(),
      pid: external_exports.number().int().nonnegative().nullish(),
      version: external_exports.string().nullish(),
      started_at: external_exports.number().nullish(),
      control_sock: external_exports.string().nullish(),
      runtime_dir: external_exports.string().nullish(),
      data_dir: external_exports.string().nullish(),
      config_path: external_exports.string().nullish(),
      log_path: external_exports.string().nullish(),
      metrics_addr: external_exports.string().nullish(),
      exe: external_exports.string().nullish()
    });
    statusMountSchema = external_exports.object({
      mountpoint: external_exports.string().nullish(),
      capabilities: external_exports.array(external_exports.string()).nullish(),
      nfs_transport: external_exports.string().nullish(),
      bind_ignored: external_exports.object({
        active: external_exports.array(external_exports.string()).nullish()
      }).passthrough().nullish()
    });
    statusSchema = external_exports.object({
      daemon_alive: external_exports.boolean().nullish(),
      mounts: external_exports.array(external_exports.unknown()).nullish(),
      data_plane: external_exports.object({
        enabled: external_exports.boolean().nullish()
      }).passthrough().nullish()
    });
  }
});
var init_types15 = __esm({
  "../local-exec/dist/grove/types.js"() {
    "use strict";
  }
});
var STATUS_MAX_STDOUT_BYTES, STATUS_MAX_STDERR_BYTES;
var init_detector = __esm({
  "../local-exec/dist/grove/detector.js"() {
    "use strict";

    init_platform2();
    init_process();
    init_sources();
    init_types15();
    STATUS_MAX_STDOUT_BYTES = 8 * 1024 * 1024;
    STATUS_MAX_STDERR_BYTES = 64 * 1024;
  }
});
var init_indexed_grep_ignore = __esm({
  "../local-exec/dist/indexed-grep-ignore.js"() {
    "use strict";

    init_ignore_service();
  }
});
var init_plan = __esm({
  "../local-exec/dist/grove/plan.js"() {
    "use strict";

    init_sandbox_conversion();
    init_types15();
  }
});
var count, groveLineSchema, groveFileSchema, groveSummarySchema, groveRecordTypeSchema;
var init_result = __esm({
  "../local-exec/dist/grove/result.js"() {
    "use strict";

    init_zod();
    init_grep3();
    init_int32();
    init_platform2();
    init_types15();
    count = external_exports.number().int().nonnegative();
    groveLineSchema = external_exports.object({
      line_no: external_exports.number().int().positive(),
      kind: external_exports.enum(["match", "before", "after"]),
      text: external_exports.string().optional(),
      bytes: external_exports.string().regex(/^(?:[0-9a-fA-F]{2})*$/).optional(),
      truncated: external_exports.boolean().default(false)
    }).refine(line => line.text !== void 0 || line.bytes !== void 0);
    groveFileSchema = external_exports.object({
      type: external_exports.literal("file"),
      path: external_exports.string(),
      lines: external_exports.array(groveLineSchema)
    });
    groveSummarySchema = external_exports.object({
      type: external_exports.literal("summary"),
      files_searched: count,
      more: external_exports.boolean(),
      stop_reason: external_exports.string().nullable(),
      skipped: external_exports.object({
        over_size: count,
        size_unknown: count,
        budget_exhausted: count,
        fetch_failed: count,
        unreadable: count
      })
    });
    groveRecordTypeSchema = external_exports.object({
      type: external_exports.string()
    });
  }
});
var GROVE_GREP_MAX_STDOUT_BYTES, GROVE_GREP_MAX_STDERR_BYTES, logger50;
var init_provider = __esm({
  "../local-exec/dist/grove/provider.js"() {
    "use strict";

    init_dist();
    init_common7();
    init_indexed_grep_ignore();
    init_detector();
    init_plan();
    init_platform2();
    init_process();
    init_result();
    init_types15();
    GROVE_GREP_MAX_STDOUT_BYTES = 64 * 1024 * 1024;
    GROVE_GREP_MAX_STDERR_BYTES = 64 * 1024;
    logger50 = createLogger("local-exec/grove-grep");
  }
});
var import_promises34, import_node_path57, __addDisposableResource39, __disposeResources39, DEFAULT_CHARACTER_BUDGET, DEFAULT_TIMEOUT_MS2, LocalLsExecutor;