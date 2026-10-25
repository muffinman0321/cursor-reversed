async reassignThreadIds(ctx, sourceThreadIds, targetThreadId) {
        if (sourceThreadIds.size === 0 || targetThreadId.length === 0) {
          return;
        }
        for (const turnRef of this.turns) {
          const turn = await turnRef.get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          const userMessage = await turn.userMessage.get(ctx);
          const currentThreadId = getExplicitUserMessageThreadId(userMessage);
          if (currentThreadId !== void 0 && sourceThreadIds.has(currentThreadId) && currentThreadId !== targetThreadId) {
            turn.setUserMessage(withUserMessageThreadId(userMessage, targetThreadId));
          }
        }
        for (const [subagentId, threadId] of this.subagentThreads) {
          if (sourceThreadIds.has(threadId) && threadId !== targetThreadId) {
            this.subagentThreads.set(subagentId, targetThreadId);
          }
        }
      }
      async assignPromptReferenceMatchesToThread(ctx, matches, threadId) {
        for (const match2 of matches) {
          const turnRef = this.turns[match2.turnIndex];
          if (turnRef === void 0) {
            continue;
          }
          const turn = await turnRef.get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          const userMessage = await turn.userMessage.get(ctx);
          if (getExplicitUserMessageThreadId(userMessage) === threadId) {
            continue;
          }
          turn.setUserMessage(withUserMessageThreadId(userMessage, threadId));
        }
      }
      async getEarliestTurnIndexByThreadId(ctx, candidateThreadIds) {
        const earliestTurnIndexByThreadId = new Map();
        if (candidateThreadIds.size === 0) {
          return earliestTurnIndexByThreadId;
        }
        for (let i = 0; i < this.turns.length; i++) {
          const turn = await this.turns[i].get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          const userMessage = await turn.userMessage.get(ctx);
          const threadId = resolveUserMessageThreadId(userMessage);
          if (threadId === void 0 || !candidateThreadIds.has(threadId) || earliestTurnIndexByThreadId.has(threadId)) {
            continue;
          }
          earliestTurnIndexByThreadId.set(threadId, i);
          if (earliestTurnIndexByThreadId.size >= candidateThreadIds.size) {
            break;
          }
        }
        return earliestTurnIndexByThreadId;
      }
      async resolveCanonicalThreadIdForPromptReferenceMatches(ctx, matches, additionalThreadIds = []) {
        const orderedThreadIds = [];
        const addThreadId = candidate => {
          const threadId = normalizeNonEmptyString2(candidate);
          if (threadId === void 0 || orderedThreadIds.includes(threadId)) {
            return;
          }
          orderedThreadIds.push(threadId);
        };
        for (const threadId of additionalThreadIds) {
          addThreadId(threadId);
        }
        for (const match2 of matches) {
          addThreadId(match2.threadId);
        }
        if (orderedThreadIds.length === 0) {
          return void 0;
        }
        const earliestTurnIndexByThreadId = await this.getEarliestTurnIndexByThreadId(ctx, new Set(orderedThreadIds));
        let canonicalThreadId = orderedThreadIds[0];
        let canonicalTurnIndex = earliestTurnIndexByThreadId.get(canonicalThreadId) ?? Infinity;
        for (const threadId of orderedThreadIds.slice(1)) {
          const turnIndex = earliestTurnIndexByThreadId.get(threadId) ?? Infinity;
          if (turnIndex < canonicalTurnIndex || turnIndex === canonicalTurnIndex && threadId < canonicalThreadId) {
            canonicalThreadId = threadId;
            canonicalTurnIndex = turnIndex;
          }
        }
        return canonicalThreadId;
      }
      async canonicalizePromptReferenceMatchThreads(args) {
        const {
          ctx,
          matches,
          canonicalThreadId,
          additionalThreadIds = []
        } = args;
        const normalizedCanonicalThreadId = normalizeNonEmptyString2(canonicalThreadId);
        if (normalizedCanonicalThreadId === void 0) {
          return;
        }
        const sourceThreadIds = new Set();
        for (const threadId of additionalThreadIds) {
          const normalizedThreadId = normalizeNonEmptyString2(threadId);
          if (normalizedThreadId !== void 0 && normalizedThreadId !== normalizedCanonicalThreadId) {
            sourceThreadIds.add(normalizedThreadId);
          }
        }
        for (const match2 of matches) {
          if (match2.threadId !== normalizedCanonicalThreadId) {
            sourceThreadIds.add(match2.threadId);
          }
        }
        await this.reassignThreadIds(ctx, sourceThreadIds, normalizedCanonicalThreadId);
        await this.assignPromptReferenceMatchesToThread(ctx, matches, normalizedCanonicalThreadId);
      }
      getSubagentThreadId(subagentId) {
        const threadId = this.subagentThreads.get(subagentId);
        if (threadId === void 0 || threadId.length === 0) {
          return void 0;
        }
        return threadId;
      }
      setSubagentThreadId(subagentId, threadId) {
        if (subagentId.length === 0) {
          return;
        }
        if (threadId === void 0 || threadId.length === 0) {
          this.subagentThreads.delete(subagentId);
          return;
        }
        this.subagentThreads.set(subagentId, threadId);
      }
      recordReadPath(path57) {
        this.readPaths.add(path57.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
      }
      hasReadPath(path57) {
        return this.readPaths.has(path57.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
      }
      hasCompletedAskQuestion(originalToolCallId) {
        return this.completedAskQuestionToolCallIds.has(originalToolCallId);
      }
      markAskQuestionCompleted(originalToolCallId) {
        this.completedAskQuestionToolCallIds.add(originalToolCallId);
      }
      retainCompletedAskQuestionReceipts(liveOriginalIds) {
        for (const id of this.completedAskQuestionToolCallIds) {
          if (!liveOriginalIds.has(id)) {
            this.completedAskQuestionToolCallIds.delete(id);
          }
        }
      }
      settleRecordedAskQuestions(ctx, answers, firstAnsweringTurnIndex) {
        if (answers.size === 0) {
          return;
        }
        const previous = this.pendingAskQuestionSettlement;
        this.pendingAskQuestionSettlement = (async () => {
          await previous;
          const pending = new Map(answers);
          const budget = {
            stepReads: ASK_QUESTION_SETTLEMENT_MAX_STEP_READS
          };
          const newestTurnIndex = Math.min(firstAnsweringTurnIndex, this.turns.length) - 1;
          const oldestTurnIndex = Math.max(0, newestTurnIndex + 1 - ASK_QUESTION_SETTLEMENT_MAX_TURNS);
          let rewritten = 0;
          try {
            for (let i = newestTurnIndex; i >= oldestTurnIndex; i--) {
              if (pending.size === 0 || budget.stepReads <= 0) {
                break;
              }
              const turn = await this.turns[i].get(ctx);
              if (turn instanceof AgentConversationTurnHandle) {
                rewritten += await turn.settleAsyncAskQuestionSteps(ctx, pending, budget);
              }
            }
          } catch (error3) {
            askQuestionStepSettlement.increment(ctx, answers.size, {
              outcome: "error"
            });
            _logger3.warn(ctx, "Failed to record delivered answers on ask_question steps", {
              error: error3
            });
            return;
          }
          if (rewritten > 0) {
            askQuestionStepSettlement.increment(ctx, rewritten, {
              outcome: "rewritten"
            });
          }
          const alreadySettled = answers.size - pending.size - rewritten;
          if (alreadySettled > 0) {
            askQuestionStepSettlement.increment(ctx, alreadySettled, {
              outcome: "already_settled"
            });
          }
          if (pending.size > 0) {
            askQuestionStepSettlement.increment(ctx, pending.size, {
              outcome: budget.stepReads <= 0 ? "budget_exhausted" : "not_found"
            });
          }
        })();
      }
      appendCommunicateUpdateHistoryEntry(entry) {
        const historyEntry = new CommunicateUpdateHistoryEntry({
          step: entry.step,
          messageIndex: entry.messageIndex
        });
        const parentToolCallId = normalizeNonEmptyString2(entry.parentToolCallId);
        if (parentToolCallId !== void 0) {
          const existingState = this.communicateUpdateStatesByParentToolCallId.get(parentToolCallId);
          const nextHistory = [...(existingState?.history ?? []), historyEntry];
          this.communicateUpdateStatesByParentToolCallId.set(parentToolCallId, new CommunicateUpdateTurnState({
            history: nextHistory,
            finalSummary: entry.finalSummary ?? existingState?.finalSummary ?? void 0,
            completedSubtitle: entry.completedSubtitle ?? existingState?.completedSubtitle ?? void 0
          }));
          return;
        }
        this.communicateUpdateHistory.push(historyEntry);
        if (entry.finalSummary !== void 0) {
          this.communicateUpdateFinalSummary = entry.finalSummary;
        }
        if (entry.completedSubtitle !== void 0) {
          this.communicateUpdateCompletedSubtitle = entry.completedSubtitle;
        }
      }
      getNextMessageIndex() {
        const loadedMessageCount = this.rootPromptBuilder.getState().length;
        if (this.skippedRootPromptBlobs) {
          return this.originalRootPromptMessagesJson.length + loadedMessageCount;
        }
        if (loadedMessageCount > 0) {
          return loadedMessageCount;
        }
        return this.conversationStateStructure.rootPromptMessagesJson.length;
      }
      generateModeChangeContent(config2, requestContext, previousMode) {
        const currentMode = this.mode;
        if (currentMode === void 0) {
          return "";
        }
        return processModeSystemReminder(currentMode, config2, requestContext, previousMode);
      }
      serialize() {
        return conversationStateStructureSerde2.serialize(fromRedactedConversationStateStructure(this.conversationStateStructure, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
      }
      async clearTurns() {
        this.turns.length = 0;
        this.recentUserMessageIds.length = 0;
        this.olderAgentTurnCount = 0;
      }
      isMentionedAgent(agentId) {
        return this.mentionedAgentIds.includes(agentId);
      }
      recordMentionedAgentIds(pastChats) {
        for (const pastChat of pastChats) {
          const agentId = pastChat.agentId.trim();
          if (agentId.length === 0) {
            continue;
          }
          const existingIndex = this.mentionedAgentIds.indexOf(agentId);
          if (existingIndex !== -1) {
            this.mentionedAgentIds.splice(existingIndex, 1);
          }
          this.mentionedAgentIds.push(agentId);
        }
        if (this.mentionedAgentIds.length > MENTIONED_AGENT_IDS_LIMIT) {
          this.mentionedAgentIds.splice(0, this.mentionedAgentIds.length - MENTIONED_AGENT_IDS_LIMIT);
        }
      }
      async computeNewStructure(parentCtx) {
        const previousPending = this.pendingComputeStructure;
        const computation = (async () => {
          if (previousPending) {
            await previousPending.catch(() => {});
          }
          await this.pendingAskQuestionSettlement;
          return this.doComputeNewStructure(parentCtx);
        })();
        this.pendingComputeStructure = computation;
        return computation;
      }
      async doComputeNewStructure(parentCtx) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource58(env_2, createSpan(parentCtx.withName("computeNewStructure")), false);
          const ctx = span.ctx;
          const quietCtx = withSuppressedChildSpans(ctx);
          const serializeStart = performance.now();
          let setBlobCount = 0;
          const serializeRootPromptMessages = async messages => {
            const blobIds = await Promise.all(messages.map(async message => {
              const cached2 = serializedMessageCache.get(message);
              if (cached2 !== void 0) {
                if (!isBlobDurable(this.blobStore, cached2.blobId)) {
                  await this.blobStore.setBlob(quietCtx, cached2.blobId, cached2.blobData);
                }
                return cached2.blobId;
              }
              let serializedMessage;
              {
                const startEpochMs = Date.now();
                const start = performance.now();
                serializedMessage = this.serdes.coreMessage.serialize(message);
                const duration3 = performance.now() - start;
                if (duration3 > SERIALIZE_MESSAGE_SLOW_THRESHOLD_MS) {
                  recordCompletedSpanIfParented(ctx.withName("serializeMessage.slow"), {
                    startTime: startEpochMs,
                    attributes: {
                      serializedMessageLength: serializedMessage.length,
                      durationMs: duration3,
                      slowThresholdMs: SERIALIZE_MESSAGE_SLOW_THRESHOLD_MS
                    }
                  }, startEpochMs + duration3);
                }
                if (duration3 > 1e4) {
                  _logger3.warn(ctx, `Serializing message took more than 10 seconds`, {
                    serializedMessageLength: serializedMessage.length,
                    serializationDuration: duration3
                  });
                }
              }
              const blobId = await getBlobId(serializedMessage);
              setBlobCount++;
              getBlobMetadataCallback(this.blobStore)?.({
                blobId,
                blobType: {
                  kind: "json"
                }
              });
              await this.blobStore.setBlob(quietCtx, blobId, serializedMessage);
              serializedMessageCache.set(message, {
                blobId,
                blobData: serializedMessage
              });
              return blobId;
            }));
            return blobIds;
          };
          const rootPromptMessages = this.rootPromptBuilder.getState();
          span.span.setAttribute("rootPromptBlobMode", this.skippedRootPromptBlobs ? "skipped" : "loaded");
          const newRootPromptMessagesJsonPromise = (async () => {
            if (!this.skippedRootPromptBlobs) {
              conversationStateComputeRootPromptMode.increment(ctx, 1, {
                mode: "full"
              });
              return serializeRootPromptMessages(rootPromptMessages);
            }
            if (this.rootPromptPrefixInvalidated) {
              conversationStateComputeRootPromptMode.increment(ctx, 1, {
                mode: "invalidated"
              });
              throw new Error("Cannot compute root prompt pass-through after root prompt prefix was invalidated");
            }
            conversationStateComputeRootPromptMode.increment(ctx, 1, {
              mode: "passthrough"
            });
            const appendedRootPromptMessagesJson = await serializeRootPromptMessages(rootPromptMessages);
            return [...this.originalRootPromptMessagesJson, ...appendedRootPromptMessagesJson];
          })();
          const newTurnsPromise = Promise.all(this.turns.map(ref => {
            setBlobCount++;
            return ref.writeToBlobStore(quietCtx);
          }));
          const newTodosPromise = Promise.all(this.todos.map(ref => {
            setBlobCount++;
            return ref.writeToBlobStore(quietCtx);
          }));
          let newSummaryPromise;
          if (this.summary) {
            setBlobCount++;
            newSummaryPromise = this.summary.writeToBlobStore(quietCtx);
          }
          let newSummaryArchivesPromise;
          if (this.summaryArchives.length > 0) {
            newSummaryArchivesPromise = Promise.all(this.summaryArchives.map(ref => {
              setBlobCount++;
              return ref.writeToBlobStore(quietCtx);
            }));
          }
          let newPlanPromise;
          if (this.plan) {
            setBlobCount++;
            newPlanPromise = this.plan.writeToBlobStore(quietCtx);
          }
          const fileStatesEntriesPromise = Promise.all(Array.from(this.fileStates.entries()).map(async ([path57, fileState]) => {
            let contentBlobIdPromise = Promise.resolve(void 0);
            if (fileState.content !== void 0) {
              setBlobCount++;
              contentBlobIdPromise = fileState.content.writeToBlobStore(quietCtx);
            }
            let initialContentBlobIdPromise = Promise.resolve(void 0);
            if (fileState.initialContent !== void 0) {
              setBlobCount++;
              initialContentBlobIdPromise = fileState.initialContent.writeToBlobStore(quietCtx);
            }
            const [contentBlobId, initialContentBlobId] = await Promise.all([contentBlobIdPromise, initialContentBlobIdPromise]);
            const fileStateStructure = new FileStateStructure({
              content: contentBlobId,
              initialContent: initialContentBlobId
            });
            return [path57, fileStateStructure];
          }));
          for (const pendingWrite of [newRootPromptMessagesJsonPromise, newTurnsPromise, newTodosPromise, newSummaryPromise, newSummaryArchivesPromise, newPlanPromise, fileStatesEntriesPromise]) {
            void pendingWrite?.catch(() => {});
          }
          const subagentStatesObj = {};
          const subagentStateRefsObj = {};
          let subagentStateRefsPromise;
          if (!this.serializeSubagentStatesAsBlobRefs) {
            await this.ensureSubagentStatesLoaded(quietCtx);
          }
          const unloadedSubagentStateRefs = new Map(Array.from(this.unloadedSubagentStateRefs ?? []).filter(([subagentId]) => !this.subagentIdsPersistedBeforeRefLoad.has(subagentId)));
          if (this.serializeSubagentStatesAsBlobRefs) {
            for (const [subagentId, blobId] of unloadedSubagentStateRefs) {
              subagentStateRefsObj[subagentId] = blobId;
            }
            subagentStateRefsPromise = Promise.all(Array.from(this.subagentStates.entries()).filter(([subagentId]) => !unloadedSubagentStateRefs.has(subagentId)).map(async ([subagentId, state]) => {
              if (this.inlineSubagentStateSummaries) {
                subagentStatesObj[subagentId] = new SubagentPersistedState({
                  ...state,
                  conversationState: void 0
                });
              }
              const cached2 = serializedSubagentStateCache.get(state);
              if (cached2 !== void 0) {
                if (!isBlobDurable(this.blobStore, cached2.blobId)) {
                  await this.blobStore.setBlob(quietCtx, cached2.blobId, cached2.blobData);
                }
                subagentStateRefsObj[subagentId] = cached2.blobId;
                return;
              }
              const serialized = this.serdes.subagentPersistedState.serialize(toRedactedSubagentPersistedState(state, this.privacyMode));
              const blobId = await getBlobId(serialized);
              setBlobCount++;
              getBlobMetadataCallback(this.blobStore)?.({
                blobId,
                blobType: {
                  kind: "proto",
                  typeName: "agent.v1.SubagentPersistedState"
                }
              });
              await this.blobStore.setBlob(quietCtx, blobId, serialized);
              serializedSubagentStateCache.set(state, {
                blobId,
                blobData: serialized
              });
              subagentStateRefsObj[subagentId] = blobId;
            })).then(() => {});
          } else {
            for (const [subagentId, state] of this.subagentStates) {
              subagentStatesObj[subagentId] = state;
            }
          }
          const subagentRunsByParentToolCallIdObj = {};
          const omitSubagentRunDetail = this.persistedStateHygiene.omitSubagentRunDetail === true;
          for (const [parentToolCallId, state] of this.subagentRunsByParentToolCallId) {
            if (omitSubagentRunDetail) {
              state.detail = void 0;
            }
            subagentRunsByParentToolCallIdObj[parentToolCallId] = state;
          }
          const subagentThreadsObj = {};
          for (const [subagentId, threadId] of this.subagentThreads) {
            subagentThreadsObj[subagentId] = threadId;
          }
          const communicateUpdateStatesByParentToolCallIdObj = {};
          for (const [parentToolCallId, state] of this.communicateUpdateStatesByParentToolCallId) {
            communicateUpdateStatesByParentToolCallIdObj[parentToolCallId] = new CommunicateUpdateTurnState({
              ...toCommunicateUpdateTurnState(state)
            });
          }
          const plansObj = {};
          for (const [planId, entry] of this.plans) {
            plansObj[planId] = {
              id: entry.id,
              path: entry.path
            };
          }
          await subagentStateRefsPromise;
          const rootPromptMessagesJson = await newRootPromptMessagesJsonPromise;
          const tokenDetails = fromRedactedConversationTokenDetails(this.tokenDetails, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          const conversationStateInit = {
            rootPromptMessagesJson,
            turns: await newTurnsPromise,
            todos: await newTodosPromise,
            tokenDetails,
            summary: await newSummaryPromise,
            plan: await newPlanPromise,
            summaryArchives: await newSummaryArchivesPromise,
            previousWorkspaceUris: this.previousWorkspaceUris?.map(uri => uri.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)) ?? [],
            trackedGitRepoBranches: this.trackedGitRepoBranches.map(repo => ({
              repoPath: repo.repoPath,
              branchName: repo.branchName
            })),
            mode: this.mode,
            agentType: this.agentType,
            activeBranchName: this.activeBranchName,
            isRootProjectConversation: this.isRootProjectConversation || void 0,
            mentionedAgentIds: [...this.mentionedAgentIds],
            durableSkillBlocks: this.durableSkillBlocks,
            durableCustomModeId: this.durableCustomModeId,
            conversationStartedTimestampMs: this.conversationStartedTimestampMs,
            conversationStartedTimeZone: this.conversationStartedTimeZone,
            fileStatesV2: Object.fromEntries(await fileStatesEntriesPromise),
            subagentStates: subagentStatesObj,
            subagentStateRefs: subagentStateRefsObj,
            subagentRunsByParentToolCallId: subagentRunsByParentToolCallIdObj,
            subagentThreads: subagentThreadsObj,
            selfSummaryCount: this.selfSummaryCount,
            messageCountAtLastCompaction: this.messageCountAtLastCompaction,
            recentUserMessageIds: [...this.recentUserMessageIds],
            recentUserMessageIdsOlderTurnCount: this.olderAgentTurnCount,
            readPaths: Array.from(this.readPaths),
            completedAskQuestionToolCallIds: Array.from(this.completedAskQuestionToolCallIds),
            plans: plansObj,
            goalState: this.goalState,
            communicateUpdateHistory: this.communicateUpdateHistory.map(entry => new CommunicateUpdateHistoryEntry({
              step: entry.step,
              messageIndex: entry.messageIndex
            })),
            communicateUpdateFinalSummary: this.communicateUpdateFinalSummary,
            communicateUpdateCompletedSubtitle: this.communicateUpdateCompletedSubtitle,
            communicateUpdateStatesByParentToolCallId: communicateUpdateStatesByParentToolCallIdObj
          };
          const newConversationStateStructure = new ConversationStateStructure(conversationStateInit);
          if (this.persistedStateHygiene.stripUnsupportedPromptContextUsageTrees === true) {
            stripUnsupportedPromptContextUsageTrees(newConversationStateStructure);
          }
          const newRedactedConversationStateStructure = toRedactedConversationStateStructure(newConversationStateStructure, this.conversationStateStructure._privacyMode);
          const serializeDurationMs = performance.now() - serializeStart;
          span.span.setAttribute("setBlobCount", setBlobCount);
          span.span.setAttribute("serializeDurationMs", serializeDurationMs);
          if (setBlobCount >= 50 || serializeDurationMs >= SLOW_RESTORE_DURATION_MS) {
            _logger3.debug(span.ctx, "Large conversation state serialize", {
              serializeDurationMs,
              setBlobCount,
              rootPromptMessageCount: newConversationStateStructure.rootPromptMessagesJson.length,
              turnCount: newConversationStateStructure.turns.length,
              todoCount: newConversationStateStructure.todos.length,
              fileStateCount: Object.keys(newConversationStateStructure.fileStatesV2).length,
              hasSummary: newConversationStateStructure.summary !== void 0,
              summaryArchiveCount: newConversationStateStructure.summaryArchives.length
            });
          }
          this.conversationStateStructure = newRedactedConversationStateStructure;
          return newRedactedConversationStateStructure;
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources58(env_2);
        }
      }
      addTurnUsage(usage) {
        this.turnUsage.inputTokens += usage.inputTokens;
        this.turnUsage.outputTokens += usage.outputTokens;
        this.turnUsage.cacheReadTokens += usage.cacheReadTokens;
        this.turnUsage.cacheWriteTokens += usage.cacheWriteTokens;
        this.turnUsage.reasoningTokens = (this.turnUsage.reasoningTokens ?? 0) + (usage.reasoningTokens ?? 0);
      }
      getTurnUsageAndReset() {
        const usage = {
          ...this.turnUsage
        };
        this.turnUsage = {
          inputTokens: 0,
          outputTokens: 0,
          cacheReadTokens: 0,
          cacheWriteTokens: 0,
          reasoningTokens: 0
        };
        return usage;
      }
      setTokenDetails(tokenDetails) {
        this.tokenDetails = tokenDetails;
        this.tokenDetailsStaleAfterSummarization = false;
      }
      resolveTurnMode(userMessage) {
        const mode = resolveCurrentTurnMode(this.mode, userMessage.mode);
        return __classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_suppressesMultitask).call(this, mode) ? AgentMode.AGENT : mode;
      }
      resolveStepMode(userMessage) {
        const mode = resolveCurrentStepMode(this.mode, userMessage.mode);
        return __classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_suppressesMultitask).call(this, mode) ? AgentMode.AGENT : mode;
      }
      setMode(mode) {
        if (__classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_suppressesMultitask).call(this, mode) || this.mode === mode) {
          return;
        }
        this.mode = mode;
        this.conversationStateStructure.mode = mode;
      }
      hasAgentTypeChangedFromPersistedState() {
        return this.agentTypeChangedFromPersistedState;
      }
      setActiveBranchName(activeBranchName) {
        this.activeBranchName = activeBranchName;
      }
      setBackgroundSummarizationState(promiseInfo, messagesUndergoingSummarization, cancellationToken) {
        this.backgroundSummarizationPromiseInfo = promiseInfo;
        this.messagesUndergoingSummarization = messagesUndergoingSummarization;
        this.backgroundSummarizationHasCompleted = false;
        this.backgroundSummarizationCancellationToken = cancellationToken;
      }
      setBackgroundSummarizationHasCompleted(generationDurationMs) {
        this.backgroundSummarizationHasCompleted = true;
        this.backgroundSummarizationGenerationDurationMs = generationDurationMs;
      }
      clearBackgroundSummarizationState() {
        this.backgroundSummarizationPromiseInfo = null;
        this.messagesUndergoingSummarization = null;
        this.backgroundSummarizationHasCompleted = false;
        this.backgroundSummarizationGenerationDurationMs = null;
        this.backgroundSummarizationCancellationToken = null;
      }
      persistSubagentState(_ctx, subagentId, subagentType, state) {
        const now2 = BigInt(Date.now());
        const existingState = this.subagentStates.get(subagentId);
        const createdTimestamp = existingState?.createdTimestampMs ?? now2;
        const persistedModelId = state.modelId ?? existingState?.modelId;
        const updatedState = new SubagentPersistedState({
          ...state,
          createdTimestampMs: createdTimestamp,
          lastUsedTimestampMs: now2,
          subagentType,
          modelId: persistedModelId
        });
        this.subagentStates.set(subagentId, updatedState);
        if (this.unloadedSubagentStateRefs !== void 0) {
          this.subagentIdsPersistedBeforeRefLoad.add(subagentId);
        }
        const typeName = getSubagentTypeName(subagentType);
        this.lastSubagentByType.set(typeName, subagentId);
        this.lastUsedSubagentId = subagentId;
      }
      recordSubagentRunCompletion(completion) {
        const parentToolCallId = subagentRunParentToolCallId(completion);
        if (parentToolCallId === void 0) {
          return;
        }
        const subagentId = normalizeNonEmptyString2(completion.subagentId) ?? normalizeNonEmptyString2(completion.taskId);
        const run = subagentRunStateFromCompletion({
          completion,
          existingRun: this.subagentRunsByParentToolCallId.get(parentToolCallId),
          persistedSubagentState: subagentId !== void 0 ? this.subagentStates.get(this.resolveSubagentId(subagentId) ?? subagentId) : void 0,
          omitDetail: this.persistedStateHygiene.omitSubagentRunDetail === true
        });
        if (run !== void 0) {
          this.subagentRunsByParentToolCallId.set(parentToolCallId, run);
        }
      }
      resolveSubagentId(subagentIdOrBcId) {
        if (this.subagentStates.has(subagentIdOrBcId)) {
          return subagentIdOrBcId;
        }
        for (const [subagentId, state] of this.subagentStates) {
          if (state.cloudSubagent?.bcId === subagentIdOrBcId) {
            return subagentId;
          }
        }
        return void 0;
      }
      restoreSubagentState(_ctx, subagentId) {
        const resolved = this.resolveSubagentId(subagentId);
        return resolved !== void 0 ? this.subagentStates.get(resolved) : void 0;
      }
      getSubagentIdToResume(typeName, mode) {
        switch (mode) {
          case "DEFAULT":
            return void 0;
          case "LAST_AGENT":
            return this.lastUsedSubagentId;
          case "LAST_AGENT_SAME_TYPE":
            return this.lastSubagentByType.get(typeName);
          default:
            {
              const _exhaustiveCheck = mode;
              throw new Error(`Unknown resume mode: ${_exhaustiveCheck}`);
            }
        }
      }
      async createShellTurn(ctx, shellCommand) {
        const shellCommandBlob = this.serdes.shellCommand.serialize(shellCommand);
        const shellCommandBlobId = await getBlobId(shellCommandBlob);
        getBlobMetadataCallback(this.blobStore)?.({
          blobId: shellCommandBlobId,
          blobType: {
            kind: "proto",
            typeName: "agent.v1.ShellCommand"
          }
        });
        await this.blobStore.setBlob(ctx, shellCommandBlobId, shellCommandBlob);
        const emptyOutput = toRedactedShellOutput(new ShellOutput({
          stdout: "",
          stderr: "",
          exitCode: 0
        }), this.privacyMode);
        const shellOutputBlob = this.serdes.shellOutput.serialize(emptyOutput);
        const shellOutputBlobId = await getBlobId(shellOutputBlob);
        getBlobMetadataCallback(this.blobStore)?.({
          blobId: shellOutputBlobId,
          blobType: {
            kind: "proto",
            typeName: "agent.v1.ShellOutput"
          }
        });
        await this.blobStore.setBlob(ctx, shellOutputBlobId, shellOutputBlob);
        const shellTurnInner = new ShellConversationTurnStructure({
          shellCommand: new Uint8Array(shellCommandBlobId),
          shellOutput: new Uint8Array(shellOutputBlobId)
        });
        const turn = new ShellConversationTurnHandle(this.blobStore, this.serdes, shellTurnInner);
        this.turns.push(new EagerReference({
          deserialize: blob => {
            const outer = conversationTurnStructureSerde2.deserialize(blob);
            if (outer.turn.case !== "shellConversationTurn") {
              throw new Error("Expected shell turn");
            }
            return new ShellConversationTurnHandle(this.blobStore, this.serdes, outer.turn.value);
          },
          serialize: value => value.serialize()
        }, this.blobStore, turn));
        return turn;
      }
      async createAgentTurn(parentCtx, userMessage, requestContext, config2, resourceAccessor, options2) {
        const {
          turn
        } = await __classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_createAgentTurn).call(this, parentCtx, userMessage, requestContext, config2, resourceAccessor, options2, false);
        return turn;
      }
      async createBackgroundTaskCompletionTurn(parentCtx, userMessage, requestContext, config2, resourceAccessor, options2) {
        return await __classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_createAgentTurn).call(this, parentCtx, userMessage, requestContext, config2, resourceAccessor, options2, true);
      }