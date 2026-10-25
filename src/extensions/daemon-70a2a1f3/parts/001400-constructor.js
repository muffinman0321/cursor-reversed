constructor(options2) {
        this.options = options2;
        this.sessions = new Map();
        this.hostedChildByIdentity = new Map();
        this.mintInFlightByIdentity = new Map();
        this.backgroundRuns = new Map();
        this.backgroundPromises = new Set();
        this.interruptedBackgroundRunKeys = new Set();
        this.activeForegroundExecutions = new Map();
        this.pendingForegroundBackgroundToolCallIds = new Set();
        this.lifecycleStore = new SubagentLifecycleManager();
        this.storeMounts = new LocalSubagentStoreMountTracker({
          resolveMounter: () => (this.options.resolveLocalSubagentStoreMounter ?? getActiveLocalSubagentStoreMounter)(),
          resolveParentStoreId: (childId, args) => {
            const hostParentSessionId = this.sessions.get(childId)?.hosted?.resumedDescendant?.parentSessionId?.trim();
            if (hostParentSessionId) {
              return hostParentSessionId;
            }
            return args.parentConversationId?.trim() || this.options.parentConversationId;
          }
        });
        this.childCompletions = new SubagentChildCompletionLedger({
          isTrackedSpawner: parentId => this.sessions.has(parentId) || this.ownSessionCollectEnabled && parentId === this.options.parentConversationId
        });
        this.ownSessionCollectEnabled = false;
        this.fallbackLocalRunSlots = new LocalSubagentRunSlots();
        this.turnAbortRequestedAgentIds = new Set();
        this.localSpawnMetrics = new HostLocalSubagentSpawnMetrics(options2.metrics, () => options2.getLocalSubagentSpawnSurfaceKind?.() ?? "agent");
        this.durableInvocations = new DurableSubagentInvocationCoordinator({
          enabled: options2.subagentsAsSessions === true,
          parentSessionId: options2.parentConversationId,
          rootSessionId: options2.rootSessionId ?? options2.parentConversationId,
          ...(options2.getRootSessionId === void 0 ? {} : {
            getRootSessionId: options2.getRootSessionId
          }),
          store: options2.durableSubagentInvocations,
          ...(options2.findExistingChildSessionId === void 0 ? {} : {
            findExistingChildSessionId: options2.findExistingChildSessionId
          }),
          isValidChildSessionId: isUuid
        });
      }
      getOwnSessionChildCollectControl() {
        return {
          enableCollect: () => {
            this.ownSessionCollectEnabled = true;
          },
          collectAvailableChildCompletions: signal => this.childCompletions.collectAvailableChildCompletions(this.options.parentConversationId, signal),
          cleanup: () => {
            this.ownSessionCollectEnabled = false;
            this.childCompletions.cleanupChildCompletionState(this.options.parentConversationId);
          }
        };
      }
      tryAcquireLocalRunSlot() {
        const slots = this.options.getLocalRunSlots?.() ?? this.fallbackLocalRunSlots;
        return slots.tryAcquire(resolveMaxRunningLocalChildren(this.options.localSubagentLimits?.maxRunning, DEFAULT_LOCAL_SUBAGENT_MAX_RUNNING));
      }
      async createOrResumeSession(ctx, args) {
        const executionTarget = resolveSubagentExecutionTarget(args.environment);
        validateWatchVideoAttachments(args);
        return this.localSpawnMetrics.createOrResume(ctx, args, executionTarget === "local" && !isAwaitBackgroundMode(args), async () => {
          const forkAgentId = args.forkAgentId?.trim() ?? "";
          this.durableInvocations.clearReplayForExplicitContinuation(args);
          if (args.resumeAgentId && forkAgentId) {
            throw new Error("Cannot set both resumeAgentId and forkAgentId for the same subagent request.");
          }
          if (executionTarget === "cloud") {
            const cloudSubagentRunner = this.requireCloudSubagentRunner();
            const isInterrupt = isInterruptFollowup(args);
            if (!isInterrupt) {
              this.throwIfFollowupTargetsBusyRun(args);
            }
            const hopArgs = argsWithLearnedRoot(args, this.options);
            const cloudAgentId = await cloudSubagentRunner.createOrResumeCloudSubagent(ctx, hopArgs);
            if (isInterrupt) {
              this.detachBusyCloudRunForInterrupt(args);
            }
            if (cloudSubagentRunner.ownsCloudChildLifecycle === true) {
              this.options.emitSubagentStarted?.({
                turnId: this.options.getParentActiveTurnId?.()?.trim() || "",
                parentToolCallId: args.toolCallId.trim(),
                childSessionId: cloudAgentId,
                rootSessionId: hopArgs.rootParentConversationId?.trim() || resolveLiveRootSessionId(this.options)
              });
            }
            return cloudAgentId;
          }
          if (forkAgentId && (forkAgentId !== (args.parentConversationId?.trim() ?? "") || forkAgentId !== this.options.parentConversationId)) {
            throw new Error("Forking an existing child is not supported in headless subagents; only self-forking the running parent is supported.");
          }
          if (forkAgentId && this.options.subagentsAsSessions !== true) {
            throw new Error("Self-forking requires subagentsAsSessions in headless subagents.");
          }
          const identity = hostedChildIdentity(args);
          const mintInFlight = identity === void 0 ? void 0 : this.mintInFlightByIdentity.get(identity);
          if (mintInFlight !== void 0) {
            return await mintInFlight;
          }
          const inMemoryChildSessionId = identity === void 0 ? void 0 : this.hostedChildByIdentity.get(identity);
          const indexedReplayResumeAgentId = await this.durableInvocations.findIndexedReplayChild(args, inMemoryChildSessionId !== void 0 && this.sessions.has(inMemoryChildSessionId));
          const proposedChildSessionId = inMemoryChildSessionId ?? (0, import_node_crypto54.randomUUID)();
          const durableDisposition = await this.durableInvocations.claim({
            args,
            proposedChildSessionId,
            ...(indexedReplayResumeAgentId === void 0 ? {} : {
              indexedChildSessionId: indexedReplayResumeAgentId
            })
          });
          const claimedChildSessionId = durableDisposition?.claimedChildSessionId;
          let replayResumeAgentId = durableDisposition?.replayResumeAgentId;
          if (durableDisposition === void 0) {
            replayResumeAgentId = indexedReplayResumeAgentId;
          }
          if (replayResumeAgentId !== void 0) {
            args = new SubagentArgs({
              ...args,
              resumeAgentId: replayResumeAgentId
            });
            this.durableInvocations.rememberVerifiedReplayChild(replayResumeAgentId);
          }
          const resumeAgentId = args.resumeAgentId;
          if (resumeAgentId) {
            assertValidResumeAgentId(resumeAgentId);
          }
          if (resumeAgentId && !args.prompt) {
            return resumeAgentId;
          }
          if (replayResumeAgentId === void 0) {
            if (isInterruptFollowup(args)) {
              await this.interruptBusyLocalBackgroundRun(args);
            } else {
              this.throwIfFollowupTargetsBusyRun(args);
            }
          }
          if (resumeAgentId && this.sessions.has(resumeAgentId)) {
            const cached2 = this.sessions.get(resumeAgentId);
            if (cached2?.hosted?.resumedDescendant !== void 0) {
              await this.revalidateCachedResumedDescendant(ctx, resumeAgentId, args);
            }
            return resumeAgentId;
          }
          if (this.options.subagentsAsSessions === true) {
            const requireExistingChild = resumeAgentId !== void 0 && replayResumeAgentId === void 0 && claimedChildSessionId === void 0;
            return this.createOrResumeHostedChildSession(ctx, args, resumeAgentId, claimedChildSessionId, requireExistingChild);
          }
          const agentId = resumeAgentId ?? (0, import_node_crypto54.randomUUID)();
          const store = createAgentSessionStore(agentId);
          const transcriptWriter = this.createTranscriptWriter(agentId, store, args);
          this.sessions.set(agentId, {
            store,
            toolCallId: args.toolCallId,
            ...(transcriptWriter === void 0 ? {} : {
              transcriptWriter
            })
          });
          this.childCompletions.registerParentChildLink(agentId, args.parentConversationId);
          return agentId;
        });
      }
      createTranscriptWriter(agentId, store, args) {
        return createSubagentTranscriptWriter({
          spec: this.options.subagentTranscripts,
          conversationId: agentId,
          parentConversationId: args.parentConversationId?.trim() || this.options.parentConversationId,
          blobStore: store.getBlobStore()
        });
      }
      async createOrResumeHostedChildSession(ctx, args, resumeAgentId, claimedChildSessionId, requireExistingChild) {
        const identity = hostedChildIdentity(args);
        if (identity !== void 0) {
          const existingId = this.hostedChildByIdentity.get(identity);
          if (existingId !== void 0 && this.sessions.has(existingId)) {
            return existingId;
          }
          const inFlight = this.mintInFlightByIdentity.get(identity);
          if (inFlight !== void 0) {
            return inFlight;
          }
          const mintPromise = (async () => {
            const agentId2 = claimedChildSessionId ?? resumeAgentId ?? this.hostedChildByIdentity.get(identity) ?? (0, import_node_crypto54.randomUUID)();
            if (!this.sessions.has(agentId2)) {
              await this.mintHostedChildSession(ctx, agentId2, args, requireExistingChild);
            } else {
              this.hostedChildByIdentity.set(identity, agentId2);
            }
            return agentId2;
          })();
          this.mintInFlightByIdentity.set(identity, mintPromise);
          try {
            return await mintPromise;
          } finally {
            if (this.mintInFlightByIdentity.get(identity) === mintPromise) {
              this.mintInFlightByIdentity.delete(identity);
            }
          }
        }
        const agentId = claimedChildSessionId ?? resumeAgentId ?? (0, import_node_crypto54.randomUUID)();
        if (!this.sessions.has(agentId)) {
          await this.mintHostedChildSession(ctx, agentId, args, requireExistingChild);
        }
        return agentId;
      }
      async mintHostedChildSession(ctx, agentId, args, requireExistingChild) {
        const createChildSession = this.options.createChildSession;
        if (createChildSession === void 0) {
          throw new Error("subagentsAsSessions requires createChildSession to be configured");
        }
        const rootSessionId = resolveLiveRootSessionId(this.options);
        const parentToolCallId = args.toolCallId.trim();
        const sessionOptions = buildChildSessionOptions(this.options.childInteractionPolicy);
        const isSelfFork = (args.forkAgentId?.trim() ?? "").length > 0;
        const latestParentCheckpoint = this.options.getLatestParentCheckpoint;
        const getParentBlobStore = this.options.getParentBlobStore;
        let initialHistory;
        if (isSelfFork && latestParentCheckpoint === void 0) {
          throw new Error("Self-forking requires getLatestParentCheckpoint to be configured.");
        }
        if (isSelfFork && latestParentCheckpoint !== void 0) {
          initialHistory = latestParentCheckpoint().clone();
        }
        if (isSelfFork && getParentBlobStore === void 0) {
          throw new Error("Self-forking requires getParentBlobStore to be configured.");
        }
        const adoptVerifiedDurableChild = this.durableInvocations.takeVerifiedReplayChild(agentId);
        const child = await createChildSession(ctx, {
          sessionId: agentId,
          ...(initialHistory === void 0 ? {} : {
            initialHistory
          }),
          ...(sessionOptions === void 0 ? {} : {
            sessionOptions
          })
        }, {
          parent: {
            parentSessionId: this.options.parentConversationId,
            parentToolCallId,
            rootSessionId
          },
          ...(adoptVerifiedDurableChild ? {
            adoptVerifiedDurableChild: true
          } : {}),
          ...(requireExistingChild ? {
            requireExistingChild: true
          } : {})
        }, isSelfFork ? getParentBlobStore?.() : void 0);
        const interactionPolicy = resolveSubagentInteractionPolicy(child.interactionPolicy ?? this.options.childInteractionPolicy);
        const resumedDescendant = child.resumedDescendant;
        let transcriptWriter = child.transcriptWriter;
        if (transcriptWriter === void 0 && resumedDescendant === void 0) {
          transcriptWriter = this.createTranscriptWriter(agentId, child.store, args);
        }
        if (transcriptWriter === void 0 && resumedDescendant !== void 0) {
          transcriptWriter = createSubagentTranscriptWriter({
            spec: this.options.subagentTranscripts,
            conversationId: agentId,
            parentConversationId: resumedDescendant.parentSessionId,
            blobStore: child.store.getBlobStore()
          });
        }
        this.sessions.set(agentId, {
          store: child.store,
          toolCallId: args.toolCallId,
          hosted: {
            interactionListener: child.interactionListener,
            appendConversationState: child.appendConversationState,
            beginBlobReadSummary: child.beginBlobReadSummary,
            appendTurnStarted: child.appendTurnStarted,
            appendTurnCompleted: child.appendTurnCompleted,
            appendTurnSettledByError: child.appendTurnSettledByError,
            appendTurnCancelled: child.appendTurnCancelled,
            appendTurnInteractionsSuperseded: child.appendTurnInteractionsSuperseded,
            setActiveTurnId: child.setActiveTurnId,
            interactionPolicy,
            subagentExecutor: child.subagentExecutor,
            subagentAwaitExecutor: child.subagentAwaitExecutor,
            forceBackgroundSubagentExecutor: child.forceBackgroundSubagentExecutor,
            subagentCollectControl: child.subagentCollectControl,
            ...(resumedDescendant === void 0 ? {} : {
              resumedDescendant
            }),
            ...(child.tryClaimHostedTaskRun === void 0 ? {} : {
              tryClaimHostedTaskRun: child.tryClaimHostedTaskRun,
              isHostedTaskRunClaimed: child.isHostedTaskRunClaimed,
              abortHostedTaskRunClaim: child.abortHostedTaskRunClaim,
              setHostedTaskRunPhase: child.setHostedTaskRunPhase
            }),
            ...(child.readHostedTaskSettings === void 0 ? {} : {
              readHostedTaskSettings: child.readHostedTaskSettings,
              recordHostedTaskSettings: child.recordHostedTaskSettings
            }),
            ...(child.surfaceInteraction === void 0 ? {} : {
              surfaceInteraction: child.surfaceInteraction
            }),
            ...(child.surfaceHostQuestion === void 0 ? {} : {
              surfaceHostQuestion: child.surfaceHostQuestion
            })
          },
          ...(transcriptWriter === void 0 ? {} : {
            transcriptWriter
          })
        });
        this.childCompletions.registerParentChildLink(agentId, args.parentConversationId);
        const identity = hostedChildIdentity(args);
        if (identity !== void 0) {
          this.hostedChildByIdentity.set(identity, agentId);
        }
        if (resumedDescendant !== void 0) {
          return;
        }
        this.options.emitSubagentStarted?.({
          turnId: this.options.getParentActiveTurnId?.()?.trim() || "",
          parentToolCallId,
          childSessionId: agentId,
          rootSessionId
        });
      }
      async runSession(ctx, agentId, args, options2) {
        return this.localSpawnMetrics.run(ctx, args, () => this.durableInvocations.runOnce(args, () => this.runSessionOnce(ctx, agentId, args, options2)));
      }
      async runSessionOnce(ctx, agentId, args, _options) {
        validateWatchVideoAttachments(args);
        const executionTarget = resolveSubagentExecutionTarget(args.environment);
        if (executionTarget === "local" && isAwaitBackgroundMode(args)) {
          return awaitBackgroundRun(this, args.resumeAgentId, ctx);
        }
        if (executionTarget === "local") {
          const durableOutcome = this.durableInvocations.completedOutcome({
            parentToolCallId: args.toolCallId,
            childSessionId: agentId
          });
          if (durableOutcome !== void 0) {
            return durableOutcome;
          }
        }
        let abortClaimedRun = () => {};
        let markReplacedRun = () => {};
        const attachReplacedDecision = entry => {
          markReplacedRun = replacementClaimed => {
            entry.replacementClaimed = replacementClaimed;
            void replacementClaimed.then(claimed => {
              if (claimed) {
                this.markReplacedBackgroundRun(agentId, entry);
              }
            });
          };
        };
        let executeRun;
        if (executionTarget === "cloud") {
          const cloudSubagentRunner = this.requireCloudSubagentRunner();
          executeRun = runCtx2 => cloudSubagentRunner.runCloudSubagent(runCtx2, agentId, argsWithLearnedRoot(args, this.options));
        } else {
          const session = this.sessions.get(agentId);
          if (!session) {
            return {
              status: "error",
              error: `Subagent session not found: ${agentId}`
            };
          }
          const resumedDescendant = session.hosted?.resumedDescendant;
          if (resumedDescendant !== void 0 && hasSubagentPrompt(args.prompt)) {
            const recorded = session.hosted?.readHostedTaskSettings?.();
            if (recorded === void 0) {
              this.removeCollectLinkUnlessBackgroundRun(agentId);
              return {
                status: "error",
                error: unknownDescendantSettingsError(agentId)
              };
            }
            args = new SubagentArgs({
              ...args,
              subagentType: recorded.subagentType,
              modelId: recorded.modelId,
              modelParameters: [...recorded.modelParameters],
              readonly: recorded.readonly || args.readonly
            });
          }
          let releaseClaim;
          const tryClaimHostedTaskRun = session.hosted?.tryClaimHostedTaskRun;
          let replacementClaimed;
          let releaseLocalRunSlot;
          try {
            if (hasSubagentPrompt(args.prompt) && tryClaimHostedTaskRun !== void 0) {
              const abortHostedTaskRunClaim = session.hosted?.abortHostedTaskRunClaim;
              if (isInterruptFollowup(args) && session.hosted?.isHostedTaskRunClaimed?.() === true && abortHostedTaskRunClaim !== void 0) {
                if (!ctx.signal.aborted) {
                  replacementClaimed = Promise.withResolvers();
                  await raceAgainstAbort(abortHostedTaskRunClaim(replacementClaimed.promise), ctx.signal);
                }
                if (ctx.signal.aborted) {
                  this.removeCollectLinkUnlessBackgroundRun(agentId);
                  return {
                    status: "aborted",
                    error: "Subagent was aborted"
                  };
                }
              }
              releaseClaim = tryClaimHostedTaskRun(options2 => {
                if (options2?.replacementClaimed !== void 0) {
                  markReplacedRun(options2.replacementClaimed);
                }
                abortClaimedRun();
              });
              if (releaseClaim === void 0) {
                this.removeCollectLinkUnlessBackgroundRun(agentId);
                return {
                  status: "error",
                  error: RUNNING_SUBAGENT_FOLLOWUP_ERROR
                };
              }
              if (resumedDescendant === void 0) {
                session.hosted?.recordHostedTaskSettings?.({
                  subagentType: args.subagentType,
                  readonly: args.readonly,
                  modelId: args.modelId,
                  modelParameters: args.modelParameters
                });
              }
            }
            if (hasSubagentPrompt(args.prompt)) {
              releaseLocalRunSlot = this.tryAcquireLocalRunSlot();
              if (releaseLocalRunSlot === void 0) {
                releaseClaim?.();
                return {
                  status: "error",
                  error: buildLocalSubagentLimitError({
                    maxRunning: resolveMaxRunningLocalChildren(this.options.localSubagentLimits?.maxRunning, DEFAULT_LOCAL_SUBAGENT_MAX_RUNNING)
                  })
                };
              }
            }
            replacementClaimed?.resolve(true);
          } finally {
            replacementClaimed?.resolve(false);
          }
          const releaseSlot = releaseLocalRunSlot;
          executeRun = async runCtx2 => {
            try {
              const parentMaxMode = this.options.getParentEffectiveMaxMode?.(args.parentConversationId?.trim() || this.options.parentConversationId);
              return await this.executeSubagent(runCtx2, agentId, args, {
                ...session,
                parentMaxMode
              });
            } catch (error3) {
              if (runCtx2.signal.aborted) {
                return {
                  status: "aborted",
                  error: "Subagent was aborted"
                };
              }
              return {
                status: "error",
                error: error3 instanceof Error ? error3.message : String(error3)
              };
            } finally {
              releaseSlot?.();
              releaseClaim?.();
            }
          };
        }
        if (args.runInBackground) {
          const [backgroundCtx, abortBackground] = ctx.withDetached().withCancel();
          abortClaimedRun = abortBackground;
          const backgroundRun = this.registerBackgroundRun(agentId, executeRun(backgroundCtx), args, abortBackground);
          attachReplacedDecision(backgroundRun);
          const transcriptPath = await this.ensureBackgroundTranscriptPath(ctx, agentId);
          backgroundRun.transcriptPath = transcriptPath;
          const outcome = {
            status: "background",
            backgroundReason: SubagentBackgroundReason.AGENT_REQUEST,
            ...(transcriptPath === void 0 ? {} : {
              transcriptPath
            }),
            toolCallCount: 0
          };
          await this.durableInvocations.markCompleted(args, agentId, outcome);
          return outcome;
        }
        const [runCtx, cancelRun] = ctx.withDetached().withCancel();
        abortClaimedRun = cancelRun;
        let backgroundRequested = false;
        const forwardAbort = () => {
          if (!backgroundRequested) {
            cancelRun();
          }
        };
        ctx.signal.addEventListener("abort", forwardAbort, {
          once: true
        });
        if (ctx.signal.aborted) {
          forwardAbort();
        }
        const runPromise = executeRun(runCtx);
        const backgroundRequest = Promise.withResolvers();
        const toolCallId = args.toolCallId.trim();
        const cancelBubbledOnBackground = () => {
          this.options.cancelBubbledInteractionToParent?.({
            childSessionId: agentId,
            parentToolCallId: toolCallId
          }, "Subagent force-backgrounded; cancelling pending bubbled interaction");
        };
        const foregroundExecution = {
          requestBackground: () => {
            if (backgroundRequested) {
              return true;
            }
            backgroundRequested = true;
            cancelBubbledOnBackground();
            ctx.signal.removeEventListener("abort", forwardAbort);
            backgroundRequest.resolve();
            return true;
          }
        };
        if (toolCallId) {
          this.activeForegroundExecutions.set(toolCallId, foregroundExecution);
        }
        this.activeForegroundExecutions.set(agentId, foregroundExecution);
        const hadPendingToolCallId = toolCallId ? this.pendingForegroundBackgroundToolCallIds.delete(toolCallId) : false;
        const hadPendingAgentId = this.pendingForegroundBackgroundToolCallIds.delete(agentId);
        if (hadPendingToolCallId || hadPendingAgentId) {
          foregroundExecution.requestBackground();
        }
        try {
          const result = await Promise.race([runPromise.then(outcome => ({
            case: "completed",
            outcome
          })), backgroundRequest.promise.then(() => ({
            case: "backgrounded"
          }))]);
          if (result.case === "backgrounded") {
            cancelBubbledOnBackground();
            const backgroundRun = !runCtx.signal.aborted && !this.turnAbortRequestedAgentIds.has(agentId) ? this.registerBackgroundRun(agentId, runPromise, args, cancelRun) : void 0;
            if (backgroundRun !== void 0) {
              attachReplacedDecision(backgroundRun);
            }
            if (backgroundRun === void 0 && !this.isBackgroundRunBusy(agentId)) {
              this.childCompletions.removeParentChildLink(agentId);
            }
            const transcriptPath = await this.ensureBackgroundTranscriptPath(ctx, agentId);
            if (backgroundRun !== void 0) {
              backgroundRun.transcriptPath = transcriptPath;
            }
            const outcome = {
              status: "background",
              backgroundReason: SubagentBackgroundReason.USER_REQUEST,
              ...(transcriptPath === void 0 ? {} : {
                transcriptPath
              }),
              toolCallCount: 0
            };
            await this.durableInvocations.markCompleted(args, agentId, outcome);
            return outcome;
          }
          if (!this.isBackgroundRunBusy(agentId)) {
            this.childCompletions.removeParentChildLink(agentId);
          }
          await this.durableInvocations.markCompleted(args, agentId, result.outcome);
          return result.outcome;
        } finally {
          if (toolCallId && this.activeForegroundExecutions.get(toolCallId) === foregroundExecution) {
            this.activeForegroundExecutions.delete(toolCallId);
          }
          if (this.activeForegroundExecutions.get(agentId) === foregroundExecution) {
            this.activeForegroundExecutions.delete(agentId);
          }
          if (!backgroundRequested) {
            ctx.signal.removeEventListener("abort", forwardAbort);
          }
        }
      }
      async ensureBackgroundTranscriptPath(ctx, agentId) {
        return this.sessions.get(agentId)?.transcriptWriter?.ensureTranscriptFile(ctx);
      }
      releaseSession(agentId) {
        this.lifecycleStore.release(agentId);
        if (this.isBackgroundRunBusy(agentId)) {
          this.childCompletions.deferCleanup(agentId);
          return;
        }
        this.childCompletions.cleanupChildCompletionState(agentId);
        this.sessions.get(agentId)?.hosted?.subagentCollectControl?.cleanup();
        const session = this.sessions.get(agentId);
        if (session?.hosted !== void 0) {
          return;
        }
        this.sessions.delete(agentId);
      }
      async forceBackgroundByToolCallId(toolCallId) {
        const id = toolCallId.trim();
        if (!id) {
          return new ForceBackgroundSubagentResult({
            status: ForceBackgroundSubagentStatus.NOT_FOUND
          });
        }
        const execution = this.activeForegroundExecutions.get(id);
        let status;
        if (execution) {
          status = execution.requestBackground() ? ForceBackgroundSubagentStatus.ACCEPTED : ForceBackgroundSubagentStatus.NOT_FOUND;
        } else {
          if (this.pendingForegroundBackgroundToolCallIds.size >= MAX_PENDING_FOREGROUND_BACKGROUND_TOOL_CALL_IDS) {
            const oldest = this.pendingForegroundBackgroundToolCallIds.values().next().value;
            if (oldest !== void 0) {
              this.pendingForegroundBackgroundToolCallIds.delete(oldest);
            }
          }
          this.pendingForegroundBackgroundToolCallIds.add(id);
          status = ForceBackgroundSubagentStatus.ACCEPTED;
        }
        return new ForceBackgroundSubagentResult({
          status
        });
      }
      isBackgroundRunBusy(agentId) {
        return this.lifecycleStore.isBusy(agentId) || this.backgroundRuns.has(agentId);
      }
      isHostedTaskRunClaimed(agentId) {
        return this.sessions.get(agentId)?.hosted?.isHostedTaskRunClaimed?.() === true;
      }
      getTrackedBackgroundRun(agentId) {
        return this.backgroundRuns.get(agentId);
      }
      throwIfFollowupTargetsBusyRun(args) {
        if (isFollowupToExistingChild(args) && (this.isBackgroundRunBusy(args.resumeAgentId) || this.isHostedTaskRunClaimed(args.resumeAgentId))) {
          throw new Error(RUNNING_SUBAGENT_FOLLOWUP_ERROR);
        }
      }
      async interruptBusyLocalBackgroundRun(args) {
        const agentId = args.resumeAgentId;
        const entry = agentId ? this.backgroundRuns.get(agentId) : void 0;
        if (!agentId || entry === void 0) {
          if (isFollowupToExistingChild(args) && this.isBackgroundRunBusy(args.resumeAgentId)) {
            throw new Error(RUNNING_SUBAGENT_FOLLOWUP_ERROR);
          }
          return;
        }
        this.interruptedBackgroundRunKeys.add(backgroundRunKey(agentId, entry.runId));
        this.lifecycleStore.abort(agentId);
        await entry.promise;
      }
      markReplacedBackgroundRun(agentId, entry) {
        this.interruptedBackgroundRunKeys.add(backgroundRunKey(agentId, entry.runId));
        this.childCompletions.releaseLinkedChild(agentId);
      }
      detachBusyCloudRunForInterrupt(args) {
        const agentId = args.resumeAgentId;
        const entry = agentId ? this.backgroundRuns.get(agentId) : void 0;
        if (!agentId || entry === void 0) {
          return;
        }
        this.backgroundRuns.delete(agentId);
        this.lifecycleStore.finishRun(agentId, entry.runId);
      }
      requireCloudSubagentRunner() {
        if (this.options.getParentToolRestriction?.() !== void 0) {
          throw new Error("A turn that restricts its tools cannot start a cloud subagent.");
        }
        const unavailableReason = this.options.cloudSubagentsUnavailableReason?.();
        if (unavailableReason !== void 0) {
          throw new Error(unavailableReason);
        }
        if (this.options.cloudSubagentRunner === void 0) {
          throw new Error("Cloud subagent runner is not available.");
        }
        return this.options.cloudSubagentRunner;
      }
      registerBackgroundRun(agentId, promise, args, abort) {
        const title = getBackgroundTitle(args, agentId);
        const hostOwnsWakeup = resolveSubagentExecutionTarget(args.environment) !== "cloud";
        const runId = this.lifecycleStore.startRun(agentId, {
          abort
        });
        const trackedPromise = promise.catch(error3 => ({
          status: "error",
          error: error3 instanceof Error ? error3.message : String(error3)
        }));
        const entry = {
          runId,
          promise: trackedPromise
        };
        this.backgroundRuns.set(agentId, entry);
        this.backgroundPromises.add(trackedPromise);
        if (hostOwnsWakeup) {
          this.childCompletions.registerParentChildLink(agentId, args.parentConversationId);
          this.options.backgroundWorkRegistry.upsertWork({
            id: agentId,
            kind: "subagent",
            state: "running",
            ownerId: this.options.parentConversationId,
            abort,
            metadata: encodeBackgroundWorkMetadata({
              title,
              startTimeMs: Date.now()
            })
          });
        }
        void trackedPromise.then(async outcome => {
          const replacementClaimed = entry.replacementClaimed;
          if (replacementClaimed !== void 0) {
            await replacementClaimed;
          }
          this.lifecycleStore.finishRun(agentId, runId);
          const wasInterrupted = this.interruptedBackgroundRunKeys.delete(backgroundRunKey(agentId, runId));
          const current = this.backgroundRuns.get(agentId);
          if (current?.runId === runId) {
            this.backgroundRuns.delete(agentId);
            if (hostOwnsWakeup) {
              if (!wasInterrupted) {
                const deliveredToSpawningSubagent = this.childCompletions.enqueueChildCompletion(agentId, outcome);
                if (!deliveredToSpawningSubagent) {
                  this.options.backgroundWorkRegistry.enqueue({
                    conversationId: this.options.parentConversationId,
                    id: agentId,
                    source: "subagent",
                    payload: {
                      taskId: agentId,
                      toolCallId: args.toolCallId || void 0,
                      kind: "subagent",
                      status: toCompletionStatus(outcome),
                      title,
                      detail: getCompletionDetail(outcome),
                      reason: "task_finished"
                    }
                  });
                }
              }
              this.options.backgroundWorkRegistry.clearWork(agentId);
            }
            this.maybeCleanupReleasedChildCompletionState(agentId);
          }
          return outcome;
        }).finally(() => this.backgroundPromises.delete(trackedPromise));
        return entry;
      }
      async executeSubagent(ctx, agentId, args, session) {
        if (!hasSubagentPrompt(args.prompt)) {
          return {
            status: "completed",
            toolCallCount: 0
          };
        }
        await this.localSpawnMetrics.recordStoreInheritance(ctx, args, () => this.storeMounts.applyForRun(ctx, agentId, args));
        try {
          const dispatchArgs = await resolveDispatchArgs(ctx, args, {
            ...this.options,
            rootSessionId: resolveLiveRootSessionId(this.options)
          });
          if (dispatchArgs.continuationConfig) {
            return await executeSubagentWithContinuation(ctx, agentId, dispatchArgs, dispatchArgs.continuationConfig, {
              runTurn: (turnCtx, turnArgs) => this.executeSubagentTurn(turnCtx, agentId, turnArgs, session),
              collectAvailableChildCompletions: signal => this.childCompletions.collectAvailableChildCompletions(agentId, signal),
              ...(session.hosted?.subagentCollectControl === void 0 ? {} : {
                hostedCollectControl: session.hosted.subagentCollectControl
              })
            });
          }
          return await this.executeSubagentTurn(ctx, agentId, dispatchArgs, session);
        } finally {
          session.hosted?.setHostedTaskRunPhase?.("finishing");
          await this.storeMounts.clearAfterRun(ctx, agentId);
        }
      }