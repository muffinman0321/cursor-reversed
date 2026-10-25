seedCatalogSessionMetadata(catalogEntries, request3) {
        for (const entry of catalogEntries) {
          if (!matchesParentListFilter(entry.parent, request3)) {
            continue;
          }
          if (entry.updatedAt !== void 0 && !Number.isNaN(new Date(entry.updatedAt).getTime())) {
            this.catalogUpdatedAt.set(entry.sessionId, entry.updatedAt);
          }
          const catalogModelId = entry.modelId?.trim();
          if (catalogModelId !== void 0 && catalogModelId.length > 0) {
            this.catalogModelIds.set(entry.sessionId, catalogModelId);
          } else {
            this.catalogModelIds.delete(entry.sessionId);
          }
          if (entry.requestedModel?.modelId.trim() && !this.sessionRequestedModels.has(entry.sessionId)) {
            this.sessionRequestedModels.set(entry.sessionId, entry.requestedModel);
            const liveSession2 = this.sessions.get(entry.sessionId);
            if (liveSession2 !== void 0) {
              adoptRequestedModel(liveSession2, entry.requestedModel);
            }
          }
          const catalogWorkspace = entry.workspace === void 0 ? void 0 : toWorkspaceRow(entry.workspace);
          if (catalogWorkspace !== void 0) {
            this.rememberCatalogWorkspace({
              sessionId: entry.sessionId,
              workspace: catalogWorkspace
            });
          }
          const catalogOwner = entry.owningClientInstanceId?.trim();
          if (catalogOwner !== void 0 && catalogOwner.length > 0) {
            this.catalogOwningClientInstanceIds.set(entry.sessionId, catalogOwner);
          }
          if (entry.hostOwnedStorage === true && !this.catalogHostOwnedStorage.has(entry.sessionId)) {
            this.catalogHostOwnedStorage.set(entry.sessionId, true);
          }
          const catalogTitle = entry.title?.trim();
          if (catalogTitle !== void 0 && catalogTitle.length > 0) {
            if (!this.sessionTitles.has(entry.sessionId)) {
              this.sessionTitles.set(entry.sessionId, catalogTitle);
            }
          }
          const liveSession = this.sessions.get(entry.sessionId);
          if (liveSession !== void 0 && liveSession.deleted !== true && liveSession.title === void 0 && catalogTitle !== void 0) {
            liveSession.title = catalogTitle;
          }
        }
      }
      catalogMirrors() {
        return {
          titles: this.sessionTitles,
          updatedAt: this.catalogUpdatedAt,
          modelIds: this.catalogModelIds,
          requestedModels: this.sessionRequestedModels,
          workspaces: this.catalogWorkspaces
        };
      }
      rememberCatalogWorkspace({
        sessionId,
        workspace
      }) {
        const previous = this.catalogWorkspaces.get(sessionId);
        const sameRoots2 = previous !== void 0 && previous.workspacePaths.length === workspace.workspacePaths.length && previous.workspacePaths.every((path57, index) => path57 === workspace.workspacePaths[index]);
        const displayPath = workspace.displayPath ?? (sameRoots2 ? previous.displayPath : void 0);
        this.catalogWorkspaces.set(sessionId, {
          workspacePaths: workspace.workspacePaths,
          ...(workspace.worktreeMainPath === void 0 ? {} : {
            worktreeMainPath: workspace.worktreeMainPath
          }),
          ...(displayPath === void 0 ? {} : {
            displayPath
          })
        });
      }
      sessionFilterIdentity(session) {
        return liveSessionFilterIdentity(session, {
          sessions: this.sessions,
          catalogWorkspaces: this.catalogWorkspaces,
          catalogOwningClientInstanceIds: this.catalogOwningClientInstanceIds
        });
      }
      catalogEntryFilterIdentity(entry) {
        const workspace = entry.workspace === void 0 ? void 0 : toWorkspaceRow(entry.workspace);
        const owner = entry.owningClientInstanceId?.trim();
        return catalogSessionFilterIdentity({
          sessionId: entry.sessionId,
          ...(entry.parent === void 0 ? {} : {
            parent: entry.parent
          }),
          ...(workspace === void 0 ? {} : {
            workspacePaths: workspace.workspacePaths
          }),
          ...(owner === void 0 || owner.length === 0 ? {} : {
            owningClientInstanceId: owner
          })
        }, {
          catalogWorkspaces: this.catalogWorkspaces,
          catalogOwningClientInstanceIds: this.catalogOwningClientInstanceIds
        });
      }
      toSessionSummary(session) {
        return toLiveSessionSummary(session, this.catalogMirrors(), this.options.userHomeDirectory);
      }
      applyExternalSessionTitle(sessionId, title) {
        if (this.disposePromise !== void 0) {
          return;
        }
        const previous = this.sessionTitles.get(sessionId);
        if (previous === title) {
          return;
        }
        this.sessionTitles.set(sessionId, title);
        const live = this.sessions.get(sessionId);
        if (live !== void 0 && live.deleted !== true) {
          live.title = title;
        }
        this.emitSessionCatalogFieldsUpdated(sessionId);
      }
      recordSessionRequestedModel(ctx, sessionId, requestedModel) {
        const next = toSessionRequestedModel(requestedModel);
        this.sessionRequestedModels.set(sessionId, next);
        const warn2 = error3 => {
          logger126.warn(createContext(), "Persisting the session's requested model failed", {
            sessionId,
            error: error3
          });
        };
        try {
          this.options.sessionCatalog?.setRequestedModel?.(ctx, sessionId, next)?.catch(warn2);
        } catch (error3) {
          warn2(error3);
        }
      }
      applyExternalSessionModel(sessionId, modelId) {
        if (this.disposePromise !== void 0) {
          return;
        }
        const trimmed = modelId?.trim();
        const next = trimmed ? trimmed : void 0;
        if (this.catalogModelIds.get(sessionId) === next) {
          return;
        }
        if (next === void 0) {
          this.catalogModelIds.delete(sessionId);
        } else {
          this.catalogModelIds.set(sessionId, next);
        }
        this.emitSessionCatalogFieldsUpdated(sessionId);
      }
      applyExternalSessionArchived(sessionId, isArchived) {
        if (this.disposePromise !== void 0) {
          return;
        }
        if (this.archivedSessionIds.has(sessionId) === isArchived) {
          return;
        }
        const live = this.sessions.get(sessionId);
        if (isArchived) {
          this.archivedSessionIds.add(sessionId);
          if (live !== void 0) {
            this.announcedSessions.delete(live);
          }
          this.sessionWatchers.emitDeleted(sessionId);
          return;
        }
        this.archivedSessionIds.delete(sessionId);
        if (live !== void 0 && this.isLiveSessionInstance(live)) {
          this.emitSessionUpdatedNow(live);
          return;
        }
        const catalogSummary = toCatalogSessionSummary({
          sessionId
        }, this.catalogMirrors());
        this.sessionWatchers.emitAdded(catalogSummary, this.catalogEntryFilterIdentity({
          sessionId
        }));
      }
      applyExternalSessionHostOwnedStorage(sessionId, hostOwnedStorage) {
        if (this.disposePromise !== void 0) {
          return;
        }
        const known = this.catalogHostOwnedStorage.get(sessionId) ?? false;
        this.catalogHostOwnedStorage.set(sessionId, hostOwnedStorage);
        if (known === hostOwnedStorage) {
          return;
        }
        const live = this.sessions.get(sessionId);
        if (live !== void 0 && this.isLiveSessionInstance(live)) {
          this.emitSessionUpdated(live);
          return;
        }
        if (!hostOwnedStorage) {
          this.sessionWatchers.emitDeleted(sessionId);
          return;
        }
        if (!this.archivedSessionIds.has(sessionId)) {
          this.sessionWatchers.emitAdded(toCatalogSessionSummary({
            sessionId
          }, this.catalogMirrors()), this.catalogEntryFilterIdentity({
            sessionId
          }));
        }
      }
      emitSessionCatalogFieldsUpdated(sessionId) {
        if (this.disposePromise !== void 0) {
          return;
        }
        if (this.archivedSessionIds.has(sessionId)) {
          return;
        }
        const live = this.sessions.get(sessionId);
        if (live !== void 0 && this.isLiveSessionInstance(live) && this.announcedSessions.has(live)) {
          this.emitSessionUpdated(live);
          return;
        }
        const catalogSummary = toCatalogSessionSummary({
          sessionId
        }, this.catalogMirrors());
        this.sessionWatchers.emitUpdated(catalogSummary, this.catalogEntryFilterIdentity({
          sessionId
        }));
      }
      queueHostOwnedBackgroundWakeup(sessionId, completions) {
        if (completions.length === 0 || this.options.surfaceOwnsBackgroundWakeups === true) {
          return;
        }
        const session = this.sessions.get(sessionId);
        if (session === void 0 || session.deleted) {
          return;
        }
        const action = buildBackgroundTaskCompletionAction(completions);
        const existingTurnId = findExistingBackgroundWakeupTurn(session, action);
        if (existingTurnId !== void 0) {
          return;
        }
        void this.startHostOwnedBackgroundWakeupTurn(session, action);
      }
      isSessionReadyForFollowUp(session) {
        return this.isLiveSessionInstance(session) && computeSessionStatus(session) === AgentHostSessionStatus.IDLE;
      }
      maybeStartGoalContinuation(session, outcome, interruptedBy, goalPauseInterruption) {
        if (interruptedBy === AgentHostTurnInterruptInitiator.USER_STOP) {
          if (goalPauseInterruption === void 0) {
            void this.pauseActiveGoal(session);
          } else if (goalPauseInterruption.resumeGoalAfterTurn) {
            this.startGoalContinuationIfReady(session);
          }
          return;
        }
        if (outcome === AgentHostTurnOutcome.COMPLETED) {
          this.startGoalContinuationIfReady(session);
        }
      }
      startGoalContinuationIfReady(session) {
        if (this.options.surfaceOwnsBackgroundWakeups === true) {
          return;
        }
        if (!this.isSessionReadyForFollowUp(session)) {
          return;
        }
        if (evaluateGoalContinuation(buildGoalContinuationSnapshot(session)) === void 0) {
          return;
        }
        void this.startGoalContinuationTurn(session);
      }
      pauseActiveGoal(session) {
        const storedGoal = session.store.getConversationState().goalState;
        if (storedGoal?.status !== GoalStatus.ACTIVE || !this.isLiveSessionInstance(session)) {
          return Promise.resolve(false);
        }
        session.goalRevision.advance();
        return writeGoalState(session, pauseGoalAndStopClock(storedGoal));
      }
      async startGoalContinuationTurn(session) {
        if (this.startingGoalContinuations.has(session)) {
          return;
        }
        this.startingGoalContinuations.add(session);
        try {
          await this.sendAction(createContext(), buildGoalContinuationRequest(session), {
            preserveRequestedModel: true
          });
        } catch (error3) {
          logger126.warn(createContext(), "Agent host goal continuation failed", {
            sessionId: session.sessionId,
            error: error3
          });
        } finally {
          this.startingGoalContinuations.delete(session);
        }
      }
      async startHostOwnedBackgroundWakeupTurn(session, action) {
        try {
          await this.sendAction(createContext(), buildHostOwnedWakeupRequest(session, action), {
            preserveRequestedModel: true
          });
        } catch (error3) {
          logger126.warn(createContext(), "Host-owned background wakeup failed", {
            sessionId: session.sessionId,
            error: error3
          });
        }
      }
      emitSessionUpdated(session) {
        this.appendSessionUpdates.cancel(session);
        this.emitSessionUpdatedNow(session);
      }
      emitSessionUpdatedNow(session) {
        if (!this.isLiveSessionInstance(session)) {
          return;
        }
        if (this.archivedSessionIds.has(session.sessionId)) {
          return;
        }
        if (this.announcedSessions.has(session)) {
          this.sessionWatchers.emitUpdated(this.toSessionSummary(session), this.sessionFilterIdentity(session));
          return;
        }
        if (!hasListableHistory(session)) {
          return;
        }
        this.announcedSessions.add(session);
        this.sessionWatchers.emitAdded(this.toSessionSummary(session), this.sessionFilterIdentity(session));
      }
      isLiveSessionInstance(session) {
        return this.disposePromise === void 0 && !session.deleted && this.sessions.get(session.sessionId) === session;
      }
      async deleteHostedSession(sessionId) {
        validateSessionId(sessionId);
        const session = this.sessions.get(sessionId);
        if (session === void 0) {
          return;
        }
        if (session.deleted) {
          return;
        }
        session.deleted = true;
        this.deletingSessionIds.add(sessionId);
        try {
          this.appendSessionUpdates.cancel(session);
          session.backgroundWorkWatchers.close();
          session.turnLifecycleWatchers.close();
          stopAllSessionTurns(session, "session deleted");
          releaseHostedTaskTurns(session);
          session.backgroundWorkRegistry.abortAllWork();
          let firstError;
          try {
            await session.turnChain;
          } catch (error3) {
            firstError ??= error3;
          }
          this.sessions.delete(sessionId);
          this.sessionRequestedModels.delete(sessionId);
          this.turnWatchers.noteSessionClosed(session, "session deleted");
          try {
            this.options.onSessionDeleted?.(sessionId);
          } catch (error3) {
            firstError ??= error3;
          }
          session.interactionRegistry.close("session deleted");
          session.events.close();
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
          this.sessionWatchers.emitDeleted(sessionId);
          if (firstError !== void 0) {
            throw firstError;
          }
        } finally {
          this.deletingSessionIds.delete(sessionId);
        }
      }
      async hasLiveOrCatalogSession(ctx, sessionId) {
        const live = this.sessions.get(sessionId);
        if (live !== void 0 && live.deleted !== true) {
          return true;
        }
        const catalog = this.options.sessionCatalog;
        if (catalog === void 0) {
          return false;
        }
        if (catalog.hasSession !== void 0) {
          return catalog.hasSession(ctx, sessionId);
        }
        const entries = await catalog.listSessions(ctx, {
          limit: AGENT_HOST_SESSION_LIST_MAX_LIMIT
        });
        return entries.some(entry => entry.sessionId === sessionId);
      }
      reserveSessionId(sessionId) {
        validateSessionId(sessionId);
        if (this.sessions.has(sessionId) || this.creatingSessionIds.has(sessionId)) {
          throw new Error(`Agent host session already exists: ${sessionId}`);
        }
        this.creatingSessionIds.add(sessionId);
      }
      ensureNotDisposing() {
        if (this.disposePromise !== void 0) {
          throw new Error("Agent host is disposing");
        }
      }