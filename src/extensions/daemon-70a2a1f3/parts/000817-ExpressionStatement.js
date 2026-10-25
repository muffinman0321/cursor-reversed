BackgroundShellManager = class {
      constructor(factory, backgroundWorkRegistry) {
        this.factory = factory;
        this.backgroundWorkRegistry = backgroundWorkRegistry;
        this.runningShells = new Map();
        this.nextShellId = randomInitialShellId();
      }
      registerShellWork(shell, metadata) {
        const shellId = String(shell.id);
        this.backgroundWorkRegistry?.upsertWork({
          id: shellId,
          kind: "shell",
          state: "running",
          metadata: encodeBackgroundWorkMetadata(metadata),
          abort: () => {
            this.abort(shell.id);
          }
        });
      }
      clearShellWork(shellId) {
        this.backgroundWorkRegistry?.clearWork(String(shellId));
      }
      cleanupShell(shellId) {
        if (!this.runningShells.has(shellId)) {
          return;
        }
        this.runningShells.delete(shellId);
        this.clearShellWork(shellId);
      }
      enqueueShellCompletion(shellId, toolCallId, conversationId, commandTitle, completion) {
        if (!this.backgroundWorkRegistry) {
          return;
        }
        const status = completion.aborted ? "aborted" : completion.code === 0 ? "success" : "error";
        const detail = shellCompletionDetail(completion);
        const taskId = String(shellId);
        this.backgroundWorkRegistry.enqueue({
          conversationId: conversationId ?? LEGACY_LOCAL_WAKEUP_CONVERSATION_ID,
          id: taskId,
          source: "shell",
          payload: {
            taskId,
            ...(toolCallId !== void 0 ? {
              toolCallId
            } : {}),
            kind: "shell",
            status,
            title: commandTitle,
            ...(detail ? {
              detail
            } : {}),
            ...(completion.outputPath ? {
              outputPath: completion.outputPath
            } : {}),
            reason: "task_finished"
          }
        });
      }
      async spawn(executionContext, coreExecutor) {
        const shell = await this.factory.spawn(executionContext, coreExecutor);
        this.runningShells.set(shell.id, shell);
        this.registerShellWork(shell, {
          title: executionContext.description || executionContext.command,
          cwd: executionContext.workingDirectory,
          startTimeMs: Date.now()
        });
        shell.signal.addEventListener("abort", () => {
          this.cleanupShell(shell.id);
        });
        shell.onComplete?.(completion => {
          this.enqueueShellCompletion(shell.id, executionContext.toolCallId, executionContext.conversationId, executionContext.description || executionContext.command, completion);
          this.cleanupShell(shell.id);
        });
        return {
          shellId: shell.id,
          pid: shell.pid
        };
      }
      async adopt(state) {
        const shell = await this.factory.adopt(state);
        this.runningShells.set(shell.id, shell);
        this.registerShellWork(shell, {
          title: state.description || state.command,
          cwd: state.workingDirectory,
          startTimeMs: state.startTime
        });
        shell.signal.addEventListener("abort", () => {
          this.cleanupShell(shell.id);
          state.onCleanup?.();
        });
        shell.onComplete?.(completion => {
          this.enqueueShellCompletion(shell.id, state.toolCallId, void 0, state.description || state.command, completion);
          this.cleanupShell(shell.id);
          state.onCleanup?.();
        });
        return {
          shellId: shell.id,
          pid: state.pid
        };
      }
      generateShellId() {
        for (let attempts = 0; attempts <= MAX_SHELL_ID - MIN_SHELL_ID; attempts++) {
          if (this.nextShellId > MAX_SHELL_ID) {
            this.nextShellId = MIN_SHELL_ID;
          }
          const candidate = this.nextShellId;
          this.nextShellId += 1;
          if (!this.runningShells.has(candidate)) {
            return candidate;
          }
        }
        throw new Error("No available background shell id in range");
      }
      abort(shellId) {
        const shell = this.runningShells.get(shellId);
        if (shell) {
          shell.abort();
          this.runningShells.delete(shellId);
          this.clearShellWork(shellId);
          return true;
        }
        return false;
      }
      isRunning(shellId) {
        return this.runningShells.has(shellId);
      }
      dispose() {
        for (const [shellId, shell] of this.runningShells) {
          shell.dispose();
          this.clearShellWork(shellId);
        }
        this.runningShells.clear();
      }
      async writeStdin(shellId, data) {
        const shell = this.runningShells.get(shellId);
        if (!shell) {
          throw new Error("Shell not found");
        }
        if (!shell.stdin) {
          throw new Error("Shell stdin not available");
        }
        const EOT = "";
        const ESCAPED_EOT = "\\u0004";
        const eotIndex = data.indexOf(EOT);
        const effectiveEofIndex = eotIndex !== -1 ? eotIndex : data.indexOf(ESCAPED_EOT);
        if (effectiveEofIndex !== -1) {
          const beforeEof = data.substring(0, effectiveEofIndex);
          if (beforeEof.length > 0) {
            await new Promise((resolve31, reject2) => {
              shell.stdin.write(beforeEof, error3 => {
                if (error3) {
                  reject2(error3);
                } else {
                  resolve31(void 0);
                }
              });
            });
          }
          shell.stdin.end();
        } else {
          await new Promise((resolve31, reject2) => {
            shell.stdin.write(data, error3 => {
              if (error3) {
                reject2(error3);
              } else {
                resolve31(void 0);
              }
            });
          });
        }
      }
    };
    BackgroundShellEventHandlerFanout = class {
      constructor() {
        this.handlers = [];
        this.buffer = [];
        this.open = false;
        this.chain = Promise.resolve();
      }
      register(handler) {
        this.handlers.push(handler);
      }
      emit(event) {
        return this.enqueue(async () => {
          if (!this.open) {
            this.buffer.push(event);
            return;
          }
          await this.dispatch(event);
        });
      }
      openAndFlush(options2) {
        return this.enqueue(async () => {
          this.open = true;
          const pending = [...(options2?.leading ?? []), ...this.buffer.splice(0)];
          for (const event of pending) {
            await this.dispatch(event);
          }
        });
      }
      enqueue(work) {
        this.chain = this.chain.then(work, work);
        return this.chain;
      }
      async dispatch(event) {
        for (const handler of this.handlers) {
          switch (event.type) {
            case "start":
              await handler.onStart?.();
              break;
            case "stdout":
              await handler.onStdout(event.data);
              break;
            case "stderr":
              await handler.onStderr(event.data);
              break;
            case "exit":
              await handler.onExit(event.code);
              break;
            default:
              {
                const _exhaustive = event;
                void _exhaustive;
              }
          }
        }
      }
    };
    EventStreamingShellFactory = class {
      constructor(innerFactory, creationCallback, conversationIdExtractor) {
        this.innerFactory = innerFactory;
        this.creationCallback = creationCallback;
        this.conversationIdExtractor = conversationIdExtractor;
      }
      async spawn(executionContext, coreExecutor) {
        const fanout = new BackgroundShellEventHandlerFanout();
        const streamingExecutor = this.createStreamingExecutor(coreExecutor, fanout);
        const shell = await this.innerFactory.spawn(executionContext, streamingExecutor);
        const conversationId = this.conversationIdExtractor?.(executionContext.ctx);
        try {
          await this.creationCallback.onShellCreated({
            shellId: executionContext.shellId,
            command: executionContext.command,
            cwd: executionContext.workingDirectory,
            registerEventHandler: handler => {
              fanout.register(handler);
            },
            conversationId,
            abortShell: () => shell.abort(),
            description: executionContext.description,
            toolCallId: executionContext.toolCallId,
            writeStdin: data => writeStdinBytes(shell.stdin, data)
          });
          await fanout.openAndFlush();
        } catch (error3) {
          try {
            shell.dispose();
          } catch (disposeError) {
            logger42.warn(executionContext.ctx, "Failed to dispose background shell after onShellCreated failed", {
              shellId: executionContext.shellId,
              disposeError
            });
          }
          throw error3;
        }
        return shell;
      }
      createStreamingExecutor(coreExecutor, fanout) {
        const originalExecute = coreExecutor.execute.bind(coreExecutor);
        return {
          ...coreExecutor,
          execute: async function* (ctx, args) {
            await fanout.emit({
              type: "start"
            });
            try {
              for await (const event of originalExecute(ctx, args)) {
                yield event;
                if (event.type === "stdout") {
                  await fanout.emit({
                    type: "stdout",
                    data: event.data
                  });
                } else if (event.type === "stderr") {
                  await fanout.emit({
                    type: "stderr",
                    data: event.data
                  });
                } else if (event.type === "exit") {
                  await fanout.emit({
                    type: "exit",
                    code: event.code
                  });
                }
              }
            } catch (error3) {
              const isAborted4 = args.signal?.aborted ?? false;
              if (!isAborted4) {
                await fanout.emit({
                  type: "exit",
                  code: -1
                });
                throw error3;
              }
            }
          }
        };
      }
      async adopt(state) {
        const fanout = new BackgroundShellEventHandlerFanout();
        const streamingIterator = {
          next: async () => {
            const result = await state.eventIterator.next();
            if (!result.done) {
              const event = result.value;
              if (event.type === "stdout") {
                await fanout.emit({
                  type: "stdout",
                  data: event.data
                });
              } else if (event.type === "stderr") {
                await fanout.emit({
                  type: "stderr",
                  data: event.data
                });
              } else if (event.type === "exit") {
                await fanout.emit({
                  type: "exit",
                  code: event.code
                });
              }
            }
            return result;
          }
        };
        const shell = await this.innerFactory.adopt({
          ...state,
          eventIterator: streamingIterator
        });
        const conversationId = state.ctx ? this.conversationIdExtractor?.(state.ctx) : void 0;
        try {
          await this.creationCallback.onShellCreated({
            shellId: state.shellId,
            command: state.command,
            cwd: state.workingDirectory,
            registerEventHandler: handler => {
              fanout.register(handler);
            },
            conversationId,
            abortShell: () => shell.abort(),
            description: state.description,
            toolCallId: state.toolCallId,
            writeStdin: data => writeStdinBytes(shell.stdin, data)
          });
          await fanout.openAndFlush({
            leading: state.initialOutput !== void 0 && state.initialOutput.length > 0 ? [{
              type: "stdout",
              data: state.initialOutput
            }] : []
          });
        } catch (error3) {
          try {
            shell.dispose();
          } catch (disposeError) {
            if (state.ctx) {
              logger42.warn(state.ctx, "Failed to dispose background shell after onShellCreated failed", {
                shellId: state.shellId,
                disposeError
              });
            }
          }
          throw error3;
        }
        return shell;
      }
    };
    ConversationOwnerOverrideRegistry = class {
      constructor(inner, ownerConversationId) {
        this.inner = inner;
        this.ownerConversationId = ownerConversationId;
      }
      enqueue(wakeup) {
        this.inner.enqueue({
          ...wakeup,
          conversationId: this.ownerConversationId
        });
      }
      enqueueCompletion(item) {
        this.enqueue({
          conversationId: this.ownerConversationId,
          id: item.taskId,
          source: item.kind,
          payload: item
        });
      }
      pull(conversationId) {
        return this.inner.pull(conversationId);
      }
      ack(ids) {
        return this.inner.ack(ids);
      }
      nack(ids, opts) {
        this.inner.nack(ids, opts);
      }
      suppress(conversationId, id) {
        this.inner.suppress(conversationId, id);
      }
      upsertWork(record3) {
        this.inner.upsertWork(record3);
      }
      clearWork(id) {
        return this.inner.clearWork(id);
      }
      abortWork(id) {
        return this.inner.abortWork(id);
      }
      hasRunningWork(filter3) {
        return this.inner.hasRunningWork(filter3);
      }
      abortAllWork(filter3) {
        return this.inner.abortAllWork(filter3);
      }
      listWork(filter3) {
        return this.inner.listWork(filter3);
      }
      drainCompletions() {
        return this.inner.drainCompletions();
      }
      hasPendingCompletions(conversationId) {
        return this.inner.hasPendingCompletions(conversationId);
      }
      markAwaitedCompletion(taskId) {
        this.inner.suppress(this.ownerConversationId, taskId);
      }
    };
    LocalBackgroundShellExecutor = class {
      constructor(permissionsService, coreExecutor, ignoreService, projectDir, factory, backgroundWorkRegistry, wakeupOwnerConversationId) {
        this.permissionsService = permissionsService;
        this.coreExecutor = coreExecutor;
        this.ignoreService = ignoreService;
        const ownedRegistry = backgroundWorkRegistry && wakeupOwnerConversationId !== void 0 ? new ConversationOwnerOverrideRegistry(backgroundWorkRegistry, wakeupOwnerConversationId) : backgroundWorkRegistry;
        const baseShellFactory = factory ?? createBackgroundShellFactory(projectDir);
        const shellFactory = new NotifyingBackgroundShellFactory(baseShellFactory, projectDir, ownedRegistry);
        this.backgroundShellManager = new BackgroundShellManager(shellFactory, ownedRegistry);
      }
      getManager() {
        return this.backgroundShellManager;
      }
      dispose() {
        this.backgroundShellManager.dispose();
      }
      async execute(ctx, args) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource27(env_1, createSpan(ctx.withName("LocalBackgroundShellExecutor.execute")), false);
          const command = args.command;
          const policy = args.sandboxPolicy ? convertProtoToInternalPolicy(args.sandboxPolicy) : void 0;
          const workingDirectory = args.workingDirectory || (await this.coreExecutor.getCwd(args.conversationId));
          const resolvedWorkingDir = resolvePath(workingDirectory);
          const parsingResult = new ShellCommandParsingResult(analyzeShellCommand(command).structured);
          const modelShellBlockReason = getModelShellAdminCommandDenylistBlockReason({
            command,
            parsingResult,
            blockedCommands: args.adminCommandDenylist
          });
          if (modelShellBlockReason !== void 0) {
            return new BackgroundShellSpawnResult({
              result: {
                case: "rejected",
                value: new ShellRejected({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  reason: modelShellBlockReason
                })
              }
            });
          }
          let effectivePolicy = policy;
          logger42.info(ctx, "Background shell: approval gate reached", {
            toolCallId: args.toolCallId,
            skipApproval: args.skipApproval,
            hasSmartModeApproval: args.smartModeApproval !== void 0,
            hasSmartModeApprovalReason: args.smartModeApproval?.reason !== void 0,
            hasSmartModeApprovalRequestId: args.smartModeApproval?.requestId !== void 0,
            requestedPolicyType: policy?.type ?? "undefined",
            parserCommandCount: parsingResult.executableCommands.length,
            classifierCommandCount: args.classifierResult?.commands.length ?? 0,
            commandLength: command.length
          });
          if (args.skipApproval) {
            const invariantBlock = await this.permissionsService.shouldEnforceShellInvariantBlocks(ctx, {
              workingDirectory: resolvedWorkingDir,
              skipUnsafeWorkingDirectoryBlock: true,
              command,
              parsingResult,
              toolCallId: args.toolCallId
            }, policy);
            if (invariantBlock.kind === "block") {
              logger42.info(ctx, "Background shell: invariant blocked command", {
                toolCallId: args.toolCallId,
                blockReasonType: invariantBlock.reason.type,
                skipApproval: args.skipApproval
              });
              return backgroundShellSpawnBlockResult(command, resolvedWorkingDir, invariantBlock.reason);
            }
            logger42.info(ctx, "Background shell: skipped local approval", {
              toolCallId: args.toolCallId,
              requestedPolicyType: policy?.type ?? "undefined"
            });
          } else {
            const blockResult = await this.permissionsService.shouldBlockShellCommand(ctx, command, {
              workingDirectory: resolvedWorkingDir,
              timeout: 0,
              parsingResult,
              toolCallId: args.toolCallId,
              classifierResult: args.classifierResult,
              smartModeApprovalReason: args.smartModeApproval?.reason,
              smartModeApprovalRequestId: args.smartModeApproval?.requestId,
              hookApprovalRequirement: getShellHookApprovalRequirement(args)
            }, policy);
            if (blockResult.kind === "block") {
              logger42.info(ctx, "Background shell: approval gate blocked command", {
                toolCallId: args.toolCallId,
                blockReasonType: blockResult.reason.type,
                hasSmartModeApproval: args.smartModeApproval !== void 0,
                skipApproval: args.skipApproval
              });
              return backgroundShellSpawnBlockResult(command, resolvedWorkingDir, blockResult.reason);
            }
            effectivePolicy = blockResult.policy;
            logger42.info(ctx, "Background shell: approval gate allowed command", {
              toolCallId: args.toolCallId,
              skipApproval: args.skipApproval,
              effectivePolicyType: effectivePolicy.type
            });
          }
          if (isForcedShellEgressEnabled()) {
            effectivePolicy = forcedShellSandboxPolicy(command, parsingResult);
            if (effectivePolicy.type !== "insecure_none") {
              const ignoreMapping = await resolveShellSandboxIgnoreMapping(this.ignoreService);
              effectivePolicy = {
                ...effectivePolicy,
                ignoreMapping
              };
            }
          }
          try {
            const shellId = this.backgroundShellManager.generateShellId();
            const sandboxPolicyMergeSources = effectivePolicy ? {
              perRepo: effectivePolicy
            } : void 0;
            const executionContext = {
              ctx,
              command,
              workingDirectory: resolvedWorkingDir,
              toolCallId: args.toolCallId,
              conversationId: args.conversationId,
              requestId: args.requestId,
              secretScopeId: args.secretScopeId,
              sandboxPolicy: sandboxPolicyMergeSources,
              shellId,
              enableWriteShellStdinTool: args.enableWriteShellStdinTool,
              suppressStdinLogging: args.suppressStdinLogging,
              description: args.description,
              outputNotification: args.outputNotification
            };
            const spawnResult = await this.backgroundShellManager.spawn(executionContext, this.coreExecutor);
            return new BackgroundShellSpawnResult({
              result: {
                case: "success",
                value: new BackgroundShellSpawnSuccess({
                  shellId,
                  command,
                  workingDirectory: resolvedWorkingDir,
                  pid: spawnResult.pid
                })
              }
            });
          } catch (error3) {
            if (error3 instanceof SandboxUnsupportedError) {
              const policyType = effectivePolicy?.type ?? "unknown";
              logger42.debug(ctx, "Background shell: sandbox policy unsupported on this host", {
                toolCallId: args.toolCallId,
                policyType,
                reason: error3.reason
              });
              return new BackgroundShellSpawnResult({
                result: {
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
            }
            return new BackgroundShellSpawnResult({
              result: {
                case: "error",
                value: new BackgroundShellSpawnError({
                  command,
                  workingDirectory: resolvedWorkingDir,
                  error: error3 instanceof Error ? error3.message : "Unknown error"
                })
              }
            });
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources27(env_1);
        }
      }
      writeStdin(shellId, data) {
        return this.backgroundShellManager.writeStdin(shellId, data);
      }
    };