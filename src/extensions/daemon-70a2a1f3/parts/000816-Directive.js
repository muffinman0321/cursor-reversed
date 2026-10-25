"use strict";

    import_node_buffer2 = require("node:buffer");
    fs12 = __toESM(require("node:fs"), 1);
    import_promises15 = require("node:fs/promises");
    path21 = __toESM(require("node:path"), 1);
    init_dist8();
    init_dist();
    init_background_shell_exec_pb();
    init_shell_exec_pb();
    init_api();
    init_shell_parser2();
    init_index_esm();
    init_common7();
    init_forced_egress();
    init_sandbox_conversion();
    init_admin_command_denylist2();
    init_ignore_service();
    init_shell_core();
    init_edit_block_handler();
    __addDisposableResource27 = function (env, value, async) {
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
    __disposeResources27 = (function (SuppressedError2) {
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
    logger42 = createLogger("local-exec:background-shell");
    CoreBackgroundShell = class {
      constructor(id, abortController) {
        this.id = id;
        this.abortController = abortController;
        this.disposed = false;
        this.completed = false;
        this.completionListeners = [];
      }
      abort() {
        this.abortController.abort();
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        if (!this.abortController.signal.aborted) {
          this.abortController.abort();
        }
      }
      get signal() {
        return this.abortController.signal;
      }
      isDisposed() {
        return this.disposed;
      }
      onComplete(listener) {
        if (this.completed && this.completion) {
          listener(this.completion);
          return;
        }
        this.completionListeners.push(listener);
      }
      markCompleted(completion) {
        if (this.completed) {
          return;
        }
        this.completed = true;
        this.completion = completion;
        const listeners = [...this.completionListeners];
        this.completionListeners = [];
        for (const listener of listeners) {
          listener(completion);
        }
      }
    };
    MIN_SHELL_ID = 1e3;
    MAX_SHELL_ID = 999999;
    OUTPUT_NOTIFICATION_LIMIT = 100;
    OUTPUT_NOTIFICATION_MIN_DEBOUNCE_MS = 5e3;
    OUTPUT_NOTIFICATION_DEBOUNCE_MS = OUTPUT_NOTIFICATION_MIN_DEBOUNCE_MS;
    OUTPUT_NOTIFICATION_CARRYOVER_CHARS = 1024;
    MAX_NOTIFICATION_TEXT_CHARS = 500;
    MAX_OUTPUT_NOTIFICATION_MATCHED_TEXT_CHARS = 5e3;
    MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS = 500;
    MAX_OUTPUT_NOTIFICATION_SCAN_CHARS = 64 * 1024;
    ShellOutputNotificationObserver = class {
      constructor(args) {
        this.args = args;
        this.carryover = "";
        this.matchedOccurrences = 0;
        this.emittedNotifications = 0;
        this.finished = false;
        this.startedAtMs = Date.now();
        this.limit = args.config.notificationLimit ?? OUTPUT_NOTIFICATION_LIMIT;
        if (args.config.pattern.length > MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS) {
          throw new Error(`Output notification pattern exceeds ${MAX_OUTPUT_NOTIFICATION_PATTERN_CHARS} characters`);
        }
        this.regex = RE2JS.compile(args.config.pattern, RE2JS.MULTILINE);
      }
      observe(data) {
        if (this.finished || this.matchedOccurrences >= this.limit || data.length === 0) {
          return;
        }
        if (data.length > MAX_OUTPUT_NOTIFICATION_SCAN_CHARS) {
          for (let offset = 0; offset < data.length && this.matchedOccurrences < this.limit; offset += MAX_OUTPUT_NOTIFICATION_SCAN_CHARS) {
            this.observe(data.slice(offset, offset + MAX_OUTPUT_NOTIFICATION_SCAN_CHARS));
          }
          return;
        }
        const previousLength = this.carryover.length;
        const searchable = `${this.carryover}${data}`;
        const matcher = this.regex.matcher(searchable);
        while (this.matchedOccurrences < this.limit && matcher.find()) {
          const matchedText = matcher.group() ?? "";
          const matchEnd = matcher.end();
          if (matchEnd > previousLength) {
            this.queueMatch(matchedText);
          }
        }
        this.carryover = searchable.slice(-OUTPUT_NOTIFICATION_CARRYOVER_CHARS);
      }
      finish() {
        if (this.finished) {
          return;
        }
        this.finished = true;
        this.flushPendingBatch("finish");
        this.clearFlushTimer();
        if (this.matchedOccurrences === 0) {
          this.recordWatchOutcome("silent", {
            silent_ms: Date.now() - this.startedAtMs
          });
        }
      }
      queueMatch(matchedText) {
        if (this.matchedOccurrences >= this.limit) {
          return;
        }
        this.matchedOccurrences += 1;
        const occurrence = this.matchedOccurrences;
        const matchedTextDetail = formatMatchedTextDetail(matchedText, occurrence === 1 ? "Matched text" : "Latest match");
        if (occurrence === 1) {
          this.emitNotification({
            startOccurrence: occurrence,
            endOccurrence: occurrence,
            count: 1,
            matchedTextDetail
          });
          this.recordWatchOutcome("matched", {
            first_match_ms: Date.now() - this.startedAtMs
          });
          if (occurrence === this.limit) {
            this.emitLimitReachedNotification();
          }
          return;
        }
        if (!this.pendingBatch) {
          this.pendingBatch = {
            startOccurrence: occurrence,
            endOccurrence: occurrence,
            count: 1,
            matchedTextDetail
          };
        } else {
          this.pendingBatch.endOccurrence = occurrence;
          this.pendingBatch.count += 1;
          this.pendingBatch.matchedTextDetail = matchedTextDetail;
        }
        if (occurrence === this.limit) {
          this.flushPendingBatch("limit");
          this.emitLimitReachedNotification();
          return;
        }
        this.scheduleFlush();
      }
      scheduleFlush() {
        if (this.flushTimer !== void 0) {
          return;
        }
        const debounceMs = this.getDebounceMs();
        this.flushTimer = setTimeout(() => {
          this.flushPendingBatch("debounce");
        }, debounceMs);
      }
      getDebounceMs() {
        const debounceMs = this.args.debounceMs ?? getConfiguredOutputNotificationDebounceMs(this.args.config) ?? OUTPUT_NOTIFICATION_DEBOUNCE_MS;
        return Math.max(debounceMs, OUTPUT_NOTIFICATION_MIN_DEBOUNCE_MS);
      }
      clearFlushTimer() {
        if (this.flushTimer !== void 0) {
          clearTimeout(this.flushTimer);
          this.flushTimer = void 0;
        }
      }
      flushPendingBatch(_reason) {
        const batch = this.pendingBatch;
        if (!batch) {
          return;
        }
        this.pendingBatch = void 0;
        this.clearFlushTimer();
        this.emitNotification(batch);
      }
      emitNotification(batch) {
        this.emittedNotifications += 1;
        const title = this.args.config.reason.trim() || `Shell output contains /${this.args.config.pattern}/`;
        const pattern = this.args.config.pattern;
        const matchedTextSentence = batch.matchedTextDetail !== void 0 ? ` ${batch.matchedTextDetail}.` : "";
        const detail = batch.count === 1 ? `Shell output has pattern /${pattern}/. This is occurrence number ${batch.startOccurrence}.${matchedTextSentence} The title message is being displayed to the user.` : `Shell output matched /${pattern}/ ${batch.count} more times since the previous notification. The title message is being displayed to the user.${matchedTextSentence}`;
        const taskId = `${this.args.shellId}:task_progress:${this.emittedNotifications}`;
        this.args.registry.enqueue({
          conversationId: this.args.conversationId,
          id: taskId,
          source: "shell",
          payload: {
            taskId,
            ...(this.args.toolCallId !== void 0 ? {
              toolCallId: this.args.toolCallId
            } : {}),
            kind: "shell",
            status: "success",
            title: truncateNotificationText(title),
            detail,
            outputPath: this.args.outputPath,
            reason: "task_progress"
          }
        });
      }
      emitLimitReachedNotification() {
        this.emittedNotifications += 1;
        const pattern = this.args.config.pattern;
        const taskId = `${this.args.shellId}:task_progress:${this.emittedNotifications}`;
        this.args.registry.enqueue({
          conversationId: this.args.conversationId,
          id: taskId,
          source: "shell",
          payload: {
            taskId,
            ...(this.args.toolCallId !== void 0 ? {
              toolCallId: this.args.toolCallId
            } : {}),
            kind: "shell",
            status: "success",
            title: `Notification limit reached (${this.limit})`,
            detail: `Shell output matched /${pattern}/ ${this.limit} times and has reached the notification limit. No further notifications will be sent for this pattern. To continue monitoring, read the output file directly at the output path.`,
            outputPath: this.args.outputPath,
            reason: "task_progress"
          }
        });
        this.recordWatchOutcome("limit_reached");
      }
      recordWatchOutcome(outcome, fields) {
        if (this.args.ctx === void 0) {
          return;
        }
        logger42.info(this.args.ctx, "agent.shell_output_notification_match", {
          event: "agent.shell_output_notification_match",
          outcome,
          shell_id: this.args.shellId,
          conversation_id: this.args.conversationId,
          tool_call_id: this.args.toolCallId,
          limit: this.limit,
          ...fields
        });
      }
    };
    NotifyingBackgroundShellFactory = class {
      constructor(innerFactory, projectDir, backgroundWorkRegistry) {
        this.innerFactory = innerFactory;
        this.projectDir = projectDir;
        this.backgroundWorkRegistry = backgroundWorkRegistry;
      }
      async spawn(executionContext, coreExecutor) {
        const observer = this.createObserver(executionContext.ctx, executionContext.shellId, executionContext.conversationId, executionContext.toolCallId, executionContext.outputNotification);
        if (!observer) {
          return this.innerFactory.spawn(executionContext, coreExecutor);
        }
        try {
          return await this.innerFactory.spawn(executionContext, this.createObservingExecutor(coreExecutor, observer));
        } catch (error3) {
          observer.finish();
          throw error3;
        }
      }
      async adopt(state) {
        const observer = this.createObserver(state.ctx, state.shellId, void 0, state.toolCallId, state.outputNotification);
        if (!observer) {
          return this.innerFactory.adopt(state);
        }
        if (state.initialOutput.length > 0) {
          observer.observe(state.initialOutput);
        }
        try {
          return await this.innerFactory.adopt({
            ...state,
            eventIterator: this.createObservingIterator(state.eventIterator, observer)
          });
        } catch (error3) {
          observer.finish();
          throw error3;
        }
      }
      createObserver(ctx, shellId, conversationId, toolCallId, config2) {
        if (!this.backgroundWorkRegistry || !config2) {
          return void 0;
        }
        if (config2.pattern.trim().length === 0) {
          return void 0;
        }
        const outputPath = path21.join(this.projectDir, "terminals", `${shellId}.txt`);
        try {
          return new ShellOutputNotificationObserver({
            shellId,
            outputPath,
            config: config2,
            conversationId: conversationId ?? LEGACY_LOCAL_WAKEUP_CONVERSATION_ID,
            toolCallId,
            registry: this.backgroundWorkRegistry,
            ctx
          });
        } catch (error3) {
          if (ctx !== void 0) {
            logger42.warn(ctx, "Invalid shell output notification pattern", {
              shellId,
              error: error3 instanceof Error ? error3.message : String(error3)
            });
          }
          return void 0;
        }
      }
      createObservingExecutor(coreExecutor, observer) {
        const originalExecute = coreExecutor.execute.bind(coreExecutor);
        return {
          ...coreExecutor,
          execute: async function* (ctx, args) {
            try {
              for await (const event of originalExecute(ctx, args)) {
                if (event.type === "stdout" || event.type === "stderr") {
                  observer.observe(event.data);
                } else if (event.type === "exit") {
                  observer.finish();
                }
                yield event;
              }
            } finally {
              observer.finish();
            }
          }
        };
      }
      createObservingIterator(iterator, observer) {
        const returnIterator = iterator.return?.bind(iterator);
        return {
          next: async () => {
            try {
              const result = await iterator.next();
              if (!result.done) {
                const event = result.value;
                if (event.type === "stdout" || event.type === "stderr") {
                  observer.observe(event.data);
                } else if (event.type === "exit") {
                  observer.finish();
                }
              } else {
                observer.finish();
              }
              return result;
            } catch (error3) {
              observer.finish();
              throw error3;
            }
          },
          return: async value => {
            observer.finish();
            return returnIterator ? returnIterator(value) : {
              done: true,
              value: void 0
            };
          }
        };
      }
    };
    CoreShellFactory = class {
      async spawn(executionContext, coreExecutor) {
        const abortController = new AbortController();
        const shell = new CoreBackgroundShell(executionContext.shellId, abortController);
        const eventIterator = coreExecutor.execute(executionContext.ctx, {
          command: executionContext.command,
          workingDirectory: executionContext.workingDirectory,
          signal: abortController.signal,
          toolCallId: executionContext.toolCallId,
          conversationId: executionContext.conversationId,
          requestId: executionContext.requestId,
          secretScopeId: executionContext.secretScopeId,
          sandboxPolicy: executionContext.sandboxPolicy,
          pipeStdin: executionContext.enableWriteShellStdinTool,
          showElapsedTime: true
        })[Symbol.asyncIterator]();
        try {
          for (let result = await eventIterator.next(); !result.done; result = await eventIterator.next()) {
            if (result.value.type === "stdin_ready") {
              shell.stdin = result.value.stdin;
              shell.pid = result.value.pid;
              break;
            }
          }
        } catch (error3) {
          if (error3 instanceof SandboxUnsupportedError || error3 instanceof WorkingDirectoryMissingError) {
            throw error3;
          }
        }
        runInBackground(() => consumeShellEvents(shell, eventIterator));
        return shell;
      }
      async adopt(state) {
        const shell = new CoreBackgroundShell(state.shellId, state.abortController);
        shell.stdin = state.stdin;
        shell.pid = state.pid;
        runInBackground(() => consumeShellEvents(shell, state.eventIterator));
        return shell;
      }
    };
    RUNNING_TIME_UPDATE_INTERVAL_MS = 5e3;
    RUNNING_MS_WIDTH = 9;
    TERMINAL_TASK_STATUS_WIDTH = 9;
    FileLoggingShellFactory = class {
      constructor(innerFactory, projectDir) {
        this.innerFactory = innerFactory;
        this.projectDir = projectDir;
      }
      async spawn(executionContext, coreExecutor) {
        const terminalsDir = path21.join(this.projectDir, "terminals");
        await (0, import_promises15.mkdir)(terminalsDir, {
          recursive: true
        });
        const loggingExecutor = this.createLoggingExecutor(coreExecutor, executionContext, terminalsDir);
        return this.innerFactory.spawn(executionContext, loggingExecutor);
      }
      createLoggingExecutor(coreExecutor, executionContext, terminalsDir) {
        const originalExecute = coreExecutor.execute.bind(coreExecutor);
        return {
          ...coreExecutor,
          execute: async function* (ctx, args) {
            let frontmatterHandle;
            let appendHandle;
            let stdinPatched = false;
            let headerWritten = false;
            let updateInterval;
            const startTime = Date.now();
            const startedAt = new Date(startTime).toISOString();
            let currentPid;
            let taskStatus = "running";
            let terminalFinalized = false;
            let pendingFrontmatterUpdate = Promise.resolve();
            const safeWrite = async data => {
              if (!appendHandle) {
                return;
              }
              try {
                await appendHandle.write(data);
              } catch (_error) {}
            };
            const shellId = executionContext.shellId;
            const terminalPath = path21.join(terminalsDir, `${shellId}.txt`);
            const updateFrontmatter = async () => {
              if (!frontmatterHandle) {
                return;
              }
              const runningForMs = Date.now() - startTime;
              const frontmatter = buildFrontmatter({
                pid: currentPid,
                cwd: executionContext.workingDirectory,
                command: executionContext.command,
                title: executionContext.description,
                status: taskStatus,
                startedAt,
                runningForMs
              });
              try {
                await frontmatterHandle.write(frontmatter, 0, "utf8");
              } catch (_error) {}
            };
            const queueFrontmatterUpdate = () => {
              pendingFrontmatterUpdate = pendingFrontmatterUpdate.then(updateFrontmatter).catch(() => {});
              return pendingFrontmatterUpdate;
            };
            const clearUpdateInterval = () => {
              if (updateInterval !== void 0) {
                clearInterval(updateInterval);
                updateInterval = void 0;
              }
            };
            const writeHeader = async pid => {
              if (headerWritten) {
                return;
              }
              headerWritten = true;
              currentPid = pid;
              const runningForMs = Date.now() - startTime;
              const frontmatter = buildFrontmatter({
                pid,
                cwd: executionContext.workingDirectory,
                command: executionContext.command,
                title: executionContext.description,
                status: taskStatus,
                startedAt,
                runningForMs
              });
              await (0, import_promises15.writeFile)(terminalPath, frontmatter, "utf8");
              updateInterval = setInterval(() => {
                void queueFrontmatterUpdate();
              }, RUNNING_TIME_UPDATE_INTERVAL_MS);
            };
            const ensureHandlesOpen = async () => {
              if (!frontmatterHandle) {
                frontmatterHandle = await fs12.promises.open(terminalPath, "r+");
              }
              if (!appendHandle) {
                appendHandle = await fs12.promises.open(terminalPath, "a");
              }
            };
            const finalizeTerminal = async (status, firstFooterLine) => {
              if (terminalFinalized) {
                return;
              }
              terminalFinalized = true;
              clearUpdateInterval();
              if (!headerWritten) {
                await writeHeader();
              }
              await ensureHandlesOpen();
              if (firstFooterLine !== void 0) {
                const elapsedMs2 = Date.now() - startTime;
                const footer = `
---
${firstFooterLine}
` + (args.showElapsedTime ? `elapsed_ms: ${elapsedMs2}
` : "") + `ended_at: ${new Date().toISOString()}
---
`;
                await safeWrite(footer);
              }
              taskStatus = status;
              await queueFrontmatterUpdate();
            };
            try {
              for await (const event of originalExecute(ctx, args)) {
                if (event.type === "stdout") {
                  if (!headerWritten) {
                    await writeHeader();
                    await ensureHandlesOpen();
                  }
                  await safeWrite(event.data);
                } else if (event.type === "stderr") {
                  if (!headerWritten) {
                    await writeHeader();
                    await ensureHandlesOpen();
                  }
                  await safeWrite(event.data);
                } else if (event.type === "stdin_ready" && !stdinPatched) {
                  stdinPatched = true;
                  if (!headerWritten) {
                    await writeHeader(event.pid);
                    await ensureHandlesOpen();
                  }
                  const stdin = event.stdin;
                  if (stdin && executionContext.suppressStdinLogging !== true) {
                    const logInputChunk = chunk => {
                      if (chunk === void 0 || chunk === null) {
                        return;
                      }
                      const chunkStr = typeof chunk === "string" ? chunk : import_node_buffer2.Buffer.isBuffer(chunk) ? chunk.toString() : String(chunk);
                      if (!chunkStr) {
                        return;
                      }
                      const normalizedChunk = chunkStr.endsWith("\n") ? chunkStr : `${chunkStr}
`;
                      void safeWrite(`[stdin] ${normalizedChunk}`);
                    };
                    const originalWrite = stdin.write.bind(stdin);
                    stdin.write = (chunk, encoding, callback) => {
                      logInputChunk(chunk);
                      return originalWrite(chunk, encoding, callback);
                    };
                    if (typeof stdin.end === "function") {
                      const originalEnd = stdin.end.bind(stdin);
                      stdin.end = (chunk, encoding, callback) => {
                        if (chunk !== void 0) {
                          logInputChunk(chunk);
                        }
                        return originalEnd(chunk, encoding, callback);
                      };
                    }
                  }
                } else if (event.type === "exit") {
                  await finalizeTerminal(event.aborted ? "aborted" : event.code === 0 ? "succeeded" : "failed", `exit_code: ${event.code ?? "unknown"}`);
                }
                yield event;
              }
              if (!terminalFinalized) {
                const isAborted4 = args.signal?.aborted ?? false;
                await finalizeTerminal(isAborted4 ? "aborted" : "failed");
              }
            } catch (error3) {
              const isAborted4 = args.signal?.aborted ?? false;
              const escapedError = escapeYamlString(error3 instanceof Error ? error3.message : "Unknown error");
              await finalizeTerminal(isAborted4 ? "aborted" : "failed", isAborted4 ? void 0 : `error: ${escapedError}`);
              if (!isAborted4) {
                throw error3;
              }
            } finally {
              clearUpdateInterval();
              await pendingFrontmatterUpdate;
              if (frontmatterHandle) {
                try {
                  await frontmatterHandle.close();
                } catch {}
              }
              if (appendHandle) {
                try {
                  await appendHandle.close();
                } catch {}
              }
            }
          }
        };
      }
      async adopt(state) {
        const terminalsDir = path21.join(this.projectDir, "terminals");
        await (0, import_promises15.mkdir)(terminalsDir, {
          recursive: true
        });
        const terminalPath = path21.join(terminalsDir, `${state.shellId}.txt`);
        const startTime = state.startTime;
        const startedAt = new Date(startTime).toISOString();
        let taskStatus = "running";
        const runningForMs = Date.now() - startTime;
        const frontmatter = buildFrontmatter({
          pid: state.pid,
          cwd: state.workingDirectory,
          command: state.command,
          title: state.description,
          status: taskStatus,
          startedAt,
          runningForMs
        });
        const initialContent = frontmatter + (state.initialOutput ?? "");
        await (0, import_promises15.writeFile)(terminalPath, initialContent, "utf8");
        const frontmatterHandle = await fs12.promises.open(terminalPath, "r+");
        let appendHandle;
        try {
          appendHandle = await fs12.promises.open(terminalPath, "a");
        } catch (error3) {
          await frontmatterHandle.close();
          throw error3;
        }
        let cleanedUp = false;
        let terminalFinalized = false;
        let pendingFrontmatterUpdate = Promise.resolve();
        const updateFrontmatter = async () => {
          const currentRunningForMs = Date.now() - startTime;
          const updatedFrontmatter = buildFrontmatter({
            pid: state.pid,
            cwd: state.workingDirectory,
            command: state.command,
            title: state.description,
            status: taskStatus,
            startedAt,
            runningForMs: currentRunningForMs
          });
          try {
            await frontmatterHandle.write(updatedFrontmatter, 0, "utf8");
          } catch {}
        };
        const queueFrontmatterUpdate = () => {
          pendingFrontmatterUpdate = pendingFrontmatterUpdate.then(updateFrontmatter).catch(() => {});
          return pendingFrontmatterUpdate;
        };
        let updateInterval = setInterval(() => {
          void queueFrontmatterUpdate();
        }, RUNNING_TIME_UPDATE_INTERVAL_MS);
        const clearUpdateInterval = () => {
          if (updateInterval !== void 0) {
            clearInterval(updateInterval);
            updateInterval = void 0;
          }
        };
        const cleanup = async () => {
          if (cleanedUp) {
            return;
          }
          cleanedUp = true;
          clearUpdateInterval();
          await pendingFrontmatterUpdate;
          try {
            await frontmatterHandle.close();
          } catch {}
          try {
            await appendHandle.close();
          } catch {}
        };
        const safeWrite = async data => {
          try {
            await appendHandle.write(data);
          } catch (_error) {}
        };
        const finalizeTerminal = async (status, firstFooterLine) => {
          if (terminalFinalized) {
            return;
          }
          terminalFinalized = true;
          clearUpdateInterval();
          if (firstFooterLine !== void 0) {
            const elapsedMs2 = Date.now() - startTime;
            const footer = `
---
${firstFooterLine}
` + (state.showElapsedTime ? `elapsed_ms: ${elapsedMs2}
` : "") + `ended_at: ${new Date().toISOString()}
---
`;
            await safeWrite(footer);
          }
          taskStatus = status;
          await queueFrontmatterUpdate();
        };
        const loggingIterator = {
          next: async () => {
            try {
              const result = await state.eventIterator.next();
              if (!result.done) {
                const event = result.value;
                if (event.type === "stdout") {
                  await safeWrite(event.data);
                } else if (event.type === "stderr") {
                  await safeWrite(event.data);
                } else if (event.type === "exit") {
                  await finalizeTerminal(event.aborted ? "aborted" : event.code === 0 ? "succeeded" : "failed", `exit_code: ${event.code ?? "unknown"}`);
                  await cleanup();
                }
              } else if (!terminalFinalized) {
                const isAborted4 = state.abortController.signal.aborted;
                await finalizeTerminal(isAborted4 ? "aborted" : "failed");
              }
              if (result.done) {
                await cleanup();
              }
              return result;
            } catch (error3) {
              const isAborted4 = state.abortController.signal.aborted;
              await finalizeTerminal(isAborted4 ? "aborted" : "failed");
              await cleanup();
              throw error3;
            }
          },
          return: async () => {
            if (!terminalFinalized) {
              const isAborted4 = state.abortController.signal.aborted;
              await finalizeTerminal(isAborted4 ? "aborted" : "failed");
            }
            await cleanup();
            if (state.eventIterator.return) {
              return state.eventIterator.return();
            }
            return {
              done: true,
              value: void 0
            };
          }
        };
        return this.innerFactory.adopt({
          ...state,
          eventIterator: loggingIterator
        });
      }
    };