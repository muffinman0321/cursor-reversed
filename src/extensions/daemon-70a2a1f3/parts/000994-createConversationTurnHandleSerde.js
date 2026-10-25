createConversationTurnHandleSerde() {
        return {
          deserialize: blob => {
            const outer = conversationTurnStructureSerde2.deserialize(blob);
            switch (outer.turn.case) {
              case "agentConversationTurn":
                return new AgentConversationTurnHandle(this.blobStore, this.serdes, this.privacyMode, outer.turn.value, this.rootPromptBuilder);
              case "shellConversationTurn":
                return new ShellConversationTurnHandle(this.blobStore, this.serdes, outer.turn.value);
              default:
                throw new Error("Invalid ConversationTurnStructure: missing turn case");
            }
          },
          serialize: value => value.serialize(),
          getBlobType: () => ({
            kind: "proto",
            typeName: "agent.v1.ConversationTurnStructure"
          })
        };
      }
      static async fromConversationStateStructure(ctx, blobStore, conversationStateStructure, rootPromptBuilder, formattingOptions, modelId, runtimeAgentType, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource58(env_1, createSpan(ctx.withName("fromConversationStateStructure")), false);
          const restoreStart = performance.now();
          let getBlobCount = 0;
          const shouldTrackAgentTypeChange = options2?.shouldTrackAgentTypeChange ?? false;
          const loadRootPromptBlobs = options2?.loadRootPromptBlobs ?? true;
          const restoreBlobFetchConcurrency = options2?.restoreBlobFetchConcurrency ?? RESTORE_BLOB_FETCH_CONCURRENCY;
          const serdes = createRedactedSerdes(conversationStateStructure._privacyMode);
          let rootPromptBytes = 0;
          let rootPromptImageBytes = 0;
          let rootPromptImagePartCount = 0;
          let rootPromptMessageCount = 0;
          const rootPromptPhaseStart = performance.now();
          if (loadRootPromptBlobs) {
            const span2 = createSpan(span.ctx.withName("loadRootPromptMessages"));
            const quietCtx2 = withBlobReadKind(withSuppressedChildSpans(span2.ctx), "root_prompt_message");
            const rootPromptMessageLoads = await asyncMapValues(conversationStateStructure.rootPromptMessagesJson, async blobId => {
              const blob = await blobStore.getBlob(quietCtx2, blobId);
              getBlobCount++;
              if (!blob) {
                return {
                  kind: "missing",
                  blobIdHex: toHex(blobId)
                };
              }
              try {
                const message = serdes.coreMessage.deserialize(blob);
                serializedMessageCache.set(message, {
                  blobId,
                  blobData: blob
                });
                const plainMessage = fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
                const imageStats = getCoreMessageImagePayloadStats(plainMessage);
                return {
                  kind: "loaded",
                  entry: {
                    message,
                    plainMessage,
                    blobBytes: blob.byteLength,
                    imageBytes: imageStats.imageBytes,
                    imagePartCount: imageStats.imagePartCount
                  }
                };
              } catch (error3) {
                return {
                  kind: "failed",
                  error: error3
                };
              }
            }, {
              max: restoreBlobFetchConcurrency
            });
            const missingRootPromptBlobIdHexes = rootPromptMessageLoads.flatMap(load2 => load2.kind === "missing" ? [load2.blobIdHex] : []);
            if (missingRootPromptBlobIdHexes.length > 0) {
              span2.span.setAttribute("missingBlobCount", missingRootPromptBlobIdHexes.length);
              span2.span.end();
              throw new BlobNotFoundError(missingRootPromptBlobIdHexes);
            }
            const firstFailedLoad = rootPromptMessageLoads.find(load2 => load2.kind === "failed");
            if (firstFailedLoad !== void 0 && firstFailedLoad.kind === "failed") {
              span2.span.end();
              throw firstFailedLoad.error;
            }
            const rootPromptMessageEntries = rootPromptMessageLoads.flatMap(load2 => load2.kind === "loaded" ? [load2.entry] : []);
            const rootPromptMessages = rootPromptMessageEntries.map(({
              message
            }) => message);
            if (options2?.onRootPromptImagePresence !== void 0) {
              const plainRootPromptMessages = rootPromptMessageEntries.map(({
                plainMessage
              }) => plainMessage);
              options2.onRootPromptImagePresence(computeCoreMessageImagePresence(plainRootPromptMessages));
            }
            rootPromptBytes = rootPromptMessageEntries.reduce((total, entry) => total + entry.blobBytes, 0);
            rootPromptImageBytes = rootPromptMessageEntries.reduce((total, entry) => total + entry.imageBytes, 0);
            rootPromptImagePartCount = rootPromptMessageEntries.reduce((total, entry) => total + entry.imagePartCount, 0);
            rootPromptMessageCount = rootPromptMessages.length;
            for (const {
              message,
              plainMessage
            } of rootPromptMessageEntries) {
              coreToRedactedMap.set(plainMessage, message);
            }
            rootPromptBuilder.clearMessages();
            rootPromptBuilder.appendMessages(rootPromptMessages);
            span2.span.setAttribute("getBlobCount", getBlobCount);
            span2.span.setAttribute("rootPromptBytes", rootPromptBytes);
            span2.span.setAttribute("rootPromptImageBytes", rootPromptImageBytes);
            span2.span.setAttribute("rootPromptImagePartCount", rootPromptImagePartCount);
            span2.span.end();
            ctx.get(cloudAgentTurnPrepRootPromptRestoreRecorderKey)?.({
              messageCount: rootPromptMessageCount,
              bytes: rootPromptBytes
            });
          } else {
            rootPromptBuilder.clearMessages();
            rootPromptMessageCount = conversationStateStructure.rootPromptMessagesJson.length;
          }
          const rootPromptPhaseMs = performance.now() - rootPromptPhaseStart;
          const span3 = createSpan(span.ctx.withName("loadFileStates"));
          const quietCtx3 = withSuppressedChildSpans(span3.ctx);
          const state = new _ConversationStateHandle(blobStore, conversationStateStructure, rootPromptBuilder, formattingOptions, modelId, options2);
          const subagentPhaseStart = performance.now();
          const subagentStateRefs = conversationStateStructure.subagentStateRefs;
          if (state.deferSubagentStateRefLoads) {
            if (subagentStateRefs !== void 0 && subagentStateRefs.size > 0) {
              state.unloadedSubagentStateRefs = new Map(subagentStateRefs);
            }
          } else {
            await state.loadSubagentStateRefs(quietCtx3, subagentStateRefs);
          }
          const subagentStateRefsPhaseMs = performance.now() - subagentPhaseStart;
          state.skippedRootPromptBlobs = !loadRootPromptBlobs;
          state.originalRootPromptMessagesJson = loadRootPromptBlobs ? [] : [...conversationStateStructure.rootPromptMessagesJson];
          const persistedAgentType = state.agentType;
          if (runtimeAgentType !== void 0) {
            state.agentTypeChangedFromPersistedState = shouldTrackAgentTypeChange && persistedAgentType !== void 0 && persistedAgentType !== runtimeAgentType;
            state.agentType = runtimeAgentType;
          }
          const fileStatesV2 = conversationStateStructure.fileStatesV2;
          const fileStateEntries = Array.from(fileStatesV2.entries());
          const fileStateLoadStart = performance.now();
          for (const [pathString, fileStateStructure] of fileStateEntries) {
            const path57 = pathString.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            const contentBlobId = fileStateStructure.content?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            const initialContentBlobId = fileStateStructure.initialContent?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            state.fileStates.set(path57, {
              content: contentBlobId !== void 0 ? new LazyReference(utf8Serde, blobStore, contentBlobId) : void 0,
              initialContent: initialContentBlobId !== void 0 ? new LazyReference(utf8Serde, blobStore, initialContentBlobId) : void 0
            });
          }
          span3.span.setAttribute("fileStatePathCount", fileStateEntries.length);
          span3.span.end();
          const fileStatesPhaseMs = performance.now() - fileStateLoadStart;
          for (const path57 of conversationStateStructure.readPaths) {
            state.recordReadPath(path57);
          }
          for (const toolCallId of conversationStateStructure.completedAskQuestionToolCallIds ?? []) {
            state.completedAskQuestionToolCallIds.add(toolCallId);
          }
          if (conversationStateStructure.plans) {
            for (const [planId, redactedEntry] of conversationStateStructure.plans) {
              state.plans.set(planId, fromRedactedPlanRegistryEntry(redactedEntry, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
            }
          }
          if (conversationStateStructure.goalState !== void 0) {
            state.goalState = fromRedactedGoalState(conversationStateStructure.goalState, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          }
          const restoreDurationMs = performance.now() - restoreStart;
          const crossedLargeThreshold = rootPromptBytes >= LARGE_RESTORE_TOTAL_BYTES || rootPromptImageBytes >= LARGE_RESTORE_IMAGE_BYTES || restoreDurationMs >= SLOW_RESTORE_DURATION_MS;
          const largeLabel = {
            crossed_large_threshold: crossedLargeThreshold ? "true" : "false"
          };
          const namedPhasesMs = rootPromptPhaseMs + fileStatesPhaseMs + subagentStateRefsPhaseMs;
          const otherPhaseMs = Math.max(0, restoreDurationMs - namedPhasesMs);
          conversationStateRestorePhaseMs.histogram(span.ctx, rootPromptPhaseMs, {
            phase: "root_prompt_messages",
            ...largeLabel
          });
          conversationStateRestorePhaseMs.histogram(span.ctx, fileStatesPhaseMs, {
            phase: "file_states",
            ...largeLabel
          });
          conversationStateRestorePhaseMs.histogram(span.ctx, subagentStateRefsPhaseMs, {
            phase: "subagent_state_refs",
            ...largeLabel
          });
          conversationStateRestorePhaseMs.histogram(span.ctx, otherPhaseMs, {
            phase: "other",
            ...largeLabel
          });
          conversationStateRestoreDurationMs.histogram(span.ctx, restoreDurationMs, largeLabel);
          conversationStateRestoreBlobFetchConcurrency.histogram(span.ctx, restoreBlobFetchConcurrency);
          conversationStateRestoreRootPromptMessageCount.histogram(span.ctx, rootPromptMessageCount, largeLabel);
          conversationStateRestoreTurnReferenceCount.histogram(span.ctx, conversationStateStructure.turns.length, largeLabel);
          conversationStateRestoreFileStatePathCount.histogram(span.ctx, fileStateEntries.length, largeLabel);
          conversationStateRestoreTotalBytes.histogram(span.ctx, rootPromptBytes, largeLabel);
          if (crossedLargeThreshold) {
            const mem = process.memoryUsage();
            _logger3.warn(span.ctx, "Large conversation state restore", {
              restoreDurationMs,
              rootPromptBytes,
              rootPromptImageBytes,
              rootPromptImagePartCount,
              rootPromptMessageCount,
              turnReferenceCount: conversationStateStructure.turns.length,
              fileStateCount: fileStateEntries.length,
              rss: mem.rss,
              heapUsed: mem.heapUsed,
              external: mem.external,
              arrayBuffers: mem.arrayBuffers
            });
          }
          return state;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources58(env_1);
        }
      }
      getRawPendingMessages() {
        return this.conversationStateStructure.pendingToolCalls;
      }
      getBlobStore() {
        return this.blobStore;
      }
      getProjectSendMessageToolName() {
        return this.projectSendMessageToolName;
      }
      getPrivacyMode() {
        return this.privacyMode;
      }
      assertRootPromptBlobsLoadedForFullPromptRead() {
        if (!this.skippedRootPromptBlobs) {
          return;
        }
        throw new Error("Cannot read full root prompt messages when root prompt blobs were not loaded");
      }
      invalidateRootPromptPrefix() {
        if (this.skippedRootPromptBlobs) {
          this.rootPromptPrefixInvalidated = true;
        }
      }
      constructor(blobStore, conversationStateStructure, rootPromptBuilder, formattingOptions, modelId, options2) {
        _ConversationStateHandle_instances.add(this);
        this.blobStore = blobStore;
        this.conversationStateStructure = conversationStateStructure;
        this.rootPromptBuilder = rootPromptBuilder;
        this.formattingOptions = formattingOptions;
        this.modelId = modelId;
        this.agentTypeChangedFromPersistedState = false;
        this.isRootProjectConversation = false;
        this.mentionedAgentIds = [];
        this.plans = new Map();
        this.durableSkillBlocks = [];
        this.fileStates = new Map();
        this.readPaths = new Set();
        this.completedAskQuestionToolCallIds = new Set();
        this.communicateUpdateHistory = [];
        this.communicateUpdateStatesByParentToolCallId = new Map();
        this.backgroundSummarizationPromiseInfo = null;
        this.messagesUndergoingSummarization = null;
        this.backgroundSummarizationHasCompleted = false;
        this.backgroundSummarizationGenerationDurationMs = null;
        this.backgroundSummarizationCancellationToken = null;
        this.tokenDetailsStaleAfterSummarization = false;
        this.messageCountAtLastCompaction = void 0;
        this.recentUserMessageIds = [];
        this.olderAgentTurnCount = 0;
        this.summaryArchives = [];
        this.persistedSummaryArchiveBlobIds = new WeakMap();
        this.pushedSummaryArchiveCounts = new WeakMap();
        this.createdTurnSimulatedFields = new WeakMap();
        this.selfSummaryCount = 0;
        this.selfSummaryInputLimitFailureTokenCount = 0;
        this.trackedGitRepoBranches = [];
        this.subagentStates = new Map();
        this.subagentIdsPersistedBeforeRefLoad = new Set();
        this.subagentStateSummariesBesideRefs = new Map();
        this.subagentRunsByParentToolCallId = new Map();
        this.subagentThreads = new Map();
        this.lastSubagentByType = new Map();
        this.turnUsage = {
          inputTokens: 0,
          outputTokens: 0,
          cacheReadTokens: 0,
          cacheWriteTokens: 0,
          reasoningTokens: 0
        };
        this.pendingComputeStructure = null;
        this.skippedRootPromptBlobs = false;
        this.originalRootPromptMessagesJson = [];
        this.rootPromptPrefixInvalidated = false;
        this.privacyMode = this.conversationStateStructure._privacyMode;
        this.serdes = createRedactedSerdes(this.privacyMode, options2?.chunkedStepWrites === true ? {
          minValues: options2.chunkedStepWriteMinValues ?? CHUNKED_STRUCT_BINARY_MIN_VALUES
        } : void 0);
        this.serializeSubagentStatesAsBlobRefs = options2?.serializeSubagentStatesAsBlobRefs === true;
        this.inlineSubagentStateSummaries = options2?.inlineSubagentStateSummaries === true;
        this.restoreBlobFetchConcurrency = options2?.restoreBlobFetchConcurrency ?? RESTORE_BLOB_FETCH_CONCURRENCY;
        this.deferSubagentStateRefLoads = options2?.deferSubagentStateRefLoads === true && !this.inlineSubagentStateSummaries;
        this.persistedStateHygiene = options2?.persistedStateHygiene ?? {};
        this.previousWorkspaceUris = this.conversationStateStructure.previousWorkspaceUris.length > 0 ? [...this.conversationStateStructure.previousWorkspaceUris] : void 0;
        this.trackedGitRepoBranches = (this.conversationStateStructure.trackedGitRepoBranches ?? []).map(repo => ({
          repoPath: repo.repoPath.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
          branchName: repo.branchName
        }));
        this.mode = this.conversationStateStructure.mode;
        this.agentType = parseAgentType(this.conversationStateStructure.agentType);
        this.activeBranchName = this.conversationStateStructure.activeBranchName;
        this.isRootProjectConversation = this.conversationStateStructure.isRootProjectConversation === true;
        this.mentionedAgentIds = [...(this.conversationStateStructure.mentionedAgentIds ?? [])];
        const restoredDurableSkillBlocks = this.conversationStateStructure.durableSkillBlocks.map(block => block.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)).filter(block => block.length > 0);
        this.durableSkillBlocks = restoredDurableSkillBlocks;
        this.durableCustomModeId = this.conversationStateStructure.durableCustomModeId?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        this.conversationStartedTimestampMs = this.conversationStateStructure.conversationStartedTimestampMs;
        this.conversationStartedTimeZone = this.conversationStateStructure.conversationStartedTimeZone;
        const conversationTurnHandleSerde = this.createConversationTurnHandleSerde();
        this.turns = this.conversationStateStructure.turns.map(blobId => new LazyReference(conversationTurnHandleSerde, this.blobStore, blobId));
        this.todos = this.conversationStateStructure.todos.map(blobId => new LazyReference(this.serdes.todoItem, this.blobStore, blobId));
        this.tokenDetails = this.conversationStateStructure.tokenDetails ?? createRedactedConversationTokenDetails(this.conversationStateStructure._privacyMode, {});
        if (this.conversationStateStructure.summary) {
          this.summary = new LazyReference(this.serdes.conversationSummary, this.blobStore, this.conversationStateStructure.summary);
        }
        if (this.conversationStateStructure.plan) {
          this.plan = new LazyReference(this.serdes.conversationPlan, this.blobStore, this.conversationStateStructure.plan);
        }
        if (this.conversationStateStructure.summaryArchives) {
          this.summaryArchives = this.conversationStateStructure.summaryArchives.map(blobId => {
            const archive = new LazyReference(this.serdes.conversationSummaryArchive, this.blobStore, blobId);
            this.persistedSummaryArchiveBlobIds.set(archive, blobId);
            return archive;
          });
        }
        this.selfSummaryCount = this.conversationStateStructure.selfSummaryCount ?? 0;
        this.messageCountAtLastCompaction = this.conversationStateStructure.messageCountAtLastCompaction;
        this.recentUserMessageIds = [...(this.conversationStateStructure.recentUserMessageIds ?? [])];
        this.olderAgentTurnCount = this.conversationStateStructure.recentUserMessageIdsOlderTurnCount ?? this.turns.length;
        if (this.conversationStateStructure.subagentStates) {
          const subagentStateRefs = this.conversationStateStructure.subagentStateRefs;
          for (const [subagentId, redactedState] of this.conversationStateStructure.subagentStates) {
            const state = fromRedactedSubagentPersistedState(redactedState, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            if (subagentStateRefs?.has(subagentId) === true) {
              this.subagentStateSummariesBesideRefs.set(subagentId, state);
            } else {
              this.subagentStates.set(subagentId, state);
            }
          }
        }
        if (this.conversationStateStructure.subagentRunsByParentToolCallId) {
          for (const [parentToolCallId, redactedState] of this.conversationStateStructure.subagentRunsByParentToolCallId) {
            this.subagentRunsByParentToolCallId.set(parentToolCallId, fromRedactedSubagentRunState(redactedState, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
          }
        }
        const persistedSubagentThreads = this.conversationStateStructure.subagentThreads;
        if (persistedSubagentThreads instanceof Map) {
          for (const [subagentId, threadId] of persistedSubagentThreads) {
            const normalizedThreadId = normalizeNonEmptyString2(threadId);
            if (normalizedThreadId !== void 0) {
              this.subagentThreads.set(subagentId, normalizedThreadId);
            }
          }
        } else if (persistedSubagentThreads !== void 0) {
          for (const [subagentId, threadId] of Object.entries(persistedSubagentThreads)) {
            const normalizedThreadId = normalizeNonEmptyString2(threadId);
            if (normalizedThreadId !== void 0) {
              this.subagentThreads.set(subagentId, normalizedThreadId);
            }
          }
        }
        const legacyCommunicateUpdateHistory = (this.conversationStateStructure.communicateUpdateHistory ?? []).map(entry => new CommunicateUpdateHistoryEntry({
          step: entry.step.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
          messageIndex: entry.messageIndex
        }));
        const legacyCommunicateUpdateFinalSummary = this.conversationStateStructure.communicateUpdateFinalSummary?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        const legacyCommunicateUpdateCompletedSubtitle = this.conversationStateStructure.communicateUpdateCompletedSubtitle?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        this.communicateUpdateHistory = legacyCommunicateUpdateHistory;
        this.communicateUpdateFinalSummary = legacyCommunicateUpdateFinalSummary;
        this.communicateUpdateCompletedSubtitle = legacyCommunicateUpdateCompletedSubtitle;
        const persistedCommunicateUpdateStatesByParentToolCallId = this.conversationStateStructure.communicateUpdateStatesByParentToolCallId;
        if (persistedCommunicateUpdateStatesByParentToolCallId instanceof Map) {
          for (const [parentToolCallId, state] of persistedCommunicateUpdateStatesByParentToolCallId) {
            this.communicateUpdateStatesByParentToolCallId.set(parentToolCallId, new CommunicateUpdateTurnState({
              ...toCommunicateUpdateTurnState(state)
            }));
          }
        } else if (persistedCommunicateUpdateStatesByParentToolCallId !== void 0) {
          for (const [parentToolCallId, state] of Object.entries(persistedCommunicateUpdateStatesByParentToolCallId)) {
            this.communicateUpdateStatesByParentToolCallId.set(parentToolCallId, new CommunicateUpdateTurnState({
              ...toCommunicateUpdateTurnState(state)
            }));
          }
        }
        this.computeSubagentTrackingFromTimestamps();
      }
      computeSubagentTrackingFromTimestamps() {
        const result = computeSubagentTracking(this.subagentStates);
        this.lastUsedSubagentId = result.lastUsedSubagentId;
        this.lastSubagentByType = result.lastSubagentByType;
      }
      async loadSubagentStateRefs(ctx, subagentStateRefs) {
        if (subagentStateRefs === void 0 || subagentStateRefs.size === 0) {
          return;
        }
        const readCtx = withBlobReadKind(ctx, "subagent_state");
        const loadedEntries = await asyncMapValues(Array.from(subagentStateRefs.entries()), async ([subagentId, blobId]) => {
          const blob = await this.blobStore.getBlob(readCtx, blobId);
          if (!blob) {
            return {
              kind: "missing",
              subagentId,
              blobIdHex: toHex(blobId)
            };
          }
          try {
            const redactedState = this.serdes.subagentPersistedState.deserialize(blob);
            const state = fromRedactedSubagentPersistedState(redactedState, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            return {
              kind: "loaded",
              subagentId,
              state,
              blobId,
              blobData: blob
            };
          } catch (error3) {
            return {
              kind: "failed",
              error: error3
            };
          }
        }, {
          max: this.restoreBlobFetchConcurrency
        });
        const firstFailedLoad = loadedEntries.find(entry => entry.kind === "failed");
        if (firstFailedLoad !== void 0 && firstFailedLoad.kind === "failed") {
          throw firstFailedLoad.error;
        }
        for (const entry of loadedEntries) {
          if (entry.kind === "loaded") {
            serializedSubagentStateCache.set(entry.state, {
              blobId: entry.blobId,
              blobData: entry.blobData
            });
            if (!this.subagentIdsPersistedBeforeRefLoad.has(entry.subagentId)) {
              this.subagentStates.set(entry.subagentId, entry.state);
            }
            this.subagentStateSummariesBesideRefs.delete(entry.subagentId);
          } else if (entry.kind === "missing") {
            this.degradeMissingSubagentStateRef(ctx, entry.subagentId, entry.blobIdHex);
            this.subagentStateSummariesBesideRefs.delete(entry.subagentId);
          }
        }
        this.computeSubagentTrackingFromTimestamps();
      }
      degradeMissingSubagentStateRef(ctx, subagentId, blobIdHex) {
        const summary = this.subagentStateSummariesBesideRefs.get(subagentId);
        let fallback3;
        if (this.subagentIdsPersistedBeforeRefLoad.has(subagentId)) {
          fallback3 = "superseded";
        } else if (summary !== void 0) {
          fallback3 = "inline";
          this.subagentStates.set(subagentId, summary);
        } else {
          fallback3 = "dropped";
        }
        recordMissingSubagentStateBlob(ctx, {
          reader: "conversation_state",
          fallback: fallback3,
          subagentId,
          blobIdHex
        });
      }
      ensureSubagentStatesLoaded(ctx) {
        const unloaded = this.unloadedSubagentStateRefs;
        if (unloaded === void 0) {
          return Promise.resolve();
        }
        this.subagentStateRefsLoad ??= this.loadSubagentStateRefs(ctx, unloaded).then(() => {
          if (this.unloadedSubagentStateRefs === unloaded) {
            this.unloadedSubagentStateRefs = void 0;
          }
        }, error3 => {
          this.subagentStateRefsLoad = void 0;
          throw error3;
        });
        return this.subagentStateRefsLoad;
      }
      isDsv3() {
        return isCursorBigModel(this.modelId);
      }
      getOrInitializeConversationStartedDate(timeZone, mockNow) {
        if (this.conversationStartedTimestampMs !== void 0) {
          if (this.conversationStartedTimeZone === void 0) {
            throw new Error("conversationStartedTimestampMs was set without conversationStartedTimeZone");
          }
          return buildDateStringForTimestampMs(this.conversationStartedTimestampMs, this.conversationStartedTimeZone);
        }
        if (this.conversationStartedTimeZone !== void 0) {
          throw new Error("conversationStartedTimeZone was set without conversationStartedTimestampMs");
        }
        const conversationStartedTimestampMs = BigInt(mockNow?.getTime() ?? Date.now());
        const conversationStartedTimeZone = resolveConversationStartTimeZone(timeZone);
        const conversationStartedDate = buildDateStringForTimestampMs(conversationStartedTimestampMs, conversationStartedTimeZone);
        this.conversationStartedTimestampMs = conversationStartedTimestampMs;
        this.conversationStartedTimeZone = conversationStartedTimeZone;
        return conversationStartedDate;
      }
      setTodos(todos) {
        this.todos.length = 0;
        this.todos.push(...todos.map(todo => new EagerReference(this.serdes.todoItem, this.blobStore, todo)));
      }
      setSummary(summary) {
        this.summary = new EagerReference(this.serdes.conversationSummary, this.blobStore, summary);
      }
      pushSummaryArchive(summaryArchive) {
        const archive = new EagerReference(this.serdes.conversationSummaryArchive, this.blobStore, summaryArchive);
        this.summaryArchives.push(archive);
        this.pushedSummaryArchiveCounts.set(archive, summaryArchive.summarizedMessages.length);
      }
      readSummarizedMessageCount(ctx, archive) {
        const pushedCount = this.pushedSummaryArchiveCounts.get(archive);
        if (pushedCount !== void 0) {
          return pushedCount;
        }
        const persistedBlobId = this.persistedSummaryArchiveBlobIds.get(archive);
        if (persistedBlobId === void 0) {
          return archive.get(ctx).then(value => value.summarizedMessages.length);
        }
        return this.blobStore.getBlob(ctx, persistedBlobId).then(blob => {
          if (blob === void 0) {
            throw new BlobNotFoundError([toHex(persistedBlobId)]);
          }
          return this.serdes.conversationSummaryArchive.deserialize(blob).summarizedMessages.length;
        });
      }
      readUserMessageSimulatedFields(ctx, turn) {
        const created = this.createdTurnSimulatedFields.get(turn);
        if (created !== void 0) {
          return created;
        }
        return turn.get(ctx).then(async handle => {
          if (!(handle instanceof AgentConversationTurnHandle)) {
            return NO_SIMULATED_MESSAGE_FIELDS;
          }
          return simulatedMessageFieldsOf(await handle.userMessage.get(ctx));
        });
      }
      incrementSelfSummaryCount() {
        this.selfSummaryCount++;
        this.clearSelfSummaryInputLimitFailureTokenCount();
      }
      resetSelfSummaryCount() {
        this.selfSummaryCount = 0;
      }
      setSelfSummaryInputLimitFailureTokenCount(tokens) {
        this.selfSummaryInputLimitFailureTokenCount = tokens;
      }
      clearSelfSummaryInputLimitFailureTokenCount() {
        this.selfSummaryInputLimitFailureTokenCount = 0;
      }
      shouldSuppressSelfSummaryAfterInputLimitFailure(usedTokens) {
        return this.selfSummaryInputLimitFailureTokenCount !== 0 && usedTokens >= this.selfSummaryInputLimitFailureTokenCount;
      }
      setPlan(plan) {
        this.plan = plan ? new EagerReference(this.serdes.conversationPlan, this.blobStore, plan) : void 0;
      }
      async getPlan(ctx) {
        if (!this.plan) {
          return void 0;
        }
        return await this.plan.get(ctx);
      }
      upsertPlanEntry(entry) {
        this.plans.set(entry.id, entry);
      }
      setGoalState(goalState) {
        this.goalState = goalState;
      }
      recordFileState(path57, content, prevContent, skipReprioritization) {
        recordFileStateInMap(this.fileStates, this.blobStore, path57, content, prevContent, skipReprioritization);
      }
      async getFileState(ctx, path57) {
        const contentRef = this.fileStates.get(path57)?.content;
        if (contentRef === void 0) {
          return void 0;
        }
        return contentRef.get(ctx);
      }
      async hydrateUserMessageBlobText(ctx, userMessage) {
        const [textBytes, richTextBytes] = await Promise.all([userMessage.text.length === 0 && userMessage.textBlobId !== void 0 && userMessage.textBlobId.length > 0 ? this.blobStore.getBlob(ctx, userMessage.textBlobId) : Promise.resolve(void 0), (userMessage.richText === void 0 || userMessage.richText.length === 0) && userMessage.richTextBlobId !== void 0 && userMessage.richTextBlobId.length > 0 ? this.blobStore.getBlob(ctx, userMessage.richTextBlobId) : Promise.resolve(void 0)]);
        if (textBytes !== void 0) {
          userMessage.text = textDecoder2.decode(textBytes);
        } else if (userMessage.text.length === 0 && userMessage.textBlobId !== void 0 && userMessage.textBlobId.length > 0) {
          _logger3.warn(ctx, "Failed to hydrate user message text blob", {
            textBlobIdLength: userMessage.textBlobId.length
          });
        }
        if (richTextBytes !== void 0) {
          userMessage.richText = textDecoder2.decode(richTextBytes);
        } else if ((userMessage.richText === void 0 || userMessage.richText.length === 0) && userMessage.richTextBlobId !== void 0 && userMessage.richTextBlobId.length > 0) {
          _logger3.warn(ctx, "Failed to hydrate user message rich text blob", {
            richTextBlobIdLength: userMessage.richTextBlobId.length
          });
        }
      }
      async getLastUserPromptText(ctx) {
        for (let i = this.turns.length - 1; i >= 0; i--) {
          const turn = await this.turns[i].get(ctx);
          if (turn instanceof AgentConversationTurnHandle) {
            const userMessage = await turn.userMessage.get(ctx);
            if (userMessage.isSimulatedMsg !== true) {
              return userMessage.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
            }
          }
        }
        return void 0;
      }
      async findUserTurnMessageIds(ctx, args) {
        const found = new Set();
        if (args.messageIds.size === 0) {
          return found;
        }
        const fromIndex = resolveUserTurnMessageIdsFromIndex(this.recentUserMessageIds, {
          ...args,
          olderTurnCount: this.olderAgentTurnCount
        });
        if (fromIndex !== void 0) {
          return fromIndex;
        }
        for (let i = this.turns.length - 1; i >= 0; i--) {
          const turn = await this.turns[i].get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          let messageId = turn.getInnerStructure().userMessageId?.trim() ?? "";
          if (messageId.length === 0) {
            messageId = (await turn.userMessage.get(ctx)).messageId;
          }
          if (messageId.length === 0) {
            continue;
          }
          if (args.messageIds.has(messageId)) {
            found.add(messageId);
            if (found.size === args.messageIds.size) {
              break;
            }
          }
          if (messageId === args.stopAtMessageId) {
            break;
          }
        }
        return found;
      }
      async getUserPromptTextsByReferenceId(ctx) {
        const promptTextsByReferenceId = new Map();
        for (const turnRef of this.turns) {
          const turn = await turnRef.get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          const userMessage = await turn.userMessage.get(ctx);
          if (userMessage.isSimulatedMsg === true) {
            continue;
          }
          const promptReferenceId = userMessage.promptReferenceId;
          if (promptReferenceId === void 0 || promptReferenceId.length === 0 || promptTextsByReferenceId.has(promptReferenceId)) {
            continue;
          }
          promptTextsByReferenceId.set(promptReferenceId, userMessage.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
        }
        return promptTextsByReferenceId;
      }
      async resolvePromptReferenceUserMessageMatches(ctx, promptReferenceIds) {
        const requestedPromptReferenceIds = new Set(promptReferenceIds.filter(id => id.length > 0));
        if (requestedPromptReferenceIds.size === 0) {
          return [];
        }
        const seenPromptReferenceIds = new Set();
        const matches = [];
        for (let i = 0; i < this.turns.length; i++) {
          const turn = await this.turns[i].get(ctx);
          if (!(turn instanceof AgentConversationTurnHandle)) {
            continue;
          }
          const userMessage = await turn.userMessage.get(ctx);
          if (userMessage.isSimulatedMsg === true) {
            continue;
          }
          const promptReferenceId = userMessage.promptReferenceId;
          if (promptReferenceId === void 0 || promptReferenceId.length === 0 || !requestedPromptReferenceIds.has(promptReferenceId) || seenPromptReferenceIds.has(promptReferenceId)) {
            continue;
          }
          matches.push({
            promptReferenceId,
            messageId: userMessage.messageId,
            threadId: resolveUserMessageThreadId(userMessage) ?? promptReferenceId,
            turnIndex: i
          });
          seenPromptReferenceIds.add(promptReferenceId);
          if (seenPromptReferenceIds.size >= requestedPromptReferenceIds.size) {
            break;
          }
        }
        return matches;
      }