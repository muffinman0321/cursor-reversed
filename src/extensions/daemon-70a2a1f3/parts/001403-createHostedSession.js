async function createHostedSession(args) {
  const {
    ctx,
    request: request3,
    options: options2
  } = args;
  const rootSessionIdForBlob = args.parent?.rootSessionId ?? request3.sessionId;
  const blobStore = args.sessionStore?.getBlobStore() ?? args.sharedBlobStore ?? options2.createBlobStore?.({
    sessionId: request3.sessionId,
    rootSessionId: rootSessionIdForBlob,
    ...(args.parent?.parentSessionId !== void 0 ? {
      parentSessionId: args.parent.parentSessionId
    } : {})
  }) ?? new InMemoryBlobStore();
  const blobReadSource = getAgentHostBlobReadSource(blobStore);
  const injectedStore = args.sessionStore ?? options2.createSessionStore?.({
    sessionId: request3.sessionId,
    blobStore
  });
  const seededHistory = injectedStore === void 0 && args.initialHistoryMode === "seed" ? request3.initialHistory : void 0;
  const store = injectedStore ?? createAgentSessionStore(request3.sessionId, blobStore, seededHistory);
  if (request3.initialHistory !== void 0 && seededHistory === void 0) {
    await store.handleCheckpoint(ctx, request3.initialHistory);
  }
  const backgroundWorkRegistry = new HeadlessBackgroundWorkRegistry(ctx);
  const backgroundWorkWatchers = new AgentHostBackgroundWorkWatchers();
  backgroundWorkRegistry.setOnWorkChanged(() => {
    backgroundWorkWatchers.emitState();
    session.onBackgroundWorkChanged?.();
  });
  const subagentsAsSessions = options2.subagentsAsSessions === true;
  const events = new AgentHostSessionEventLog(subagentsAsSessions ? {
    maxInMemoryEvents: options2.sessionEventLogMaxInMemoryEvents ?? DEFAULT_SUBAGENT_SESSION_EVENT_LOG_MAX_IN_MEMORY_EVENTS,
    ...(options2.sessionEventLogOverflowSink === void 0 ? {} : {
      overflowSink: options2.sessionEventLogOverflowSink
    })
  } : {});
  const turnLifecycleWatchers = new AgentHostTurnLifecycleWatchers();
  backgroundWorkRegistry.setOnCompletionEnqueued(() => {
    const protoCompletions = backgroundWorkRegistry.drainCompletions().map(completion => toProtoBackgroundTaskCompletion(completion));
    for (const completion of protoCompletions) {
      events.appendBackgroundTaskCompleted(completion);
    }
    if (protoCompletions.length > 0) {
      args.hostHooks?.queueBackgroundWakeup?.(protoCompletions);
    }
  });
  const interactionRegistry = new AgentHostInteractionRegistry(events, {
    onAwaitingInputStarted: () => {
      session.awaitingInputCount += 1;
      session.onAwaitingInputChanged?.();
    },
    onAwaitingInputEnded: () => {
      session.awaitingInputCount = Math.max(0, session.awaitingInputCount - 1);
      session.onAwaitingInputChanged?.();
    },
    onInteractionKeyReuse: reuse => options2.metrics?.increment?.({
      stat: INTERACTION_KEY_REUSE_METRIC,
      value: 1,
      tags: {
        outcome: reuse.outcome,
        query_case: reuse.queryCase
      }
    }),
    onInteractionResponded: (query, response) => {
      const serverIdentifier = approvedMcpAuthServerIdentifier(query, response);
      if (serverIdentifier !== void 0) {
        options2.onMcpAuthApproved?.(serverIdentifier);
      }
    }
  });
  const interactionListener = new AgentHostInteractionListener(request3.sessionId, events, interactionRegistry);
  const rootSessionId = args.parent?.rootSessionId ?? request3.sessionId;
  const resolvedInteractionPolicy = args.parent !== void 0 ? resolveSubagentInteractionPolicy(request3.sessionOptions?.interactionPolicy) : void 0;
  let subagentExecutor;
  let subagentAwaitExecutor;
  let forceBackgroundSubagentExecutor;
  const subagentTranscripts = options2.subagentTranscripts;
  let subagentRetryStallSettings;
  let subagentModelSettings;
  let subagentRequestContextBlobTransport;
  let subagentRequestContextDecoration;
  let subagentBlobEncryptionKey;
  let subagentClientTurnSettings;
  let subagentParentTurnLineage;
  let subagentToolRestriction;
  let subagentRequestContext;
  let subagentCustomSubagents;
  let subagentProjectFolder;
  const recordTurnRequestContext = requestContext => {
    const snapshot = requestContext.clone();
    if (snapshot.customSubagentsInfoComplete !== false) {
      subagentCustomSubagents = snapshot.customSubagents;
    }
    if (subagentRequestContext === void 0 || snapshot.customSubagentsInfoComplete !== false) {
      subagentRequestContext = snapshot;
    }
    subagentProjectFolder = snapshot.env?.projectFolder || void 0;
    const smartModeClassifierAutoModeEnabled = snapshot.env?.smartModeClassifierAutoModeEnabled;
    if (smartModeClassifierAutoModeEnabled !== void 0) {
      subagentRequestContextDecoration = new RequestContextDecoration({
        smartModeClassifierAutoModeEnabled
      });
    }
  };
  const findExistingSubagentSessionId = options2.findExistingSubagentSessionId;
  const getLocalSubagentRunSlots = options2.getLocalSubagentRunSlots;
  const getLocalSubagentSpawnSurfaceKind = options2.getLocalSubagentSpawnSurfaceKind;
  const subagentHostAdapter = new HeadlessSubagentHostAdapter({
    adapter: options2.adapter,
    backgroundWorkRegistry,
    cloudSubagentRunner: options2.cloudSubagentRunner,
    cloudSubagentsUnavailableReason: options2.cloudSubagentsUnavailableReason,
    getParentEffectiveMaxMode: options2.getParentEffectiveMaxMode,
    getParentRetryStallSettings: () => subagentRetryStallSettings ?? retryStallSettingsFromTurnOptions(session.lastTurnModel?.turnOptions),
    getParentSubagentModelSettings: () => subagentModelSettings ?? subagentModelSettingsFromTurnOptions(session.lastTurnModel?.turnOptions),
    getParentRequestContextBlobTransportSettings: () => subagentRequestContextBlobTransport ?? requestContextBlobTransportSettingsFromTurnOptions(session.lastTurnModel?.turnOptions),
    getParentRequestContextDecoration: () => requestContextDecorationForHostedChild(subagentRequestContextDecoration ?? session.lastTurnModel?.requestContextDecoration, session.lastTurnModel?.turnOptions?.subagentSmartModeAutoRun),
    getParentRequestContext: () => subagentRequestContext ?? session.lastTurnModel?.requestContext,
    getParentBlobEncryptionKey: () => subagentBlobEncryptionKey ?? session.lastTurnModel?.turnOptions?.blobEncryptionKey,
    getParentClientTurnSettings: () => {
      if (subagentClientTurnSettings !== void 0) {
        return subagentClientTurnSettings;
      }
      return clientTurnSettingsWithReplaceRe2js(clientTurnSettingsFromTurnOptions(session.lastTurnModel?.turnOptions), session.lastTurnModel?.replaceRe2js);
    },
    getParentTurnLineage: () => subagentParentTurnLineage ?? parentTurnLineageFromLastTurnModel(session.lastTurnModel),
    getParentToolRestriction: () => subagentToolRestriction ?? turnToolRestriction(session.lastTurnModel?.turnOptions),
    getParentCustomSubagents: () => subagentCustomSubagents ?? session.lastTurnModel?.customSubagents,
    getParentProjectFolder: () => subagentProjectFolder ?? session.lastTurnModel?.projectFolder,
    resolveSavedModelParameters: options2.resolveSavedModelParameters,
    resolveRequiredGlobalCommands: options2.resolveRequiredGlobalCommands,
    durableSubagentInvocations: options2.durableSubagentInvocations,
    ...(options2.metrics === void 0 ? {} : {
      metrics: options2.metrics
    }),
    ...(getLocalSubagentSpawnSurfaceKind === void 0 ? {} : {
      getLocalSubagentSpawnSurfaceKind: () => getLocalSubagentSpawnSurfaceKind(session.parent?.rootSessionId ?? request3.sessionId)
    }),
    ...(findExistingSubagentSessionId === void 0 ? {} : {
      findExistingChildSessionId: ({
        parentToolCallId
      }) => findExistingSubagentSessionId({
        parentSessionId: request3.sessionId,
        rootSessionId,
        parentToolCallId
      })
    }),
    ...(request3.sessionOptions?.localSubagentLimits === void 0 && options2.localSubagentLimits === void 0 ? {} : {
      localSubagentLimits: request3.sessionOptions?.localSubagentLimits ?? options2.localSubagentLimits
    }),
    ...(getLocalSubagentRunSlots === void 0 ? {} : {
      getLocalRunSlots: () => getLocalSubagentRunSlots(session.parent?.rootSessionId ?? request3.sessionId)
    }),
    parentConversationId: request3.sessionId,
    conversationGroupId: rootSessionId,
    rootSessionId,
    getRootSessionId: () => session.parent?.rootSessionId ?? request3.sessionId,
    subagentsAsSessions,
    ...(subagentTranscripts === void 0 ? {} : {
      subagentTranscripts: {
        projectDir: () => resolveSubagentTranscriptsProjectDir(subagentTranscripts, request3.sessionId)
      }
    }),
    ...(options2.subagentInteractionPolicy === void 0 ? {} : {
      childInteractionPolicy: options2.subagentInteractionPolicy
    }),
    getResources: ({
      agentId,
      parentAgentId,
      childSubagentExecutor,
      childSubagentAwaitExecutor,
      childForceBackgroundSubagentExecutor,
      askHostQuestion
    }) => {
      const initializedSubagentExecutor = requireInitialized(subagentExecutor, "Subagent executor");
      return options2.createResources({
        sessionId: agentId,
        rootSessionId,
        parentSessionId: parentAgentId,
        subagentExecutor: childSubagentExecutor ?? initializedSubagentExecutor,
        subagentAwaitExecutor: childSubagentAwaitExecutor ?? requireInitialized(subagentAwaitExecutor, "Subagent await executor"),
        forceBackgroundSubagentExecutor: childForceBackgroundSubagentExecutor ?? requireInitialized(forceBackgroundSubagentExecutor, "Force-background subagent executor"),
        backgroundWorkRegistry,
        askHostQuestion
      });
    },
    onInteractionUpdate: (_agentId, update, parentToolCallId) => appendSubagentProgressToParentSession(ctx, store, events, update, parentToolCallId),
    createChildSession: subagentsAsSessions ? async (childCtx, childRequest, childOptions, sharedBlobStore) => {
      const hostHooks = args.hostHooks;
      if (hostHooks === void 0) {
        throw new Error("subagentsAsSessions requires host hooks for createChildSession");
      }
      const child = await hostHooks.createChildSession(childCtx, childRequest, childOptions, sharedBlobStore);
      return {
        sessionId: child.sessionId,
        store: child.store,
        interactionListener: child.interactionListener,
        appendConversationState: state => child.events.appendConversationState(state),
        beginBlobReadSummary: child.beginBlobReadSummary,
        appendTurnStarted: (turnId, lastTurnModel, abortTurn, clientInstanceId) => {
          if (clientInstanceId !== void 0) {
            child.hostedTaskTurnClientInstanceIds.set(turnId, clientInstanceId);
          }
          child.events.appendTurnStarted(turnId);
          if (lastTurnModel !== void 0) {
            child.lastTurnModel = lastTurnModel;
          }
          holdActiveTurnMaxMode(child, options2.noteActiveTurnMaxMode, effectiveTurnMaxMode(lastTurnModel));
          child.pendingTurns += 1;
          child.hostedTaskTurnCompleters.set(turnId, beginHostedTaskTurnChain(child));
          if (abortTurn !== void 0) {
            child.hostedTaskTurnAborts.set(turnId, abortTurn);
          }
          child.onAwaitingInputChanged?.();
        },
        appendTurnCompleted: turnId => {
          try {
            child.events.appendTurnCompleted(turnId);
          } finally {
            finishHostedTaskTurn(child, turnId, options2.noteActiveTurnMaxMode);
          }
        },
        appendTurnSettledByError: (turnId, error3) => {
          try {
            child.events.appendTurnSettledByError(turnId, error3);
          } finally {
            finishHostedTaskTurn(child, turnId, options2.noteActiveTurnMaxMode);
          }
        },
        appendTurnCancelled: (turnId, reason, interruptedBy) => {
          try {
            child.events.appendTurnCancelled(turnId, reason, interruptedBy);
          } finally {
            finishHostedTaskTurn(child, turnId, options2.noteActiveTurnMaxMode);
          }
        },
        appendTurnInteractionsSuperseded: (turnId, continuation) => child.events.appendTurnInteractionsSuperseded(turnId, continuation),
        setActiveTurnId: turnId => child.interactionListener.setActiveTurnId(turnId),
        interactionPolicy: child.interactionPolicy ?? resolveSubagentInteractionPolicy(childRequest.sessionOptions?.interactionPolicy),
        subagentExecutor: child.subagentExecutor,
        subagentAwaitExecutor: child.subagentAwaitExecutor,
        forceBackgroundSubagentExecutor: child.forceBackgroundSubagentExecutor,
        subagentCollectControl: child.subagentCollectControl,
        surfaceInteraction: (surfaceCtx, query, correlation) => child.interactionListener.querySurfacedForSubagent(surfaceCtx, query, correlation),
        surfaceHostQuestion: (surfaceCtx, question, correlation) => child.interactionListener.askHostQuestionSurfacedForSubagent(surfaceCtx, question, correlation),
        ...hostedTaskRunClaimHandles(child),
        ...hostedTaskSettingsHandles(child),
        ...resumedDescendantHandles(child, childOptions?.parent?.parentSessionId),
        ...hostedChildTranscriptWriter(child, subagentTranscripts)
      };
    } : void 0,
    getLatestParentCheckpoint: () => store.getConversationState(),
    getParentBlobStore: () => store.getBlobStore(),
    getParentActiveTurnId: () => interactionListener.getActiveTurnId(),
    bubbleInteractionToParent: createBubbleToParentBridge(interactionListener),
    bubbleHostQuestionToParent: (bubbleCtx, question, correlation) => interactionListener.askHostQuestionFromChild(bubbleCtx, question, correlation),
    cancelBubbledInteractionToParent: (correlation, reason) => {
      interactionListener.cancelBubbledFromChild(correlation, reason);
    },
    emitSubagentStarted: args2 => {
      events.appendSubagentStarted(args2);
    }
  });
  const sessionSubagentExecutor = createSubagentExecutor(subagentHostAdapter);
  subagentExecutor = sessionSubagentExecutor;
  const sessionSubagentAwaitExecutor = createSubagentAwaitExecutor(subagentHostAdapter);
  subagentAwaitExecutor = sessionSubagentAwaitExecutor;
  const sessionForceBackgroundSubagentExecutor = createForceBackgroundSubagentExecutor(subagentHostAdapter);
  forceBackgroundSubagentExecutor = sessionForceBackgroundSubagentExecutor;
  const parentSessionId = args.parent?.parentSessionId ?? args.forkedFromSessionId;
  const resources = options2.createResources({
    sessionId: request3.sessionId,
    rootSessionId,
    ...(parentSessionId === void 0 ? {} : {
      parentSessionId
    }),
    ...(args.parent === void 0 ? {} : {
      parent: args.parent
    }),
    subagentExecutor: sessionSubagentExecutor,
    subagentAwaitExecutor: sessionSubagentAwaitExecutor,
    forceBackgroundSubagentExecutor: sessionForceBackgroundSubagentExecutor,
    backgroundWorkRegistry,
    askHostQuestion: (askCtx, question) => interactionListener.askHostQuestion(askCtx, question)
  });
  const parent = args.parent;
  const owningClientInstanceId = request3.owningClientInstanceId?.trim() || request3.clientInstanceId?.trim() || void 0;
  const session = {
    sessionId: request3.sessionId,
    ...(request3.sessionOptions === void 0 ? {} : {
      sessionOptions: cloneSessionOptions(request3.sessionOptions)
    }),
    ...(owningClientInstanceId === void 0 ? {} : {
      owningClientInstanceId
    }),
    store,
    goalRevision: new GoalRevision(),
    events,
    interactionListener,
    interactionRegistry,
    backgroundWorkRegistry,
    backgroundWorkWatchers,
    subagentExecutor: sessionSubagentExecutor,
    subagentAwaitExecutor: sessionSubagentAwaitExecutor,
    forceBackgroundSubagentExecutor: sessionForceBackgroundSubagentExecutor,
    subagentCollectControl: subagentHostAdapter.getOwnSessionChildCollectControl(),
    turnLifecycleWatchers,
    finishTurnLifecycle: turnId => {
      turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
        turnId,
        event: {
          case: "finished",
          value: new AgentHostTurnLifecycleFinished()
        }
      }));
    },
    beginBlobReadSummary: summaryCtx => {
      const instruments = options2.storageInstruments;
      if (instruments === void 0) {
        return {
          ctx: summaryCtx,
          finish: () => {}
        };
      }
      return instruments.beginBlobReadSummary(summaryCtx, request3.sessionId, blobReadSource);
    },
    applyCheckpoint: async (checkpointCtx, checkpoint) => {
      await handleSessionCheckpoint(checkpointCtx, session, checkpoint);
      session.onCheckpointApplied?.();
    },
    rebase: async (rebaseCtx, state) => {
      const cloned = cloneConversationState(state);
      if (!isSameGoalState(store.getConversationState().goalState, cloned.goalState)) {
        session.goalRevision.advance();
      }
      await store.handleCheckpoint(rebaseCtx, cloned);
      persistedSubagentProgressRegistry.mark(store, progressSnapshotFromState(cloned));
      events.appendConversationState(cloned);
      session.onCheckpointApplied?.();
    },
    disposeResources: () => options2.disposeResources?.(resources),
    run: async runArgs => {
      interactionListener.setActiveTurnId(runArgs.turnId);
      if (runArgs.runOptions !== void 0) {
        const replaceRe2js = await readReplaceRe2jsForTurn(runArgs.runOptions.localLoopGateEnabled, options2.readClientFeatureGate);
        if (replaceRe2js !== void 0) {
          runArgs.runOptions.replaceRe2js = replaceRe2js;
          if (session.lastTurnModel !== void 0) {
            session.lastTurnModel = {
              ...session.lastTurnModel,
              replaceRe2js
            };
          }
        }
      }
      subagentRetryStallSettings = {
        enableAgentRetries: runArgs.runOptions?.enableAgentRetries,
        fixedRetryDelayMs: runArgs.runOptions?.fixedRetryDelayMs,
        endlessRetries: runArgs.runOptions?.endlessRetries,
        stallDetectorConfig: runArgs.runOptions?.stallDetectorConfig,
        isRunningInTest: runArgs.runOptions?.isRunningInTest
      };
      subagentModelSettings = {
        selectedSubagentModels: runArgs.runOptions?.selectedSubagentModels ?? [],
        subagentModelOverrides: runArgs.runOptions?.subagentModelOverrides ?? [],
        privateInferenceTurnedOffModelIds: runArgs.runOptions?.privateInferenceTurnedOffModelIds ?? []
      };
      subagentRequestContextBlobTransport = requestContextBlobTransportSettingsFromRunOptions(runArgs.runOptions);
      subagentRequestContextDecoration = runArgs.requestContextDecoration;
      subagentBlobEncryptionKey = runArgs.runOptions?.headers?.[BLOB_ENCRYPTION_KEY_HEADER_NAME];
      subagentClientTurnSettings = clientTurnSettingsFromRunOptions(runArgs.runOptions);
      const parentRequestId = runArgs.turnId;
      const inheritedParentRequestId = runArgs.runOptions?.parentRequestId ?? session.lastTurnModel?.parentRequestId;
      const inheritedRootParentRequestId = runArgs.runOptions?.rootParentRequestId ?? session.lastTurnModel?.rootParentRequestId;
      const turnRootParentRequestId = inheritedRootParentRequestId ?? inheritedParentRequestId ?? parentRequestId;
      subagentParentTurnLineage = {
        requestId: parentRequestId,
        rootParentRequestId: turnRootParentRequestId
      };
      const turnCtx = withAgentHostTurnClient(withTurnRequestIdLineage(runArgs.ctx, {
        requestId: parentRequestId,
        parentRequestId: inheritedParentRequestId,
        rootParentRequestId: turnRootParentRequestId
      }), runArgs.clientInstanceId);
      subagentToolRestriction = runArgs.runOptions?.toolRestriction;
      const turnGoalRevision = session.goalRevision.startTurn();
      try {
        holdActiveTurnMaxMode(session, options2.noteActiveTurnMaxMode, effectiveTurnMaxMode({
          requestedModel: runArgs.runOptions?.requestedModel,
          modelDetails: runArgs.modelDetails
        }));
        const requestId = runArgs.turnId;
        const mailbox = options2.requestContextOverlayMailbox;
        const ownRequestContext = options2.ownRequestContext === true && args.parent === void 0 && mailbox !== void 0;
        if (ownRequestContext && mailbox !== void 0) {
          const embeddedRequestContext = requestContextFromAction(runArgs.action);
          if (embeddedRequestContext !== void 0) {
            mailbox.expect(requestId);
            mailbox.offer(requestId, overlayFromRequestContext(embeddedRequestContext));
            clearRequestContextOnAction(runArgs.action);
          }
        } else {
          applyRequestContextDecorationToAction(runArgs.action, runArgs.requestContextDecoration);
          const embeddedRequestContext = requestContextFromAction(runArgs.action);
          if (embeddedRequestContext !== void 0) {
            recordTurnRequestContext(embeddedRequestContext);
          }
        }
        const recordSnapshot = requestContext => {
          recordTurnRequestContext(ownRequestContext ? stripPerTurnRequestContextFields(requestContext) : requestContext);
        };
        const overlayPull = ownRequestContext ? getRequestContextOverlayPull(resources) : void 0;
        const pullOverlay = mailbox !== void 0 && overlayPull !== void 0 && !mailbox.isExpected(requestId) ? () => overlayPull({
          ctx: turnCtx,
          args: new RequestContextArgs()
        }) : void 0;
        const hostOwnedWrap = ownRequestContext && mailbox !== void 0 ? {
          mailbox,
          requestId,
          composerId: request3.sessionId,
          pullOverlay,
          prefetchFileAccess: options2.prefetchFileAccess,
          onTiming: timing => {
            options2.metrics?.distribution({
              stat: "agent_host.own_request_context.base_ms",
              value: timing.baseMs
            });
            options2.metrics?.distribution({
              stat: "agent_host.own_request_context.overlay_wait_after_base_ms",
              value: timing.overlayWaitMs,
              tags: {
                used_overlay: timing.usedOverlay ? "true" : "false",
                overlay_source: timing.overlaySource,
                timed_out: timing.timedOut ? "true" : "false",
                used_last_overlay: timing.usedLastOverlay ? "true" : "false",
                first_turn_waited: timing.firstTurnWaited ? "true" : "false"
              }
            });
            options2.metrics?.distribution({
              stat: "agent_host.own_request_context.prefetch_ms",
              value: timing.prefetchMs,
              tags: {
                file_count: String(timing.prefetchFileCount)
              }
            });
            options2.metrics?.distribution({
              stat: "agent_host.own_request_context.prefetch_file_count",
              value: timing.prefetchFileCount
            });
            options2.metrics?.distribution({
              stat: "agent_host.own_request_context.prefetch_total_bytes",
              value: timing.prefetchTotalBytes
            });
          }
        } : void 0;
        await runSession({
          ctx: turnCtx,
          adapter: options2.adapter,
          conversationId: request3.sessionId,
          initialAction: runArgs.action,
          initialState: store.getConversationState(),
          modelDetails: runArgs.modelDetails,
          interactionListener,
          resources: withRequestContextDecoration(withHostOwnedRequestContext(withParentRequestContext(resources, args.parent === void 0 ? void 0 : subagentRequestContext ?? session.lastTurnModel?.requestContext), hostOwnedWrap), runArgs.requestContextDecoration, recordSnapshot),
          blobStore: store.getBlobStore(),
          mcpTools: options2.mcpTools,
          conversationActionManager: runArgs.conversationActionManager,
          onCheckpoint: checkpoint => session.applyCheckpoint(turnCtx, checkpointWithGoalTokens({
            checkpoint: checkpointWithCanonicalGoal({
              checkpoint,
              storedGoal: store.getConversationState().goalState,
              goalRevision: session.goalRevision,
              turnGoalRevision
            }),
            storedState: store.getConversationState()
          })),
          runOptions: {
            ...runArgs.runOptions,
            conversationId: request3.sessionId,
            generationUUID: runArgs.turnId,
            ...(inheritedParentRequestId === void 0 ? {} : {
              parentRequestId: inheritedParentRequestId
            }),
            ...(inheritedRootParentRequestId === void 0 ? {} : {
              rootParentRequestId: inheritedRootParentRequestId
            }),
            onNetworkPhaseStart: () => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "networkPhaseStarted",
                  value: new AgentHostNetworkPhaseStarted()
                }
              }));
            },
            onTurnRuntimeSelected: selection => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "turnRuntimeSelected",
                  value: new AgentHostTurnRuntimeSelected({
                    runtime: selection.runtime,
                    reason: selection.reason,
                    replacesEarlierRoute: selection.replacesEarlierRoute === true
                  })
                }
              }));
            },
            onHeader: headers => {
              const serverRegion = headers.get("x-cursor-server-region") ?? void 0;
              const transportMode = headers.get(AGENT_TRANSPORT_MODE_RESPONSE_HEADER) ?? void 0;
              if (serverRegion === void 0 && transportMode === void 0) {
                return;
              }
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "responseMetadata",
                  value: new AgentHostResponseMetadata({
                    serverRegion,
                    transportMode
                  })
                }
              }));
            },
            onConnectionStateChange: state => {
              const value = state.state === "connected" ? new AgentHostConnectionStateChanged({
                state: {
                  case: "connected",
                  value: new AgentHostConnected()
                }
              }) : new AgentHostConnectionStateChanged({
                state: {
                  case: "reconnecting",
                  value: new AgentHostReconnecting({
                    attempt: state.attempt,
                    trigger: state.trigger === void 0 ? void 0 : new AgentHostReconnectTrigger(state.trigger)
                  })
                }
              });
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "connectionStateChanged",
                  value
                }
              }));
            },
            onFirstMessage: elapsedMs2 => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "firstMessage",
                  value: new AgentHostFirstMessage({
                    elapsedMs: elapsedMs2
                  })
                }
              }));
            },
            onFirstMessageNetwork: elapsedMs2 => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "firstMessageNetwork",
                  value: new AgentHostFirstMessageNetwork({
                    elapsedMs: elapsedMs2
                  })
                }
              }));
            },
            onFirstNonHeartbeatResponse: (handshakeMs, attempt) => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "firstNonHeartbeatResponse",
                  value: new AgentHostFirstNonHeartbeatResponse({
                    handshakeMs,
                    attempt
                  })
                }
              }));
            },
            onTtftBreakdown: (breakdown, attempt) => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "ttftBreakdown",
                  value: new AgentHostTtftBreakdown({
                    serverFirstTokenMs: breakdown.serverFirstTokenMs,
                    preStreamSetupMs: breakdown.preStreamSetupMs,
                    waitForFirstEventMs: breakdown.waitForFirstEventMs,
                    providerTtftMs: breakdown.providerTtftMs,
                    slowPoolWaitMs: breakdown.slowPoolWaitMs,
                    clientPrepMs: breakdown.clientPrepMs,
                    clientClock: breakdown.clock === "client",
                    attempt
                  })
                }
              }));
            },
            onGatewayRequest: timing => {
              turnLifecycleWatchers.emit(new AgentHostTurnLifecycle({
                turnId: runArgs.turnId,
                event: {
                  case: "gatewayRequest",
                  value: toProtoGatewayRequest(timing)
                }
              }));
            },
            onRetryStarting: async (attempt, info2) => {
              await runArgs.runOptions?.onRetryStarting?.(attempt, info2);
              events.appendTurnInteractionsSuperseded(runArgs.turnId, info2.isResume ? {
                case: "resumeFromCheckpoint",
                value: info2.conversationState
              } : {
                case: "replayActionFromState",
                value: info2.conversationState
              });
            }
          }
        });
      } finally {
        releaseActiveTurnMaxMode(session, options2.noteActiveTurnMaxMode);
        interactionListener.setActiveTurnId(void 0);
        session.goalRevision.finishTurn(turnGoalRevision);
      }
    },
    turnChain: Promise.resolve(),
    hostedTaskTurnCompleters: new Map(),
    hostedTaskTurnAborts: new Map(),
    hostedTaskTurnClientInstanceIds: new Map(),
    pendingTurns: 0,
    activeTurnMaxModeHolds: 0,
    awaitingInputCount: 0,
    ...(parent === void 0 ? {} : {
      parent
    }),
    ...(resolvedInteractionPolicy === void 0 ? {} : {
      interactionPolicy: resolvedInteractionPolicy
    }),
    deleted: false,
    turns: new Map(),
    queuedRunOrder: []
  };
  events.appendConversationState(store.getConversationState());
  return {
    session,
    events
  };
}
async function appendSubagentProgressToParentSession(ctx, store, events, update, parentToolCallId) {
  if (update.message.case !== "toolCallStarted" && update.message.case !== "toolCallCompleted") {
    return;
  }
  const toolCall = update.message.value.toolCall;
  if (toolCall?.tool.case !== "communicateUpdateToolCall") {
    return;
  }
  const progressArgs = toolCall.tool.value.args;
  const step = progressArgs?.currentStep?.trim();
  const finalSummary = progressArgs?.finalSummary?.trim();
  const completedSubtitle = progressArgs?.completedSubtitle?.trim();
  if (!step && !finalSummary && !completedSubtitle) {
    return;
  }
  const scopedParentToolCallId = parentToolCallId?.trim();
  if (!scopedParentToolCallId) {
    return;
  }
  const currentState = store.getConversationState();
  const existing = getScopedCommunicateUpdateState(currentState, scopedParentToolCallId);
  const existingHistory = existing?.history ?? [];
  const latestEntry = existingHistory[existingHistory.length - 1];
  const shouldAppendHistory = step !== void 0 && step.length > 0 && (latestEntry?.step?.trim() || void 0) !== step;
  const nextFinalSummary = finalSummary || existing?.finalSummary || void 0;
  const nextCompletedSubtitle = completedSubtitle || existing?.completedSubtitle || void 0;
  const nextLatestStep = shouldAppendHistory ? step : latestEntry?.step?.trim() || void 0;
  const nextPersistedProgress = {
    latestStep: nextLatestStep,
    finalSummary: nextFinalSummary,
    completedSubtitle: nextCompletedSubtitle
  };
  const contentUnchanged = !shouldAppendHistory && nextFinalSummary === (existing?.finalSummary || void 0) && nextCompletedSubtitle === (existing?.completedSubtitle || void 0);
  if (contentUnchanged && isSamePersistedSubagentProgress(persistedSubagentProgressRegistry.get(store, scopedParentToolCallId), nextPersistedProgress)) {
    return;
  }
  const state = cloneConversationState(currentState);
  const clonedExisting = getScopedCommunicateUpdateState(state, scopedParentToolCallId);
  const clonedHistory = clonedExisting?.history ?? [];
  const clonedLatestEntry = clonedHistory[clonedHistory.length - 1];
  const messageIndex = shouldAppendHistory ? clonedHistory.reduce((max, entry) => Math.max(max, entry.messageIndex), -1) + 1 : clonedLatestEntry?.messageIndex;
  const history = shouldAppendHistory ? [...clonedHistory, new CommunicateUpdateHistoryEntry({
    step,
    messageIndex: messageIndex ?? 0
  })] : clonedHistory;
  const nextTurnState = new CommunicateUpdateTurnState({
    history,
    finalSummary: nextFinalSummary,
    completedSubtitle: nextCompletedSubtitle
  });
  const rawScopedStates = state.communicateUpdateStatesByParentToolCallId;
  const scopedStates = rawScopedStates ?? {};
  state.communicateUpdateStatesByParentToolCallId = {
    ...scopedStates,
    [scopedParentToolCallId]: nextTurnState
  };
  events.appendConversationState(state);
  await store.handleCheckpoint(ctx, state);
  persistedSubagentProgressRegistry.mark(store, progressSnapshotFromState(state));
}
async function handleSessionCheckpoint(ctx, session, checkpoint) {
  const retainedCheckpoint = cloneConversationState(checkpoint);
  const existingEntries = getScopedCommunicateUpdateEntries(session.store.getConversationState());
  if (existingEntries.length > 0) {
    preserveSubagentProgressOnCheckpoint(retainedCheckpoint, existingEntries);
  }
  await session.store.handleCheckpoint(ctx, retainedCheckpoint);
  persistedSubagentProgressRegistry.mark(session.store, progressSnapshotFromState(retainedCheckpoint));
  session.events.appendConversationState(retainedCheckpoint);
}
function preserveSubagentProgressOnCheckpoint(checkpoint, existingEntries) {
  const incomingEntries = getScopedCommunicateUpdateEntries(checkpoint);
  const merged = new Map(existingEntries);
  for (const [key, value] of incomingEntries) {
    merged.set(key, value);
  }
  checkpoint.communicateUpdateStatesByParentToolCallId = Object.fromEntries(merged);
}
function requireInitialized(value, what) {
  if (value === void 0) {
    throw new Error(`${what} was requested before initialization`);
  }
  return value;
}
function hostedTaskRunClaimHandles(child) {
  return {
    tryClaimHostedTaskRun: abort => {
      if (child.hostedTaskRunClaim !== void 0) {
        return void 0;
      }
      let settleRelease = () => {};
      const released = new Promise(resolve31 => {
        settleRelease = resolve31;
      });
      const claim = {
        abort,
        released,
        phase: "running",
        stopAfterTurnEnd: false
      };
      child.hostedTaskRunClaim = claim;
      let didRelease = false;
      return () => {
        if (didRelease) {
          return;
        }
        didRelease = true;
        if (child.hostedTaskRunClaim === claim) {
          child.hostedTaskRunClaim = void 0;
        }
        settleRelease();
      };
    },
    isHostedTaskRunClaimed: () => child.hostedTaskRunClaim !== void 0,
    abortHostedTaskRunClaim: async replacementClaimed => {
      const claim = child.hostedTaskRunClaim;
      if (claim === void 0) {
        return;
      }
      claim.abort({
        replacementClaimed
      });
      await claim.released;
    },
    setHostedTaskRunPhase: phase => {
      const claim = child.hostedTaskRunClaim;
      if (claim === void 0) {
        return;
      }
      claim.phase = phase;
      if (phase === "running" && claim.stopAfterTurnEnd) {
        claim.stopAfterTurnEnd = false;
        claim.abort();
      }
    }
  };
}
function hostedTaskSettingsHandles(child) {
  return {
    readHostedTaskSettings: () => child.hostedTaskSettings,
    recordHostedTaskSettings: settings => {
      child.hostedTaskSettings = {
        subagentType: settings.subagentType,
        readonly: settings.readonly,
        modelId: settings.modelId,
        modelParameters: settings.modelParameters.map(parameter => new RequestedModel_ModelParameterValue({
          id: parameter.id,
          value: parameter.value
        }))
      };
    }
  };
}