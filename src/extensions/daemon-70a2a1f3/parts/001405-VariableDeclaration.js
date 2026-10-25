var init_local_loop_agent_client = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-agent-client.js"() {
    "use strict";

    init_dist33();
    init_dist9();
    init_dist7();
    init_server();
    init_dist5();
    init_dist18();
    init_dist2();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_requested_model_pb();
    init_privacy_mode_pb();
    init_agent_v1();
    init_request_context_from_action();
    init_local_loop_agent_event_tracker();
    init_local_loop_attempt_context();
    init_local_loop_attempt_release();
    init_local_loop_attempt_stall_error();
    init_local_loop_injection_lifecycle();
    init_local_loop_request_context_preparation();
    init_local_loop_turn_telemetry();
    init_local_loop_smart_mode_classifier();
    init_local_loop_summarization();
    init_local_loop_telemetry_blob_store();
    init_root_prompt_blob_cache();
    init_local_loop_memory_telemetry();
    MAX_BUFFERED_CONVERSATION_ACTIONS = 32;
    logger140 = createLogger("@anysphere/agent-host:local-loop-agent-client");
    agentEventTrackerUnboundCount = createCounter("agent_host.local_loop.agent_event_tracker_unbound", {
      description: "Local loop attempts whose AgentEventTracker had no destination and were not allowlisted; every product event of the attempt was dropped",
      labelNames: ["reason"]
    });
    LocalLoopAgentClient = class {
      constructor(options2) {
        this.options = options2;
        this.pendingGenerationOwners = new WeakMap();
        this.rootPromptBlobs = new RootPromptBlobCache();
        this.orphanedSummaryHoldTimeoutMs = options2.orphanedSummaryHoldTimeoutMs ?? LOCAL_LOOP_ORPHANED_SUMMARY_HOLD_MS;
        this.pendingSummaries = createInMemoryPendingSummaryStore({
          detachedGenerationTimeoutMs: this.orphanedSummaryHoldTimeoutMs
        });
        const rootPromptBlobs = this.rootPromptBlobs;
        this.memory = new LocalLoopMemoryTelemetry({
          ...options2.memoryTelemetry,
          blobCacheBytes: () => rootPromptBlobs.size
        });
      }
      pendingSummaryStoreFor(attemptOwner) {
        const base = this.pendingSummaries;
        return {
          ...base,
          trackPendingGeneration: generation => {
            this.pendingGenerationOwners.set(generation.promiseInfo, attemptOwner);
            base.trackPendingGeneration?.(generation);
          }
        };
      }
      orphanedGenerationOf(conversationId, attemptOwner) {
        const generation = this.pendingSummaries.peekPendingGeneration(conversationId);
        if (generation === void 0 || this.pendingGenerationOwners.get(generation.promiseInfo) !== attemptOwner) {
          return void 0;
        }
        return generation;
      }
      bindAgentEvents(attemptCtx, session, bind, info2) {
        const policy = this.options.agentEvents;
        const sink = session.attempt?.agentEvents;
        let violation;
        if (hasDefaultAgentEventTracker(attemptCtx)) {
          violation = "tracker_replaced";
        } else if ("source" in policy && sink === void 0) {
          violation = "sink_missing";
        }
        bind(sink);
        if ("unbound" in policy) {
          logger140.debug(attemptCtx, "Local loop agent events unbound by policy", {
            requestId: info2.requestId,
            attemptRequestId: info2.attemptRequestId,
            reason: policy.unbound.reason
          });
        }
        if (violation === void 0) {
          return;
        }
        const message = violation === "tracker_replaced" ? "Local loop attempt context lost its AgentEventTracker binding; product analytics for this attempt are dropped" : "Local loop attempt handle carries no agent event sink and the client is not allowlisted; product analytics for this attempt are dropped";
        if (info2.isRunningInTest) {
          throw new Error(`${message} (${violation})`);
        }
        agentEventTrackerUnboundCount.increment(attemptCtx, 1, {
          reason: violation
        });
        logger140.error(attemptCtx, message, {
          requestId: info2.requestId,
          attemptRequestId: info2.attemptRequestId,
          violation
        });
      }
      async run(ctx, conversationState, action, modelDetails, interactionListener, resources, blobStore, conversationActionManager, checkpointHandler, mcpTools, runOptions) {
        const requestId = runOptions.generationUUID ?? crypto.randomUUID();
        const requestedModel = resolveRequestedModel(modelDetails, runOptions);
        const modelId = requestedModel.modelId;
        const privacyMode = this.resolvePrivacyMode(ctx, requestId);
        const turnLabeling = this.createTurnLabeling({
          ctx,
          requestId,
          conversationId: runOptions.conversationId,
          conversationState,
          blobStore
        });
        const previousRequestId = extractPreviousRequestId(ctx, blobStore, conversationState.turns);
        const ttftBreakdownEmitter = createLocalLoopTtftBreakdownEmitter({
          ctx,
          requestId,
          onTtftBreakdown: runOptions.onTtftBreakdown
        });
        const redactedInteractionListener = toRedactedInteractionListener(withAllocatedQueryIds(ttftBreakdownEmitter.wrapListener(interactionListener), new InteractionQueryIdAllocator(runOptions.nextInteractionQueryId)), privacyMode);
        const [runCtx, cancelRun] = ctx.withCancel();
        const injectionLifecycle = new LocalLoopInjectionLifecycleRelay(requestId);
        const conversationActionReceiver = new RemoteConversationActionManager(runCtx, new BoundedConversationActionMailbox(MAX_BUFFERED_CONVERSATION_ACTIONS), () => cancelRun("cancel_action"), {
          contextInjection: {
            activeRunId: requestId,
            onInjectionStateChange: (injectionId, state) => {
              injectionLifecycle.record(injectionId, state);
              void redactedInteractionListener.sendUpdate(ctx, RedactedUpdates.contextInjectionState(privacyMode, injectionId, state)).catch(error3 => {
                logger140.warn(ctx, "Failed to send context injection state update", {
                  requestId,
                  injectionId,
                  error: error3
                });
              });
            }
          }
        });
        void conversationActionManager.run(runCtx, {
          write: async action2 => {
            conversationActionReceiver.push(toRedactedConversationAction(action2, privacyMode));
          }
        }).catch(error3 => {
          logger140.warn(ctx, "Conversation action pump ended with an error", {
            requestId,
            error: error3
          });
        });
        const onManagerAbort = () => {
          conversationActionReceiver.endRun();
          cancelRun(conversationActionManager.signal.reason);
        };
        if (conversationActionManager.signal.aborted) {
          onManagerAbort();
        } else {
          conversationActionManager.signal.addEventListener("abort", onManagerAbort, {
            once: true
          });
        }
        let runStatus = "success";
        let finalState;
        const telemetryBlobStore = this.options.conversationBlobUploader !== void 0 && privacyMode === PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED && runOptions.conversationId !== "" ? new LocalLoopTelemetryBlobStore({
          conversationId: runOptions.conversationId,
          uploader: this.options.conversationBlobUploader
        }) : void 0;
        const cachedBlobStore = this.rootPromptBlobs.wrap(blobStore);
        const turnBlobStore = telemetryBlobStore === void 0 ? cachedBlobStore : new WritethroughBlobStore(cachedBlobStore, telemetryBlobStore);
        let attemptTransport = {};
        const turnFailureHold = new LocalLoopTurnFailureHold(runCtx.get(localLoopRunFailureSinkKey));
        const attemptRelease = new LocalLoopAttemptRelease(runCtx);
        let attemptMemory;
        try {
          await runTurnWithRetries({
            ctx: runCtx,
            state: conversationState,
            action,
            checkpointHandler,
            runOptions,
            requestId: runOptions.firstAttemptRequestId ?? requestId,
            originalRequestId: requestId,
            loop: "local_loop",
            ...(this.options.retryLogging === "delegated" ? {} : {
              logging: {
                tag: this.options.retryLogging?.tag ?? "local_loop_agent_retries",
                diagnostics: error3 => ({
                  ...localLoopRetryDiagnostics(error3),
                  ...attemptTransport
                })
              }
            }),
            cancellation: {
              shortCircuit: () => runCtx.canceled,
              toCancelledError: (error3, currentRequestId) => toCancelledError(error3, currentRequestId)
            },
            hooks: {
              beginAttempt: () => {
                attemptTransport = {};
              },
              runAttempt: async attemptInput => {
                turnFailureHold.dropHeld();
                await attemptRelease.release(LOCAL_LOOP_TURN_NOT_COMPLETED);
                attemptMemory = void 0;
                ttftBreakdownEmitter.beginAttempt(attemptInput.attempt);
                try {
                  runOptions.onNetworkPhaseStart?.();
                } catch (error3) {
                  logger140.warn(runCtx, "onNetworkPhaseStart callback failed", {
                    requestId,
                    error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
                  });
                }
                const agentEventForwarder = createForwardingAgentEventTracker();
                const baseAttemptCtx = withoutLocalLoopRunFailureSink(createLocalLoopAttemptContext(runCtx, runOptions, requestedModel, attemptInput.attemptRequestId)).with(agentEventTrackerKey, agentEventForwarder.tracker).with(turnFailureTelemetrySinkKey, turnFailureHold.sink);
                const attemptRunOptions = {
                  ...runOptions,
                  onHeader: headers => {
                    const transportMode = headers.get(AGENT_TRANSPORT_MODE_RESPONSE_HEADER);
                    if (transportMode !== null) {
                      attemptTransport = {
                        transportMode
                      };
                    }
                    runOptions.onHeader?.(headers);
                  }
                };
                const attemptAbort = new AbortController();
                const forwardRunAbort = () => attemptAbort.abort(runCtx.signal.reason);
                if (runCtx.signal.aborted) {
                  forwardRunAbort();
                } else {
                  runCtx.signal.addEventListener("abort", forwardRunAbort, {
                    once: true
                  });
                }
                const promptSessionInput = {
                  requestedModel,
                  runOptions: attemptRunOptions,
                  attempt: attemptInput.attempt,
                  attemptRequestId: attemptInput.attemptRequestId,
                  originalRequestId: requestId,
                  conversationState: attemptInput.state,
                  action: attemptInput.action,
                  previousRequestId: await previousRequestId,
                  signal: attemptAbort.signal,
                  ctx: baseAttemptCtx,
                  onFirstInvocationStart: () => ttftBreakdownEmitter.markFirstInvocationStart()
                };
                const preparedAttemptCtx = this.options.prepareAttemptContext?.(baseAttemptCtx, promptSessionInput) ?? baseAttemptCtx;
                const attemptCtx = this.memory.instrumentAttemptContext(preparedAttemptCtx);
                const session = await this.options.createPromptSession({
                  ...promptSessionInput,
                  ctx: attemptCtx
                });
                const memoryRecord = this.memory.beginAttempt(attemptCtx);
                attemptMemory = memoryRecord;
                attemptRelease.hold(memoryRecord?.releasingWith(session.attempt) ?? session.attempt);
                this.bindAgentEvents(attemptCtx, session, sink => {
                  agentEventForwarder.bind(sink, attemptCtx);
                  injectionLifecycle.attach(agentEventForwarder);
                }, {
                  requestId,
                  attemptRequestId: attemptInput.attemptRequestId,
                  isRunningInTest: runOptions.isRunningInTest === true
                });
                attemptInput.notifyConnected();
                if (telemetryBlobStore !== void 0) {
                  telemetryBlobStore.setAttemptRequestId(attemptInput.attemptRequestId);
                  telemetryBlobStore.decide(attemptCtx, session.attempt?.kvBlobTelemetryEnabled === true);
                }
                const attemptListener = {
                  ...redactedInteractionListener,
                  sendUpdate: (updateCtx, update) => {
                    if (isModelOutputInteractionUpdate(update)) {
                      attemptInput.notifyApplicationProgress();
                    }
                    return redactedInteractionListener.sendUpdate(updateCtx, update);
                  }
                };
                const labeledCtx = withLocalLoopModelLabels(attemptCtx, {
                  ...session.attempt?.metricLabels,
                  transport_mode: attemptTransport.transportMode ?? TRANSPORT_MODE_UNKNOWN
                });
                const admittedCtx = memoryRecord?.withRestoreRecorder(labeledCtx) ?? labeledCtx;
                const built = await this.options.createAgentConfig({
                  modelId,
                  originalRequestId: requestId,
                  modelDetails,
                  requestedModel,
                  resolvedModel: session.attempt?.resolvedModel,
                  resolvedModelMetadata: session.attempt?.resolvedModelMetadata,
                  nonFileRules: session.attempt?.nonFileRules,
                  conversationState: attemptInput.state,
                  action: attemptInput.action,
                  runOptions,
                  projectFolder: runOptions.projectFolder,
                  resolveCustomSubagentModels: session.attempt?.resolveCustomSubagentModels,
                  agentEventsRecorded: session.attempt?.agentEvents !== void 0 && session.attempt.agentEventsAccepted === true,
                  ctx: admittedCtx
                });
                const builtConfig = built.config;
                const backgroundSummarizationProps = session.attempt?.backgroundSummarizationProps;
                const unmarkedSelfSummarySession = session.selfSummaryPromptSession;
                const selfSummaryToolSession = unmarkedSelfSummarySession === void 0 ? session.promptToolSession : {
                  getExecutor: state => new SimplePromptToolExecutor(unmarkedSelfSummarySession.getExecutor(state))
                };
                const attemptOwner = {};
                const conversationId = runOptions.conversationId;
                const pendingSummary = conversationId !== void 0 && privacyMode !== PrivacyMode.NO_STORAGE ? {
                  conversationId: builtConfig.conversationId ?? conversationId,
                  pendingSummaryStore: this.pendingSummaryStoreFor(attemptOwner)
                } : void 0;
                const config2 = {
                  ...builtConfig,
                  ...(session.attempt?.supportsSelfSummary === true ? {
                    selfSummaryConfig: {
                      promptSession: selfSummaryToolSession,
                      canUseSelfSummary: () => true,
                      ...LOCAL_LOOP_SELF_SUMMARY_RETRY_OPTIONS
                    }
                  } : {}),
                  ...(backgroundSummarizationProps === void 0 ? {} : {
                    backgroundSummarizationProps
                  }),
                  ...pendingSummary
                };
                const routedModelDisplayName = session.attempt?.routedModelDisplayName;
                if (routedModelDisplayName !== void 0 && routedModelDisplayName.length > 0 && isUserInitiatedAgentRequest(attemptInput.action)) {
                  await redactedInteractionListener.sendUpdate(admittedCtx, toRedactedInteractionUpdate(new InteractionUpdate({
                    message: {
                      case: "routedModel",
                      value: new RoutedModelUpdate({
                        displayName: routedModelDisplayName
                      })
                    }
                  }), privacyMode));
                }
                const redactedAction = toRedactedConversationAction(attemptInput.action, privacyMode);
                applyResolvedSubagentSystemReminder(redactedAction, built.resolvedSubagentSystemReminder);
                const embeddedRequestContext = requestContextFromAction(attemptInput.action);
                if (built.prepareRequestContext !== void 0 && embeddedRequestContext !== void 0) {
                  await built.prepareRequestContext(admittedCtx, embeddedRequestContext);
                }
                const turnResources = withLocalLoopRequestContextPreparation(withLocalLoopSmartModeClassifier(built.allowedWritePrefixes !== void 0 && built.allowedWritePrefixes.length > 0 ? createPathRestrictedResourceAccessor(resources, built.allowedWritePrefixes) : resources, built.smartModeClassifier), admittedCtx, built.prepareRequestContext);
                const agentPromptToolSession = turnLabeling?.wrapPromptToolSession(session.promptToolSession, {
                  resolvedModelId: session.attempt?.resolvedModel.modelId
                }) ?? session.promptToolSession;
                session.attempt?.reportAgentRunRequest?.(() => new AgentRunRequest({
                  conversationState: attemptInput.state,
                  action: attemptInput.action,
                  modelDetails,
                  mcpTools: mcpToolDefinitionsToProto(mcpTools),
                  conversationId: runOptions.conversationId
                }));
                const agent = new AnysphereAgent(config2, agentPromptToolSession, attemptListener, turnResources, turnBlobStore, createLocalLoopSummarizationHandler({
                  promptSession: session.summarizationPromptSession ?? session.promptSession,
                  summarization: session.attempt?.summarization,
                  contextWindowTokens: session.attempt?.resolvedModelMetadata?.agentTokenLimit
                }), conversationActionReceiver);
                memoryRecord?.trackAgent(agent);
                ttftBreakdownEmitter.markRunStreamStart();
                finalState = await agent.runStream(admittedCtx, toRedactedConversationStateStructure(attemptInput.state, privacyMode), redactedAction, mcpTools, (checkpointCtx, checkpointState) => attemptInput.checkpointHandler.handleCheckpoint(checkpointCtx, checkpointState));
                conversationActionReceiver.endRun();
                const orphaned = pendingSummary === void 0 ? void 0 : this.orphanedGenerationOf(pendingSummary.conversationId, attemptOwner);
                if (orphaned === void 0) {
                  await attemptRelease.release({
                    turnCompleted: true
                  });
                  runCtx.signal.removeEventListener("abort", forwardRunAbort);
                  return;
                }
                runCtx.signal.removeEventListener("abort", forwardRunAbort);
                logger140.info(admittedCtx, "[summarization-hold] Keeping the attempt open for the background summarization still running at turn end", {
                  requestId,
                  attemptRequestId: attemptInput.attemptRequestId,
                  summarizerModel: orphaned.promiseInfo.modelId,
                  holdTimeoutMs: this.orphanedSummaryHoldTimeoutMs
                });
                memoryRecord?.markHeld("summary");
                void attemptRelease.park(orphaned.promiseInfo.promise, this.orphanedSummaryHoldTimeoutMs, {
                  turnCompleted: true
                });
              },
              classify: (error3, attemptState) => {
                attemptMemory?.markHeld("failed");
                if (error3 instanceof MaxStepsReachedError2) {
                  const errorOptions = {
                    cause: error3,
                    requestId: attemptState.attemptRequestId
                  };
                  return {
                    action: "throw",
                    error: error3.maxSteps === runOptions.maxSteps ? new MaxStepsReachedError(error3.maxSteps, errorOptions) : new NonRetriableError(error3.message, errorOptions)
                  };
                }
                const decision = classifyForRetry(error3, resolveAgentRetryPolicy(runOptions, attemptState, this.options.retryCaps), {
                  ...attemptState,
                  retriesEnabled: runOptions.enableAgentRetries === true,
                  abortOrigin: localLoopAbortOrigin(error3),
                  ...(attemptTransport.transportMode === void 0 ? {} : {
                    attemptTransportMode: attemptTransport.transportMode
                  })
                });
                if (decision.action === "throw") {
                  relayedFailures.set(decision.error, {
                    transport: decision.countAsTransportError === true,
                    ...localLoopAttemptFailure(error3),
                    ...(decision.transportFailureKind === void 0 ? {} : {
                      transportFailureKind: decision.transportFailureKind
                    }),
                    loop: "local_loop",
                    ...attemptTransport
                  });
                }
                return decision;
              },
              buildNonRetriedErrorInfo: base => ({
                ...base,
                stallAborted: isLocalLoopAttemptStall(base.error),
                abortSources: isLocalLoopAttemptStall(base.error) ? ["stall_detector"] : []
              }),
              reconnectTrigger: (error3, decision, info2) => {
                const failure2 = localLoopAttemptFailure(error3);
                return {
                  errorClass: failure2.errorName,
                  connectCode: failure2.connectCode,
                  connectCodeName: failure2.connectCodeName,
                  countAsServerError: decision.countAsServerError,
                  countAsTransportError: decision.countAsTransportError,
                  stallAborted: failure2.stallAborted,
                  originatingRequestId: info2.originalRequestId,
                  attemptRequestId: info2.failedAttemptRequestId,
                  ...attemptTransport,
                  ...(this.options.reconnectEndpoint === void 0 ? {} : {
                    endpointUrl: this.options.reconnectEndpoint
                  })
                };
              }
            }
          });
        } catch (error3) {
          runStatus = runCtx.canceled || error3 instanceof CancelledError ? "aborted" : "errored";
          throw error3;
        } finally {
          turnFailureHold.flushHeld(runCtx);
          conversationActionReceiver.endRun();
          await attemptRelease.release(LOCAL_LOOP_TURN_NOT_COMPLETED);
          this.memory.noteTurnEnded();
          conversationActionManager.signal.removeEventListener("abort", onManagerAbort);
          telemetryBlobStore?.flushAllPending(ctx);
          void cachedBlobStore.keepReadBodies(ctx);
          try {
            turnLabeling?.onRunFinished(runStatus, finalState);
          } catch (error3) {
            logger140.warn(ctx, "Local loop turn labeling failed", {
              requestId,
              error: error3
            });
          }
          try {
            await this.options.onRunFinished?.(ctx, {
              requestId,
              status: runStatus
            });
          } catch (error3) {
            logger140.error(ctx, "Local loop onRunFinished hook failed", {
              requestId,
              error: error3
            });
          }
        }
      }
      createTurnLabeling(input) {
        try {
          return this.options.createTurnLabeling?.(input);
        } catch (error3) {
          logger140.warn(input.ctx, "Local loop turn labeling setup failed", {
            requestId: input.requestId,
            error: error3
          });
          return void 0;
        }
      }
      resolvePrivacyMode(ctx, requestId) {
        let privacyMode;
        try {
          privacyMode = this.options.getPrivacyMode();
        } catch {
          privacyMode = void 0;
        }
        if (privacyMode === void 0) {
          logger140.warn(ctx, "Privacy mode unresolved; assuming NO_STORAGE", {
            requestId
          });
          return PrivacyMode.NO_STORAGE;
        }
        return privacyMode;
      }
    };
    relayedFailures = new WeakMap();
  }
});
function detailForReason2(reason, resolvedModelId) {
  const model = resolvedModelId === void 0 ? "the resolved model" : `"${resolvedModelId}"`;
  switch (reason) {
    case "metadata-unavailable":
      return `The server sent no prompt metadata for ${model}. The backend may predate prompt-metadata delivery; retry later or disable agent_host_local_loop.`;
    case "unrecognized-model-family":
      return `This build does not recognize the model family of ${model}. Update Cursor or disable agent_host_local_loop.`;
    case "dsv3-harness-not-supported":
      return `${model} uses the Composer (DSV3) prompt path, which the local loop does not construct yet. Pick a non-Composer model or disable agent_host_local_loop.`;
    case "dsv3-persona-unavailable":
      return `The server sent no self-identification persona for ${model}. The backend may predate persona delivery, or this build does not recognize the persona; update Cursor, retry later, or disable agent_host_local_loop.`;
    case "mode-config-unavailable":
      return `The server sent no per-mode tool decisions for ${model}, which Plan, Ask and Debug turns need. The backend may predate their delivery; switch to Agent mode, retry later, or disable agent_host_local_loop.`;
    default:
      {
        const _exhaustive = reason;
        return _exhaustive;
      }
  }
}
var UnsupportedResolvedModelError;
var init_unsupported_resolved_model_error = __esm({
  "../agent-host/dist/agentAdapter/shared/unsupported-resolved-model-error.js"() {
    "use strict";

    init_dist9();
    UnsupportedResolvedModelError = class extends NonRetriableError {
      constructor(reason, resolvedModelId) {
        super(`Local loop cannot construct prompts for the resolved model: ${reason}`, {
          displayInfo: {
            title: "Local loop can't run this model",
            detail: detailForReason2(reason, resolvedModelId),
            isRetryable: false
          }
        });
        this.reason = reason;
        this.resolvedModelId = resolvedModelId;
      }
    };
  }
});
function pinOf(subagent) {
  const normalized = subagent.model.trim().toLowerCase();
  return normalized === "" || normalized === "inherit" ? void 0 : subagent.model;
}
function createManagedLocalCustomSubagentModels(resolver, ctx) {
  const resolutions = new Map();
  let unpreparedLogged = false;
  return {
    async prepare(prepareCtx, requestContext) {
      const requested = new Set();
      for (const subagent of requestContext.customSubagents) {
        const pin = pinOf(subagent);
        if (pin !== void 0 && !resolutions.has(pin)) {
          requested.add(pin);
        }
      }
      if (requested.size === 0) {
        return;
      }
      const resolved = await resolver([...requested]);
      for (const pin of requested) {
        const slug = resolved.get(pin);
        resolutions.set(pin, slug === void 0 || slug === "" ? void 0 : slug);
      }
      logger141.info(prepareCtx, "Resolved custom subagent model pins", {
        pins: [...requested].map(pin => ({
          requested: pin,
          resolvedSlug: resolved.get(pin)
        }))
      });
    },
    normalize(subagents) {
      return subagents.map(subagent => {
        const pin = pinOf(subagent);
        if (pin === void 0) {
          return subagent;
        }
        if (!resolutions.has(pin)) {
          if (!unpreparedLogged) {
            unpreparedLogged = true;
            logger141.warn(ctx, "Custom subagent model pin was not prepared with the turn's request context; leaving it as written", {
              subagentName: subagent.name,
              requested: pin
            });
          }
          return subagent;
        }
        const resolvedSlug = resolutions.get(pin);
        if (resolvedSlug === void 0 || resolvedSlug === pin) {
          return subagent;
        }
        const clone3 = subagent.clone();
        clone3.model = resolvedSlug;
        return clone3;
      });
    },
    isPinned(modelId) {
      for (const [requested, resolvedSlug] of resolutions) {
        if ((resolvedSlug ?? requested) === modelId) {
          return true;
        }
      }
      return false;
    }
  };
}
function createUnresolvedManagedLocalCustomSubagentModels(ctx) {
  let logged = false;
  const noteUnresolved = subagents => {
    if (logged) {
      return;
    }
    const pinned = subagents.filter(subagent => pinOf(subagent) !== void 0);
    if (pinned.length === 0) {
      return;
    }
    logged = true;
    logger141.warn(ctx, "RunInference server does not resolve custom subagent model pins; children of these definitions run the parent's model", {
      subagentNames: pinned.map(subagent => subagent.name)
    });
  };
  return {
    prepare: async (_ctx, requestContext) => {
      noteUnresolved(requestContext.customSubagents);
    },
    normalize: subagents => {
      noteUnresolved(subagents);
      return subagents;
    },
    isPinned: () => false
  };
}
var logger141;
var init_managed_local_custom_subagent_models = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-custom-subagent-models.js"() {
    "use strict";

    init_dist();
    logger141 = createLogger("@anysphere/agent-host:managed-local-custom-subagent-models");
  }
});
var MANAGED_LOCAL_LAUNCHED_DEFAULTS;
var init_managed_local_launched_defaults = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-launched-defaults.js"() {
    "use strict";

    MANAGED_LOCAL_LAUNCHED_DEFAULTS = {
      maxDirectMcpTools: 100,
      maxAdvertisedTools: 300,
      enableToolArgPreservation: true,
      enableImageFiles: true,
      enableSemanticSearch: false
    };
  }
});
function modeConfigFromWire(metadata) {
  if (metadata.agentModeConfigs.length === 0) {
    return void 0;
  }
  const modes = new Map();
  for (const entry of metadata.agentModeConfigs) {
    const mode = unifiedModeIdToAgentMode(entry.modeId);
    if (mode === void 0) {
      continue;
    }
    modes.set(mode, {
      enableAskQuestionTool: entry.enableAskQuestionTool,
      switchModeToolConfig: entry.switchModeToolConfig === void 0 ? void 0 : {
        targetModes: [...entry.switchModeToolConfig.targetModes]
      }
    });
  }
  return {
    modes,
    useNewPlanModePrompts: metadata.useNewPlanModePrompts ?? false
  };
}
function modeConfigForTurn(modeConfig, turnMode, resolvedModelId, ctx) {
  const fail2 = message => {
    logger142.warn(ctx, message, {
      mode: AgentMode[turnMode]
    });
    throw new UnsupportedResolvedModelError("mode-config-unavailable", resolvedModelId);
  };
  if (modeConfig !== void 0) {
    if (!modeConfig.modes.has(turnMode)) {
      fail2("run_ready agent_mode_configs has no row for the turn's mode; failing the turn");
    }
    return modeConfig;
  }
  if (turnMode !== AgentMode.AGENT) {
    fail2("run_ready carried no agent_mode_configs; failing the non-Agent turn");
  }
  logger142.warn(ctx, "run_ready carried no agent_mode_configs; Agent turn keeps the pre-field tool decisions");
  return PRE_MODE_CONFIG_AGENT_ONLY;
}
function rowFor(modeConfig, mode) {
  const effectiveMode = mode === AgentMode.UNSPECIFIED ? AgentMode.AGENT : mode;
  const row = modeConfig.modes.get(effectiveMode);
  if (row === void 0) {
    throw new Error(`run_ready agent_mode_configs has no row for mode ${AgentMode[effectiveMode]}`);
  }
  return row;
}
function shouldEnableManagedLocalAskQuestionTool(modeConfig, mode) {
  return rowFor(modeConfig, mode).enableAskQuestionTool;
}
function isManagedLocalAskQuestionDisabled(modeConfig) {
  return !rowFor(modeConfig, AgentMode.PLAN).enableAskQuestionTool;
}
function askQuestionConfigFromWire(metadata) {
  const wire = metadata.askQuestionConfig;
  if (wire === void 0 || wire.toolName === "") {
    return void 0;
  }
  return {
    toolName: wire.toolName,
    autoRejectFirst: wire.autoRejectFirst,
    shippedOnRunReady: true
  };
}
function askQuestionConfigForTurn(askQuestionConfig, ctx) {
  if (askQuestionConfig !== void 0) {
    return askQuestionConfig;
  }
  logger142.warn(ctx, "run_ready carried no ask_question_config; keeping the AskQuestion name and no first-ask rejection");
  return PRE_FIELD_ASK_QUESTION_CONFIG;
}
function resolveManagedLocalSwitchModeToolConfig(modeConfig, mode) {
  const row = rowFor(modeConfig, mode).switchModeToolConfig;
  if (row === void 0) {
    return void 0;
  }
  const targetModes = row.targetModes.filter(m2 => LOCAL_LOOP_SWITCH_MODE_TARGET_IDS.has(m2));
  return targetModes.length === 0 ? void 0 : {
    enabled: true,
    targetModes
  };
}
function withManagedLocalModeDiagnostics(config2, modeConfig, askQuestionConfig) {
  const {
    planSystemReminderGenerator,
    askSystemReminderGenerator,
    debugSystemReminderGenerator
  } = config2;
  let lastReminder;
  const recordReminder = (mode, prevTurnMode, reminder, extra) => {
    lastReminder = {
      mode: AgentMode[mode],
      prevTurnMode: prevTurnMode === void 0 ? void 0 : AgentMode[prevTurnMode],
      included: reminder.length > 0,
      chars: reminder.length,
      ...extra
    };
    return reminder;
  };
  return {
    ...config2,
    toolsGenerator: props => {
      const tools = config2.toolsGenerator(props);
      const modeReminder = lastReminder;
      lastReminder = void 0;
      logger142.info(props.loggingContext ?? createContext(), "Local loop mode tool set", {
        mode: AgentMode[props.mode],
        modeConfigRows: modeConfig.modes.size,
        askQuestionTool: shouldEnableManagedLocalAskQuestionTool(modeConfig, props.mode),
        switchModeTargetModes: resolveManagedLocalSwitchModeToolConfig(modeConfig, props.mode)?.targetModes ?? [],
        useNewPlanModePrompts: modeConfig.useNewPlanModePrompts,
        askQuestionToolName: askQuestionConfig.toolName,
        autoRejectFirstAskQuestion: askQuestionConfig.autoRejectFirst,
        askQuestionConfigShipped: askQuestionConfig.shippedOnRunReady,
        modeReminder,
        dynamicToolProfile: config2.featureFlags?.dynamicToolProfile,
        staticTools: tools.getStaticTools().map(tool => tool.name),
        dynamicTools: tools.getDynamicTools().map(tool => tool.name)
      });
      return tools;
    },
    ...(planSystemReminderGenerator && {
      planSystemReminderGenerator: prev => recordReminder(AgentMode.PLAN, prev, planSystemReminderGenerator(prev))
    }),
    ...(askSystemReminderGenerator && {
      askSystemReminderGenerator: options2 => recordReminder(AgentMode.ASK, options2.prevTurnMode, askSystemReminderGenerator(options2))
    }),
    ...(debugSystemReminderGenerator && {
      debugSystemReminderGenerator: (...args) => {
        const [debugModeConfig, isFirstDebugModeMessage] = args;
        return recordReminder(AgentMode.DEBUG, void 0, debugSystemReminderGenerator(...args), {
          firstDebugTurn: isFirstDebugModeMessage,
          debugConfigPresent: debugModeConfig !== void 0
        });
      }
    })
  };
}
var logger142, PRE_MODE_CONFIG_AGENT_ONLY, PRE_FIELD_ASK_QUESTION_CONFIG, LOCAL_LOOP_SWITCH_MODE_TARGET_IDS;
var init_managed_local_mode_config = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-mode-config.js"() {
    "use strict";

    init_dist33();
    init_dist();
    init_agent_pb();
    init_unsupported_resolved_model_error();
    init_local_loop_turn_router();
    logger142 = createLogger("@anysphere/agent-host:managed-local-mode-config");
    PRE_MODE_CONFIG_AGENT_ONLY = {
      modes: new Map([[AgentMode.AGENT, {
        enableAskQuestionTool: true,
        switchModeToolConfig: void 0
      }]]),
      useNewPlanModePrompts: false
    };
    PRE_FIELD_ASK_QUESTION_CONFIG = {
      toolName: "AskQuestion",
      autoRejectFirst: false,
      shippedOnRunReady: false
    };
    LOCAL_LOOP_SWITCH_MODE_TARGET_IDS = new Set([...LOCAL_LOOP_SUPPORTED_MODES].map(agentModeToModeId));
  }
});