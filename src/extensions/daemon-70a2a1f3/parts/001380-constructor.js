constructor(options2) {
        this.options = options2;
        this.sessions = new Map();
        this.creatingSessionIds = new Set();
        this.deletingSessionIds = new Set();
        this.announcedSessions = new WeakSet();
        this.startingGoalContinuations = new WeakSet();
        this.sessionTitles = new Map();
        this.archivedSessionIds = new Set();
        this.catalogUpdatedAt = new Map();
        this.catalogModelIds = new Map();
        this.sessionRequestedModels = new Map();
        this.catalogWorkspaces = new Map();
        this.catalogOwningClientInstanceIds = new Map();
        this.catalogHostOwnedStorage = new Map();
        this.sessionWatchers = new AgentHostSessionWatchers();
        this.turnWatchers = new AgentHostTurnWatchers();
        this.appendSessionUpdates = new AppendSessionUpdateCoalescer({
          isLive: session => this.isLiveSessionInstance(session),
          emitUpdated: session => this.emitSessionUpdatedNow(session)
        });
        const onTitleChanged = options2.sessionCatalog?.onTitleChanged;
        if (onTitleChanged !== void 0) {
          this.unsubscribeCatalogTitleChanged = onTitleChanged((sessionId, title) => {
            this.applyExternalSessionTitle(sessionId, title);
          });
        }
        const onArchivedChanged = options2.sessionCatalog?.onArchivedChanged;
        if (onArchivedChanged !== void 0) {
          this.unsubscribeCatalogArchivedChanged = onArchivedChanged((sessionId, isArchived) => {
            this.applyExternalSessionArchived(sessionId, isArchived);
          });
        }
        const onModelChanged = options2.sessionCatalog?.onModelChanged;
        if (onModelChanged !== void 0) {
          this.unsubscribeCatalogModelChanged = onModelChanged((sessionId, modelId) => {
            this.applyExternalSessionModel(sessionId, modelId);
          });
        }
        const onHostOwnedStorageChanged = options2.sessionCatalog?.onHostOwnedStorageChanged;
        if (onHostOwnedStorageChanged !== void 0) {
          this.unsubscribeCatalogHostOwnedStorageChanged = onHostOwnedStorageChanged((sessionId, hostOwnedStorage) => {
            this.applyExternalSessionHostOwnedStorage(sessionId, hostOwnedStorage);
          });
        }
      }
      dispose() {
        this.appendSessionUpdates.cancelAll();
        this.disposePromise ??= this.disposeInternal();
        return this.disposePromise;
      }
      async deleteSession(ctx, request3) {
        this.ensureNotDisposing();
        validateSessionId(request3.sessionId);
        const session = this.sessions.get(request3.sessionId);
        if (session === void 0) {
          const existedInCatalog = await this.hasLiveOrCatalogSession(ctx, request3.sessionId);
          this.sessionWatchers.emitDeleted(request3.sessionId);
          this.catalogWorkspaces.delete(request3.sessionId);
          this.catalogOwningClientInstanceIds.delete(request3.sessionId);
          this.catalogUpdatedAt.delete(request3.sessionId);
          this.catalogModelIds.delete(request3.sessionId);
          this.sessionRequestedModels.delete(request3.sessionId);
          this.sessionTitles.delete(request3.sessionId);
          if (!existedInCatalog) {
            throw new Error(`Agent host session not found: ${request3.sessionId}`);
          }
          this.options.onSessionDeleted?.(request3.sessionId);
          return {};
        }
        const sessionIdsToDelete = this.options.subagentsAsSessions === true && session.parent === void 0 ? collectRootAndDescendantSessionIds(this.sessions, request3.sessionId) : [request3.sessionId];
        for (const sessionId of sessionIdsToDelete) {
          await this.deleteHostedSession(sessionId);
        }
        return {};
      }
      async interruptTurn(_ctx, request3) {
        this.ensureNotDisposing();
        if (request3.sessionTree === true) {
          validateSessionId(request3.sessionId);
          return {
            interrupted: interruptSessionTree(this.sessions, request3.sessionId, request3.reason, {
              initiatedBy: request3.initiatedBy
            })
          };
        }
        const session = this.getSession(request3.sessionId);
        return {
          interrupted: interruptSessionTurn(session, request3.turnId, request3.reason, {
            initiatedBy: request3.initiatedBy
          })
        };
      }
      async pauseGoal(sessionId) {
        this.ensureNotDisposing();
        if (this.options.surfaceOwnsBackgroundWakeups === true) {
          return false;
        }
        const session = this.getSession(sessionId);
        const goal = session.store.getConversationState().goalState;
        const runningTurn = findRunningTurn2(session);
        if (goal?.status === GoalStatus.ACTIVE) {
          const pauseWrite = this.pauseActiveGoal(session);
          stopGoalTurn(session, runningTurn, pauseWrite);
          return pauseWrite;
        }
        if (runningTurn === void 0) {
          return false;
        }
        runningTurn.pauseGoalOnceActive = true;
        return true;
      }
      async resumeGoal(sessionId) {
        this.ensureNotDisposing();
        if (this.options.surfaceOwnsBackgroundWakeups === true) {
          return false;
        }
        const session = this.getSession(sessionId);
        let goal = session.store.getConversationState().goalState;
        const runningTurn = findRunningTurn2(session);
        if (runningTurn !== void 0) {
          runningTurn.pauseGoalOnceActive = false;
        }
        if (goal?.status === GoalStatus.PAUSED) {
          goal = resumeGoalAndStartClock(goal);
          session.goalRevision.advance();
          if (!(await writeGoalState(session, goal))) {
            return false;
          }
          const pausedTurn = findRunningTurn2(session);
          if (pausedTurn?.goalPauseInterruption !== void 0) {
            pausedTurn.goalPauseInterruption.resumeGoalAfterTurn = true;
          }
        }
        if (goal?.status !== GoalStatus.ACTIVE) {
          return false;
        }
        this.startGoalContinuationIfReady(session);
        return true;
      }
      async cancelQueuedTurn(_ctx, request3) {
        this.ensureNotDisposing();
        const session = this.getSession(request3.sessionId);
        const cancelled = cancelQueuedSessionTurn(session, request3.turnId, request3.reason, {
          initiatedBy: request3.initiatedBy
        });
        if (cancelled) {
          this.emitSessionUpdated(session);
        }
        return {
          cancelled
        };
      }
      async respondToInteraction(_ctx, request3) {
        this.ensureNotDisposing();
        const registry2 = this.getSession(request3.sessionId).interactionRegistry;
        const {
          answer
        } = request3;
        return {
          status: answer.case === "interactionResponse" ? registry2.respond(request3.interactionId, answer.value) : registry2.respondToHostQuestion(request3.interactionId, answer)
        };
      }
      watchSessionInteractions(ctx, request3) {
        this.ensureNotDisposing();
        return this.getSession(request3.sessionId).interactionRegistry.watch(ctx);
      }
      async createSession(ctx, request3, options2) {
        this.ensureNotDisposing();
        this.reserveSessionId(request3.sessionId);
        try {
          return await this.createReservedSession(ctx, request3, {
            ...(options2?.parent === void 0 ? {} : {
              parent: options2.parent
            }),
            initialHistoryMode: options2?.initialHistoryMode
          });
        } finally {
          this.creatingSessionIds.delete(request3.sessionId);
        }
      }
      async forkSession(ctx, request3) {
        this.ensureNotDisposing();
        const workspace = resolveForkWorkspace(request3);
        await this.ensureSessionLoaded(ctx, request3.sessionId);
        const source = this.getSession(request3.sessionId);
        const destinationSessionId = crypto.randomUUID();
        this.reserveSessionId(destinationSessionId);
        const reservedChildIds = [];
        const createdSessionIds = [];
        let plannedChildren = [];
        try {
          const history = getSessionHistoryForFork(source, request3.throughTurnId);
          plannedChildren = await planChildForks(ctx, {
            listLiveSessions: () => this.sessions.values(),
            getSession: sessionId => this.sessions.get(sessionId),
            sessionCatalog: this.options.sessionCatalog,
            reserveSessionId: sessionId => this.reserveSessionId(sessionId)
          }, {
            source,
            copiedHistory: history,
            destinationParentSessionId: destinationSessionId,
            destinationRootSessionId: destinationSessionId,
            includeCurrentChildren: request3.throughTurnId === void 0,
            idRemap: new Map(),
            visiting: new Set(),
            reservedChildIds
          });
          let forkStore;
          try {
            forkStore = await source.store.createFork(ctx, {
              sessionId: destinationSessionId,
              initialHistory: history,
              ...(workspace === void 0 ? {} : {
                workspace
              })
            });
            if (this.sessionRequestedModels.has(source.sessionId)) {
              this.sessionRequestedModels.set(destinationSessionId, this.sessionRequestedModels.get(source.sessionId));
            }
            const forkOptions = forkSessionOptions(source.sessionOptions, workspace);
            await this.createReservedSession(ctx, {
              sessionId: destinationSessionId,
              initialHistory: history,
              ...(forkOptions === void 0 ? {} : {
                sessionOptions: forkOptions
              }),
              ...(source.owningClientInstanceId === void 0 ? {} : {
                owningClientInstanceId: source.owningClientInstanceId
              })
            }, {
              forkedFromSessionId: source.sessionId
            }, forkStore);
            createdSessionIds.push(destinationSessionId);
            await createPlannedChildForks(ctx, plannedChildren, createdSessionIds, async (childCtx, child) => {
              const childOptions = forkSessionOptions(child.sessionOptions, workspace);
              await this.createReservedSession(childCtx, {
                sessionId: child.destinationSessionId,
                initialHistory: child.history,
                ...(childOptions === void 0 ? {} : {
                  sessionOptions: childOptions
                }),
                ...(child.owningClientInstanceId === void 0 ? {} : {
                  owningClientInstanceId: child.owningClientInstanceId
                })
              }, {
                forkedFromSessionId: child.sourceSessionId,
                parent: {
                  parentSessionId: child.destinationParentSessionId,
                  parentToolCallId: child.parentToolCallId,
                  rootSessionId: child.destinationRootSessionId
                }
              }, child.store);
            });
          } catch (error3) {
            this.sessionRequestedModels.delete(destinationSessionId);
            await rollbackForkCreates(ctx, createdSessionIds, plannedChildren, async (deleteCtx, sessionId) => {
              await this.deleteSession(deleteCtx, {
                sessionId
              });
            }, sessionId => this.sessions.has(sessionId));
            if (forkStore !== void 0 && !createdSessionIds.includes(destinationSessionId)) {
              await forkStore.dispose?.();
            }
            throw error3;
          }
          return {
            sessionId: destinationSessionId
          };
        } finally {
          this.creatingSessionIds.delete(destinationSessionId);
          for (const childId of reservedChildIds) {
            this.creatingSessionIds.delete(childId);
          }
        }
      }
      async createReservedSession(ctx, request3, lineage, sessionStore, sharedBlobStore) {
        const {
          session,
          events
        } = await this.options.createHostedSession(ctx, request3, sessionStore, {
          ...(lineage?.parent === void 0 ? {} : {
            parent: lineage.parent
          }),
          ...(lineage?.forkedFromSessionId === void 0 ? {} : {
            forkedFromSessionId: lineage.forkedFromSessionId
          }),
          initialHistoryMode: lineage?.initialHistoryMode,
          hostHooks: {
            queueBackgroundWakeup: completions => {
              this.queueHostOwnedBackgroundWakeup(request3.sessionId, completions);
            },
            createChildSession: async (childCtx, childRequest, childOptions, _childSharedBlobStore) => {
              const existing = await ensureChildSessionForReattach(this.sessionTreeHost(), childCtx, childRequest.sessionId, childOptions?.parent, childOptions?.adoptVerifiedDurableChild === true);
              if (existing !== void 0) {
                return existing;
              }
              if (childOptions?.requireExistingChild === true) {
                const named = await findModelNamedChild(this.sessionTreeHost(), childCtx, childRequest.sessionId, childOptions.parent);
                if (named === void 0) {
                  throw new Error(`Subagent ${childRequest.sessionId} not found.`);
                }
                return named;
              }
              const sessionOptions = mergeSessionOptions(request3.sessionOptions, childRequest.sessionOptions);
              const owningClientInstanceId = childRequest.owningClientInstanceId ?? childRequest.clientInstanceId ?? request3.owningClientInstanceId ?? request3.clientInstanceId;
              const mergedChildRequest = {
                ...childRequest,
                ...(sessionOptions === void 0 ? {} : {
                  sessionOptions
                }),
                ...(owningClientInstanceId === void 0 ? {} : {
                  owningClientInstanceId
                })
              };
              if (childRequest.initialHistory === void 0) {
                await this.createSession(childCtx, mergedChildRequest, childOptions);
              } else {
                this.reserveSessionId(childRequest.sessionId);
                let childStore;
                try {
                  childStore = await this.getSession(request3.sessionId).store.createFork(childCtx, {
                    sessionId: childRequest.sessionId,
                    initialHistory: childRequest.initialHistory
                  });
                  await this.createReservedSession(childCtx, mergedChildRequest, childOptions?.parent === void 0 ? void 0 : {
                    parent: childOptions.parent
                  }, childStore);
                  childStore = void 0;
                } finally {
                  await childStore?.dispose?.();
                  this.creatingSessionIds.delete(childRequest.sessionId);
                }
              }
              return this.getSession(childRequest.sessionId);
            }
          }
        }, sharedBlobStore);
        session.forkedFromSessionId = lineage?.forkedFromSessionId;
        events.setOnAppend(event => {
          touchSessionActivity(session);
          this.appendSessionUpdates.schedule(session);
          this.turnWatchers.note(session, event);
        });
        session.onAwaitingInputChanged = () => this.emitSessionUpdated(session);
        session.onBackgroundWorkChanged = () => this.emitSessionUpdated(session);
        session.onCheckpointApplied = () => {
          const runningTurn = findRunningTurn2(session);
          if (runningTurn?.pauseGoalOnceActive === true && session.store.getConversationState().goalState?.status === GoalStatus.ACTIVE) {
            runningTurn.pauseGoalOnceActive = false;
            const pauseWrite = this.pauseActiveGoal(session);
            stopGoalTurn(session, runningTurn, pauseWrite);
          }
        };
        await this.restoreSessionRequestedModel(ctx, session);
        this.sessions.set(request3.sessionId, session);
        session.store.markLive?.();
        const owner = session.owningClientInstanceId?.trim();
        if (owner !== void 0 && owner.length > 0) {
          this.catalogOwningClientInstanceIds.set(request3.sessionId, owner);
        }
        if (session.sessionOptions?.workspacePaths !== void 0) {
          this.rememberCatalogWorkspace({
            sessionId: request3.sessionId,
            workspace: {
              workspacePaths: session.sessionOptions.workspacePaths,
              worktreeMainPath: session.sessionOptions.worktreeMainPath
            }
          });
        }
        this.emitSessionUpdatedNow(session);
        return {};
      }
      hasHostedSession(sessionId) {
        if (this.creatingSessionIds.has(sessionId)) {
          return true;
        }
        return this.hasLiveSession(sessionId);
      }
      hasLiveSession(sessionId) {
        const session = this.sessions.get(sessionId);
        return session !== void 0 && session.deleted !== true;
      }
      servingModule() {
        return this.options.servingModule?.current();
      }
      onDidChangeServingModule(listener) {
        return this.options.servingModule?.onDidChange(listener) ?? (() => {});
      }
      async hasSession(_ctx, request3) {
        return {
          exists: this.hasHostedSession(request3.sessionId)
        };
      }
      countHostedSessions() {
        let count2 = 0;
        for (const session of this.sessions.values()) {
          if (session.deleted !== true) {
            count2 += 1;
          }
        }
        for (const sessionId of this.creatingSessionIds) {
          const existing = this.sessions.get(sessionId);
          if (existing === void 0 || existing.deleted === true) {
            count2 += 1;
          }
        }
        count2 += this.deletingSessionIds.size;
        return count2;
      }
      async listSessions(ctx, request3) {
        return {
          sessions: await this.listSessionSummaries(ctx, request3)
        };
      }
      watchSessions(ctx, request3) {
        const listRequest = request3 === void 0 ? void 0 : {
          workspacePathsFilter: request3.workspacePathsFilter,
          matchAnyWorkspaceRoot: request3.matchAnyWorkspaceRoot,
          ownerClientInstanceId: request3.ownerClientInstanceId,
          includeOwnerUnrootedSessions: request3.includeOwnerUnrootedSessions
        };
        const filtered = requestHasWorkspaceOrOwnerFilter(listRequest);
        return this.sessionWatchers.subscribe(ctx, () => this.listSessionSummaries(ctx, listRequest), filtered ? identity => matchesWorkspaceAndOwnerFilter(identity, listRequest) : void 0);
      }
      async listWorkspaces(ctx, _request) {
        const entries = await this.options.workspaceCatalog?.listWorkspaces(ctx);
        if (entries === void 0) {
          throw new AgentHostWorkspaceListUnsupportedError();
        }
        return {
          workspaces: toWorkspaceListRows(entries)
        };
      }
      async setSessionTitle(ctx, request3) {
        this.ensureNotDisposing();
        validateSessionId(request3.sessionId);
        if (!(await this.hasLiveOrCatalogSession(ctx, request3.sessionId))) {
          throw new Error(`Agent host session not found: ${request3.sessionId}`);
        }
        const title = request3.title;
        if (title === void 0) {
          await this.options.sessionCatalog?.setTitle?.(ctx, request3.sessionId, void 0);
          this.emitSessionCatalogFieldsUpdated(request3.sessionId);
          return;
        }
        this.sessionTitles.set(request3.sessionId, title);
        const live = this.sessions.get(request3.sessionId);
        if (live !== void 0 && live.deleted !== true) {
          live.title = title;
        }
        await this.options.sessionCatalog?.setTitle?.(ctx, request3.sessionId, title);
        this.emitSessionCatalogFieldsUpdated(request3.sessionId);
      }
      async restoreSessionRequestedModel(ctx, session) {
        if (!this.sessionRequestedModels.has(session.sessionId)) {
          const loaded = await this.options.sessionCatalog?.getRequestedModel?.(ctx, session.sessionId);
          if (loaded !== void 0 && loaded.modelId.trim().length > 0) {
            this.sessionRequestedModels.set(session.sessionId, loaded);
          }
        }
        adoptRequestedModel(session, this.sessionRequestedModels.get(session.sessionId));
      }
      async sendMessage(ctx, request3) {
        return this.sendAction(ctx, {
          sessionId: request3.sessionId,
          action: buildUserMessageAction(request3.text, request3.messageId),
          modelId: request3.modelId,
          modelDetails: request3.modelDetails,
          requestedModel: request3.requestedModel,
          turnOptions: request3.turnOptions,
          clientInstanceId: request3.clientInstanceId
        });
      }
      async sendAction(ctx, request3, options2) {
        this.ensureNotDisposing();
        if (hasSendNowRequestFields(request3) && request3.action.action.case !== "userMessageAction") {
          throw new AgentHostSendNowRequiresUserMessageError();
        }
        turnToolRestriction(request3.turnOptions);
        const session = this.getSession(request3.sessionId);
        const replacedTurnId = request3.replaceQueuedTurnId;
        const host = {
          getSendNowBehavior: this.options.getSendNowBehavior,
          emitSessionUpdated: hosted => this.emitSessionUpdated(hosted),
          enqueueOrStartAction: (enqueueCtx, enqueueRequest, turnId2, enqueueOptions) => this.enqueueOrStartAction(enqueueCtx, enqueueRequest, turnId2, {
            ...options2,
            ...enqueueOptions
          })
        };
        if (replacedTurnId !== void 0 && replacedTurnId !== "") {
          return sendReplacingQueuedTurn({
            session,
            request: request3,
            turnId: replacedTurnId,
            host
          });
        }
        const proposedTurnId = request3.action !== void 0 && isInjectContextAction(request3.action) ? void 0 : request3.turnOptions?.generationUuid;
        const resolution = resolveTurnId(ctx, session, proposedTurnId);
        if (resolution.kind === "known") {
          return {
            turnId: resolution.turnId,
            deliveredAs: AgentHostSendDelivery.QUEUE
          };
        }
        const {
          turnId
        } = resolution;
        if (wantsSendNow(request3)) {
          return tryPreferredSendNowSteer(session, request3, host.getSendNowBehavior) ?? sendInterruptingThenEnqueue({
            ctx,
            session,
            request: request3,
            turnId,
            host
          });
        }
        return this.enqueueOrStartAction(ctx, request3, turnId, options2);
      }
      enqueueOrStartAction(ctx, request3, turnId, options2) {
        const session = this.getSession(request3.sessionId);
        const send = request3.action === void 0 ? void 0 : resolveSendBehavior(session, request3.action);
        if (send?.kind === "steer") {
          return {
            turnId: send.turnId,
            deliveredAs: AgentHostSendDelivery.STEERED
          };
        }
        if (send?.kind === "reject") {
          throw new Error(`Agent host rejected context injection: ${send.reason}`);
        }
        const existingWakeupTurnId = findExistingBackgroundWakeupTurn(session, request3.action);
        if (existingWakeupTurnId !== void 0) {
          return {
            turnId: existingWakeupTurnId,
            deliveredAs: AgentHostSendDelivery.QUEUE
          };
        }
        const hostRunOptions = toRunOptions(request3.turnOptions);
        const runOptions = request3.requestedModel === void 0 ? hostRunOptions : {
          ...hostRunOptions,
          requestedModel: request3.requestedModel
        };
        const modelDetails = request3.modelDetails ?? (request3.requestedModel === void 0 ? this.options.createModelDetails?.(request3.modelId) ?? createDefaultModelDetails(request3.modelId) : void 0);
        touchSessionActivity(session);
        session.lastTurnModel = nextLastTurnModel({
          previous: session.lastTurnModel,
          request: {
            ...(request3.modelId === void 0 ? {} : {
              modelId: request3.modelId
            }),
            ...(modelDetails === void 0 ? {} : {
              modelDetails
            }),
            ...(request3.requestedModel === void 0 ? {} : {
              requestedModel: request3.requestedModel
            }),
            ...(request3.turnOptions === void 0 ? {} : {
              turnOptions: request3.turnOptions
            }),
            ...(request3.requestContextDecoration === void 0 ? {} : {
              requestContextDecoration: request3.requestContextDecoration
            })
          }
        });
        if (options2?.preserveRequestedModel !== true) {
          session.catalogRestoredRequestedModel = false;
          this.recordSessionRequestedModel(ctx, session.sessionId, request3.requestedModel);
        }
        rememberBackgroundWakeupTurn(session, request3.action, turnId);
        queueSessionTurn({
          ctx,
          request: send?.kind === "enqueue" ? {
            ...request3,
            action: send.action
          } : request3,
          session,
          turnId,
          modelDetails,
          runOptions,
          onSessionUpdated: hostedSession => this.emitSessionUpdated(hostedSession),
          onTurnFinished: (hostedSession, outcome, interruptedBy, goalPauseInterruption) => {
            this.maybeStartGoalContinuation(hostedSession, outcome, interruptedBy, goalPauseInterruption);
          },
          ...(options2?.insertAtHead === true ? {
            insertAtHead: true
          } : {}),
          ...(this.options.beginSteerHandoff === void 0 ? {} : {
            beginSteerHandoff: this.options.beginSteerHandoff
          })
        });
        return {
          turnId,
          deliveredAs: AgentHostSendDelivery.QUEUE
        };
      }
      watchSessionBackgroundWork(ctx, request3) {
        const session = this.getSession(request3.sessionId);
        const filter3 = {
          kind: toRegistryKindFilter(request3.kind),
          state: toRegistryStateFilter(request3.state),
          ownerId: request3.ownerId ?? void 0
        };
        return session.backgroundWorkWatchers.subscribe(ctx, () => session.backgroundWorkRegistry.listWork(filter3).map(toAgentHostBackgroundWork));
      }
      watchSessionTurnLifecycle(ctx, request3) {
        return this.getSession(request3.sessionId).turnLifecycleWatchers.subscribe(ctx);
      }
      watchTurns(ctx, request3) {
        this.ensureNotDisposing();
        return this.turnWatchers.subscribe(ctx, request3);
      }
      async abortBackgroundWork(_ctx, request3) {
        const session = this.getSession(request3.sessionId);
        return {
          aborted: session.backgroundWorkRegistry.abortWork(request3.workId)
        };
      }
      async abortAllBackgroundWork(_ctx, request3) {
        const session = this.getSession(request3.sessionId);
        return {
          abortedCount: session.backgroundWorkRegistry.abortAllWork({
            kind: toRegistryKindFilter(request3.kind),
            state: toRegistryStateFilter(request3.state),
            ownerId: request3.ownerId ?? void 0
          })
        };
      }
      attachSession(ctx, request3) {
        this.ensureNotDisposing();
        return this.attachSessionInternal(ctx, request3);
      }
      async *attachSessionInternal(ctx, request3) {
        await this.ensureSessionLoaded(ctx, request3.sessionId);
        const session = this.getSession(request3.sessionId);
        this.startGoalContinuationIfReady(session);
        yield* session.events.subscribe(ctx, request3.lastEventId, {
          backgroundTaskCompletionsOnly: request3.backgroundTaskCompletionsOnly === true,
          turnId: request3.turnId
        });
      }
      async getSessionBlobs(ctx, request3) {
        this.ensureNotDisposing();
        if (request3.blobIds.length > MAX_SESSION_BLOBS_PER_REQUEST) {
          throw new Error(`blobIds must be at most ${MAX_SESSION_BLOBS_PER_REQUEST} per request, got ${request3.blobIds.length}`);
        }
        if (request3.blobIds.some(id => id.byteLength > MAX_SESSION_BLOB_ID_BYTES)) {
          throw new Error(`blobIds must be at most ${MAX_SESSION_BLOB_ID_BYTES} bytes each`);
        }
        await this.ensureSessionLoaded(ctx, request3.sessionId);
        const session = this.getSession(request3.sessionId);
        return readSessionBlobs(ctx, session.store.getBlobStore(), request3.blobIds, request3.maxResponseBytes);
      }
      readFile(ctx, request3) {
        this.ensureNotDisposing();
        return readFileInternal(ctx, request3);
      }
      sessionTreeHost() {
        return {
          sessions: this.sessions,
          sessionCatalog: this.options.sessionCatalog,
          allowAncestorSubagentFollowups: this.options.allowAncestorSubagentFollowups === true,
          ensureSessionLoaded: (ctx, sessionId) => this.ensureSessionLoaded(ctx, sessionId),
          emitSessionUpdated: session => this.emitSessionUpdated(session)
        };
      }
      async ensureSessionLoaded(ctx, sessionId) {
        validateSessionId(sessionId);
        const existing = this.sessions.get(sessionId);
        if (existing !== void 0 && existing.deleted !== true) {
          return;
        }
        if (existing?.deleted === true) {
          return;
        }
        const catalog = this.options.sessionCatalog;
        if (catalog?.ensureLoaded === void 0) {
          return;
        }
        const loaded = await catalog.ensureLoaded(ctx, sessionId);
        if (!loaded) {
          return;
        }
        const session = this.sessions.get(sessionId);
        if (session === void 0 || session.deleted === true) {
          throw new Error(`Agent host session catalog ensureLoaded returned true but session is not hosted: ${sessionId}`);
        }
      }
      async disposeInternal() {
        let firstError;
        this.unsubscribeCatalogTitleChanged?.();
        this.unsubscribeCatalogArchivedChanged?.();
        this.unsubscribeCatalogModelChanged?.();
        this.unsubscribeCatalogHostOwnedStorageChanged?.();
        const sessions = [...this.sessions.values()];
        this.appendSessionUpdates.cancelAll();
        for (const session of sessions) {
          session.disposing = true;
          const waitingTurnIds = session.interactionRegistry.close("Agent host is disposing");
          for (const turnId of waitingTurnIds) {
            interruptSessionTurn(session, turnId, "Agent host is disposing", {
              immediate: true,
              initiatedBy: AgentHostTurnInterruptInitiator.HOST
            });
          }
          cancelAllQueuedSessionTurns(session, "Agent host is disposing");
          for (const abortHostedTaskTurn of [...session.hostedTaskTurnAborts.values()]) {
            abortHostedTaskTurn("Agent host is disposing", {
              immediate: true,
              initiatedBy: AgentHostTurnInterruptInitiator.HOST
            });
          }
          releaseHostedTaskTurns(session);
        }
        for (const session of sessions) {
          try {
            await session.turnChain;
          } catch (error3) {
            firstError ??= error3;
          }
        }
        for (const session of sessions) {
          session.events.close();
          session.backgroundWorkWatchers.close();
          session.turnLifecycleWatchers.close();
          this.turnWatchers.noteSessionClosed(session, "Agent host is disposing");
        }
        this.turnWatchers.close();
        for (const session of sessions) {
          try {
            await session.disposeResources();
          } catch (error3) {
            firstError ??= error3;
          }
          try {
            await session.store.dispose?.();
          } catch (error3) {
            firstError ??= error3;
          }
        }
        try {
          await this.options.dispose?.();
        } catch (error3) {
          firstError ??= error3;
        }
        if (firstError !== void 0) {
          throw firstError;
        }
      }
      getSession(sessionId) {
        validateSessionId(sessionId);
        const session = this.sessions.get(sessionId);
        if (session === void 0 || session.deleted) {
          throw new Error(`Agent host session not found: ${sessionId}`);
        }
        return session;
      }
      async listSessionSummaries(ctx, request3) {
        const limit = resolveSessionListLimit(request3?.limit);
        const limitedRequest = {
          ...request3,
          limit
        };
        const catalog = this.options.sessionCatalog;
        const catalogModelIdsWhenListStarted = new Map(this.catalogModelIds);
        const matchesCatalogEntry = entry => matchesParentListFilter(entry.parent, request3) && matchesWorkspaceAndOwnerFilter(this.catalogEntryFilterIdentity(entry), request3);
        const catalogEntries = catalog === void 0 ? [] : await catalog.listSessions(ctx, limitedRequest, matchesCatalogEntry);
        const catalogModelIdsWhenListReturned = new Map(this.catalogModelIds);
        this.seedCatalogSessionMetadata(catalogEntries, request3);
        restoreCatalogModelsAdoptedDuringList({
          catalogModelIds: this.catalogModelIds,
          beforeList: catalogModelIdsWhenListStarted,
          afterList: catalogModelIdsWhenListReturned
        });
        const liveById = new Map();
        for (const session of this.sessions.values()) {
          if (session.deleted === true) {
            continue;
          }
          if (!matchesParentListFilter(session.parent, request3)) {
            continue;
          }
          if (!matchesWorkspaceAndOwnerFilter(this.sessionFilterIdentity(session), request3)) {
            continue;
          }
          if (!hasListableHistory(session)) {
            continue;
          }
          if (this.archivedSessionIds.has(session.sessionId)) {
            continue;
          }
          liveById.set(session.sessionId, this.toSessionSummary(session));
        }
        if (catalog === void 0) {
          return [...liveById.values()].sort(compareSessionRecency).slice(0, limit);
        }
        const merged = new Map();
        for (const entry of catalogEntries) {
          if (!matchesCatalogEntry(entry)) {
            continue;
          }
          if (liveById.has(entry.sessionId)) {
            continue;
          }
          merged.set(entry.sessionId, toCatalogSessionSummary(entry, this.catalogMirrors()));
        }
        for (const [sessionId, summary] of liveById) {
          merged.set(sessionId, summary);
        }
        return [...merged.values()].sort(compareSessionRecency).slice(0, limit);
      }