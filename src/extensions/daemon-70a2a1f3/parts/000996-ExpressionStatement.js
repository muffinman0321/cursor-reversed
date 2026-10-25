_ConversationStateHandle_instances = new WeakSet(), _ConversationStateHandle_suppressesMultitask = function _ConversationStateHandle_suppressesMultitask2(mode) {
      return this.isRootProjectConversation && mode === AgentMode.MULTITASK;
    }, _ConversationStateHandle_createAgentTurn = async function _ConversationStateHandle_createAgentTurn2(parentCtx, userMessage, requestContext, config2, resourceAccessor, options2, callerAppendsNotificationPrompt) {
      const env_3 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const span = __addDisposableResource58(env_3, createSpan(parentCtx.withName("createAgentTurn")), false);
        const ctx = span.ctx;
        ensureUserMessageTiming(userMessage);
        if (userMessage.isSimulatedMsg !== true) {
          this.resetSelfSummaryCount();
        }
        const projectSubagentDetails = userMessage.projectDetails?.subagent;
        const projectSideChatDetails = userMessage.projectDetails?.sideChat;
        const isRootProjectMessage = userMessage.projectDetails !== void 0 && projectSubagentDetails === void 0 && projectSideChatDetails === void 0;
        if (isRootProjectMessage) {
          this.isRootProjectConversation = true;
        }
        const isAgentAuthored = (userMessage.sentByAgentId ?? "") !== "" || userMessage.sender !== void 0;
        if (!isAgentAuthored) {
          this.recordMentionedAgentIds(userMessage.selectedContext?.pastChats ?? []);
        }
        this.getOrInitializeConversationStartedDate(requestContext.env?.timeZone, requestContext.env?.devMockPromptTime?.toDate());
        const sendMessageEnabled = isProjectSendMessageEnabled(this);
        if (options2?.sendMessageToolName !== void 0) {
          this.projectSendMessageToolName = options2.sendMessageToolName;
        }
        const sendMessageToolName = sendMessageEnabled ? this.projectSendMessageToolName : void 0;
        const prCodeTourToolName = options2?.prCodeTourToolName?.trim();
        const isProject = isRootProjectMessage;
        const isProjectKickoff = isProject && (options2?.isProjectKickoff ?? this.turns.length === 0);
        const projectName = isProjectKickoff ? normalizeProjectName(unwrapPossiblyRedactedCodeString(userMessage.projectDetails?.name)) : void 0;
        const projectInitDescription = isProjectKickoff ? unwrapPossiblyRedactedCodeString(userMessage.projectDetails?.initDescription) : void 0;
        const projectChildName = projectSubagentDetails !== void 0 || projectSideChatDetails !== void 0 ? normalizeProjectName(unwrapPossiblyRedactedCodeString(userMessage.projectDetails?.name)) : void 0;
        const skipPreTurnStateSnapshot = config2.featureFlags?.skipPreTurnStateSnapshot === true;
        const overlapPreTurnStateSnapshot = !skipPreTurnStateSnapshot && config2.featureFlags?.overlapPreTurnStateSnapshot === true;
        const stateSnapshotStart = performance.now();
        let stateSnapshotCompletedAt = stateSnapshotStart;
        const stateBeforeMessageBlobIdPromise = skipPreTurnStateSnapshot ? Promise.resolve(void 0) : (async () => {
          const stateBeforeMessage = await this.computeNewStructure(ctx);
          const stateBeforeMessageBytes = conversationStateStructureSerde2.serialize(fromRedactedConversationStateStructure(stateBeforeMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
          const stateBeforeMessageBlobId2 = await getBlobId(stateBeforeMessageBytes);
          stateSnapshotCompletedAt = performance.now();
          stateSnapshotDuration.histogram(ctx, stateSnapshotCompletedAt - stateSnapshotStart, {
            overlap: overlapPreTurnStateSnapshot ? "true" : "false"
          });
          getBlobMetadataCallback(this.blobStore)?.({
            blobId: stateBeforeMessageBlobId2,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.RedactedConversationStateStructure"
            }
          });
          void this.blobStore.setBlob(ctx, stateBeforeMessageBlobId2, stateBeforeMessageBytes);
          return stateBeforeMessageBlobId2;
        })();
        const overlappingTurnPreparationStart = performance.now();
        if (overlapPreTurnStateSnapshot) {
          void stateBeforeMessageBlobIdPromise.catch(() => {});
        }
        let stateBeforeMessageBlobId;
        if (!overlapPreTurnStateSnapshot) {
          stateBeforeMessageBlobId = await stateBeforeMessageBlobIdPromise;
        }
        userMessage = new UserMessage({
          ...userMessage
        });
        if (__classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_suppressesMultitask).call(this, userMessage.mode)) {
          userMessage.mode = AgentMode.AGENT;
        }
        if (stateBeforeMessageBlobId !== void 0) {
          userMessage.conversationStateBlobId = new Uint8Array(stateBeforeMessageBlobId);
        }
        if (!overlapPreTurnStateSnapshot && userMessage.projectDetails !== void 0) {
          retainRenderedProjectDetails(userMessage.projectDetails, {
            name: projectName ?? projectChildName,
            initDescription: projectInitDescription
          });
        }
        await this.hydrateUserMessageBlobText(ctx, userMessage);
        const modeForContextProcessing = this.resolveTurnMode(userMessage);
        const {
          userContent,
          selectedImages,
          selectedVideos,
          selectedDocuments,
          imageFilePaths
        } = await processSelectedContext(ctx, userMessage.selectedContext ?? new SelectedContext(), this.blobStore, config2, requestContext, resourceAccessor, modeForContextProcessing, this.modelId, userMessage.text, userMessage.simulatedMsgReason, this.privacyMode, {
          prCodeTourToolName
        });
        if (overlapPreTurnStateSnapshot) {
          const snapshotJoinStart = performance.now();
          stateBeforeMessageBlobId = await stateBeforeMessageBlobIdPromise;
          snapshotJoinWaitDuration.histogram(ctx, performance.now() - snapshotJoinStart);
          overlapSavedDuration.histogram(ctx, Math.max(0, Math.min(stateSnapshotCompletedAt, snapshotJoinStart) - overlappingTurnPreparationStart));
          if (stateBeforeMessageBlobId !== void 0) {
            userMessage.conversationStateBlobId = new Uint8Array(stateBeforeMessageBlobId);
          }
          if (userMessage.projectDetails !== void 0) {
            retainRenderedProjectDetails(userMessage.projectDetails, {
              name: projectName ?? projectChildName,
              initDescription: projectInitDescription
            });
          }
        }
        if (isProject && config2.featureFlags?.cloudCoordinatorToolsEnabled === true) {
          this.communicateUpdateHistory = [];
          this.communicateUpdateFinalSummary = void 0;
          this.communicateUpdateCompletedSubtitle = void 0;
        }
        const customModeIntent = userMessage.customModeIntent?.intent;
        if (customModeIntent?.case === "exit") {
          this.durableSkillBlocks = [];
          this.durableCustomModeId = void 0;
        } else if (customModeIntent?.case === "enter") {
          const {
            selectedSkills
          } = resolveSelectedContextSkillSections(userMessage.selectedContext ?? new SelectedContext());
          const renderedModeBlock = renderDurableCustomModeSkillBlock(selectedSkills, customModeIntent.value);
          if (renderedModeBlock !== void 0 && renderedModeBlock.length > 0) {
            this.durableSkillBlocks = [renderedModeBlock];
            this.durableCustomModeId = customModeIntent.value.id;
          } else if (this.durableCustomModeId !== void 0 && this.durableCustomModeId !== customModeIntent.value.id) {
            this.durableSkillBlocks = [];
            this.durableCustomModeId = void 0;
          }
        }
        if (imageFilePaths && imageFilePaths.length > 0 && config2.enableImageFiles) {
          const imageFilePathsText = `<image_files>
The following images were provided by the user and saved to disk for future use:
${imageFilePaths.map((path57, i) => `${i + 1}. ${path57}`).join("\n")}

These files can be read with tools, copied to other locations, or attached to subagents using the file_attachments parameter.
</image_files>`;
          userContent.push({
            type: "text",
            text: imageFilePathsText
          });
        }
        let previousMode;
        if (this.turns.length > 0) {
          previousMode = __classPrivateFieldGet2(this, _ConversationStateHandle_instances, "m", _ConversationStateHandle_suppressesMultitask).call(this, this.mode) ? AgentMode.AGENT : this.mode;
        }
        const previousAgentType = this.hasAgentTypeChangedFromPersistedState() === true ? parseAgentType(this.conversationStateStructure.agentType) : this.agentType;
        const workspaceUris = extractWorkspaceUris(parentCtx, requestContext);
        const workspaceReminder = processWorkspaceChangeReminder(parentCtx, workspaceUris.map(uri => uri.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)), this.previousWorkspaceUris?.map(uri => uri.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)), this.agentType, previousAgentType);
        if (workspaceReminder) {
          const needsNewline = userContent.length > 0;
          userContent.push({
            type: "text",
            text: needsNewline ? `

${workspaceReminder}` : workspaceReminder
          });
        }
        this.previousWorkspaceUris = workspaceUris.length > 0 ? [...workspaceUris] : void 0;
        const currentTrackedGitRepoBranches = toTrackedGitRepoBranches(requestContext.gitRepos);
        if (config2.featureFlags?.enableTrackedGitRepoState === true) {
          const branchReminder = buildTrackedGitRepoBranchReminder(this.trackedGitRepoBranches, requestContext.gitRepos, config2.featureFlags.enhancedBranchChangeReminder === true);
          if (branchReminder) {
            const needsNewline = userContent.length > 0;
            userContent.push({
              type: "text",
              text: needsNewline ? `

${branchReminder}` : branchReminder
            });
          }
        }
        this.trackedGitRepoBranches = currentTrackedGitRepoBranches;
        const currentModeForReminder = this.resolveTurnMode(userMessage);
        const modeReminder = processModeSystemReminder(currentModeForReminder, config2, requestContext, previousMode);
        const shouldSuppressFirstTurnMultitaskEnterReminderInUserContent = this.turns.length === 0 && config2.userInfoDisplayOptions?.disable !== true && currentModeForReminder === AgentMode.MULTITASK;
        const projectSubagentStoreDir = unwrapPossiblyRedactedCodeString(projectSubagentDetails?.storeDir);
        const projectSubagentId = getConversationId(ctx);
        const isProjectThreadFirstMessage = options2?.isProjectKickoff ?? this.turns.length === 0;
        const projectSubagentPrompt = projectSubagentDetails !== void 0 && projectSubagentId !== void 0 && isProjectThreadFirstMessage ? formatProjectThreadPrompt({
          projectName: projectChildName,
          storeDir: projectSubagentStoreDir,
          subagentId: projectSubagentId,
          promptText: config2.projectPromptTextGenerator?.(),
          mountedAgentStores: requestContext.env?.mountedAgentStores,
          workerFileLinksEnabled: config2.featureFlags?.projectCoordinatorWorkerFileLinks === true
        }) : projectSubagentStoreDir !== void 0 && projectSubagentId !== void 0 ? formatProjectSubagentPrompt({
          storeDir: projectSubagentStoreDir,
          subagentId: projectSubagentId
        }) : void 0;
        const projectSideChatStoreDir = unwrapPossiblyRedactedCodeString(projectSideChatDetails?.storeDir);
        const projectSideChatPrompt = projectSideChatStoreDir !== void 0 ? formatProjectSideChatPrompt({
          projectName: projectChildName,
          storeDir: projectSideChatStoreDir,
          promptText: config2.projectPromptTextGenerator?.()
        }) : void 0;
        const projectChildPrompt = projectSubagentPrompt ?? projectSideChatPrompt;
        const projectRootPrompt = isProject ? formatProjectPrompt(isProjectKickoff ? "initial" : resolveProjectCadenceKind({
          priorTurnCount: this.turns.length,
          interval: config2.projectReminderCadenceIntervalGenerator?.() ?? config2.projectReminderCadenceInterval
        }), {
          projectName,
          initDescription: projectInitDescription,
          promptText: config2.projectPromptTextGenerator?.(),
          guidanceText: config2.projectPromptGuidanceGenerator?.(),
          sendMessageToolName,
          coordinatorToolsEnabled: config2.featureFlags?.cloudCoordinatorToolsEnabled === true,
          coordinatorProgressEnabled: config2.featureFlags?.cloudCoordinatorProgressEnabled === true,
          coordinatorSteerFollowupsEnabled: config2.featureFlags?.cloudCoordinatorSteerFollowupsEnabled === true,
          coordinatorPlacementConsentEnabled: config2.featureFlags?.cloudCoordinatorPlacementConsentEnabled === true,
          coordinatorCrossEnvironmentPlacementEnabled: config2.featureFlags?.cloudCoordinatorCrossEnvironmentPlacementEnabled === true,
          coordinatorRepoPlacementEnabled: config2.featureFlags?.cloudCoordinatorRepoPlacementEnabled === true,
          coordinatorAskQuestionEnabled: config2.featureFlags?.cloudCoordinatorAskQuestionEnabled !== false,
          agentChatLinksEnabled: config2.featureFlags?.enableAgentChatLinks !== false,
          workerFileLinksEnabled: config2.featureFlags?.projectCoordinatorWorkerFileLinks === true,
          firstProjectOnboarding: clampFirstProjectOnboardingForTurn(config2.firstProjectOnboarding, this.turns.length)
        }) : void 0;
        const projectPromptBody = isProject ? projectRootPrompt : projectChildPrompt;
        const projectPrompt = projectPromptBody !== void 0 ? `<system_reminder>
${projectPromptBody}
</system_reminder>` : "";
        const workerParentMessagingPrompt = config2.featureFlags?.cloudWorkerParentMessagingEnabled === true ? `<system_reminder>
${formatWorkerParentMessagingPrompt()}
</system_reminder>` : "";
        const midLevelParentMessagingPrompt = config2.featureFlags?.cloudMidLevelParentMessagingEnabled === true ? `<system_reminder>
${formatMidLevelParentMessagingPrompt()}
</system_reminder>` : "";
        const coordinatorTurnReminderText = config2.coordinatorUserTurnSystemReminderGenerator?.({
          prepended: options2?.prepended === true
        }) ?? "";
        const coordinatorTurnReminder = coordinatorTurnReminderText.length > 0 ? `<system_reminder>
${coordinatorTurnReminderText}
</system_reminder>` : "";
        const userTurnSystemReminder = joinUserTurnSystemReminders(options2?.additionalUserTurnSystemReminder ?? "", processExplicitModelRequestSystemReminder(ctx), processAntiAskQuestionSystemReminder(config2), shouldSuppressFirstTurnMultitaskEnterReminderInUserContent ? "" : modeReminder, projectPrompt, workerParentMessagingPrompt, midLevelParentMessagingPrompt, coordinatorTurnReminder);
        if (userTurnSystemReminder) {
          const needsNewline = userContent.length > 0;
          userContent.push({
            type: "text",
            text: needsNewline ? `

${userTurnSystemReminder}` : userTurnSystemReminder
          });
        }
        const subagentReminder = userMessage.subagentSystemReminder !== void 0 && userMessage.subagentSystemReminder !== "" ? `<system_reminder>
${userMessage.subagentSystemReminder}
</system_reminder>` : "";
        if (subagentReminder) {
          const needsNewline = userContent.length > 0;
          userContent.push({
            type: "text",
            text: needsNewline ? `

${subagentReminder}` : subagentReminder
          });
        }
        const previousAgentTurn = await getPreviousAgentConversationTurn(ctx, this.turns);
        const previousModelMcid = previousAgentTurn !== void 0 ? decryptTurnModelMcid(previousAgentTurn, config2.decryptMcidAndParams) : void 0;
        const currentModelMcid = config2.model?.mcid;
        const skipBetweenTurnReminders = userMessage.simulatedMsgReason === SimulatedMsgReason.BACKGROUND_TASK_COMPLETION;
        if (!skipBetweenTurnReminders && previousModelMcid !== void 0 && previousModelMcid.length > 0 && currentModelMcid !== void 0 && currentModelMcid.length > 0 && config2.encryptedMcidAndParams !== void 0 && config2.encryptedMcidAndParams.length > 0 && previousModelMcid !== currentModelMcid) {
          const needsNewline = userContent.length > 0;
          userContent.push({
            type: "text",
            text: needsNewline ? `

${MODEL_SWITCH_REMINDER}` : MODEL_SWITCH_REMINDER
          });
        }
        const offloadReminderDelivery = !skipBetweenTurnReminders ? "user_content" : callerAppendsNotificationPrompt ? "caller" : "hidden";
        const currentDynamicToolCount = offloadReminderDelivery === "hidden" ? void 0 : options2?.dynamicToolCount;
        const currentDynamicToolNames = options2?.dynamicToolNames ?? [];
        const dynamicToolMetaNames = options2?.dynamicToolMetaNames;
        let callerOffloadReminder;
        if (currentDynamicToolCount !== void 0 && currentDynamicToolCount > 0 && dynamicToolMetaNames !== void 0) {
          const previousSnapshot = await getPreviousRecordedDynamicToolSnapshot(ctx, this.turns, config2.previousRecordedDynamicToolCountScanLimit ?? PREVIOUS_RECORDED_DYNAMIC_TOOL_COUNT_SCAN_LIMIT);
          if (shouldInjectDynamicToolsOffloadReminder(previousSnapshot?.count, currentDynamicToolCount)) {
            const newlyOffloadedToolNames = diffNewlyOffloadedToolNames({
              current: currentDynamicToolNames,
              previous: previousSnapshot?.names ?? []
            });
            const reminder = buildDynamicToolsOffloadedReminder(dynamicToolMetaNames, newlyOffloadedToolNames);
            dynamicToolsOffloadReminderInjected.increment(ctx, 1, {
              named: newlyOffloadedToolNames.length > 0 ? "true" : "false",
              "user.is_dev": getIsDevFromContext(ctx) ? "true" : "false"
            });
            if (offloadReminderDelivery === "caller") {
              callerOffloadReminder = reminder;
            } else {
              const needsNewline = userContent.length > 0;
              userContent.push({
                type: "text",
                text: needsNewline ? `

${reminder}` : reminder
              });
            }
          }
        }
        const recentlyAddedPluginReminder = buildRecentlyAddedPluginReminder(requestContext.recentlyAddedPlugin);
        if (recentlyAddedPluginReminder) {
          const needsNewline = userContent.length > 0;
          userContent.push({
            type: "text",
            text: needsNewline ? `

${recentlyAddedPluginReminder}` : recentlyAddedPluginReminder
          });
        }
        const enableHookAdditionalContext = config2.featureFlags?.enableHookAdditionalContext === true;
        const enableAgentStoreConflictNotices = config2.featureFlags?.enableAgentStoreConflictNotices === true;
        if (enableHookAdditionalContext || enableAgentStoreConflictNotices) {
          const contexts = enableHookAdditionalContext ? userMessage.hookAdditionalContexts : userMessage.hookAdditionalContexts.filter(c => c.hookEventName === "agentStoreConflict");
          for (const hookAdditionalContext of contexts) {
            const hookAdditionalContextReminder = renderHookAdditionalContextSystemReminder(hookAdditionalContext.content);
            if (hookAdditionalContextReminder) {
              const needsNewline = userContent.length > 0;
              userContent.push({
                type: "text",
                text: needsNewline ? `

${hookAdditionalContextReminder}` : hookAdditionalContextReminder
              });
            }
          }
        }
        const eagerEditingNote = config2.isEagerEditingModel === true ? `<system_reminder>
IMPORTANT: It is bad to be over-eager with making edits vs just answering the question when that is not what the user wants. Think carefully before deciding to edit.
</system_reminder>
` : "";
        const currentTimePrefix = config2.featureFlags?.userMessageTimestamps === true ? buildTimestampPrefix(requestContext.env?.timeZone, requestContext.env?.devMockPromptTime?.toDate()) : "";
        const promptReferenceIdResolution = resolvePromptReferenceId(config2.featureFlags?.glassMetaParentAgent === true, userMessage.promptReferenceId, userMessage.messageId, userContent);
        if (promptReferenceIdResolution.shouldIncludePromptReferenceIdTag && promptReferenceIdResolution.promptReferenceId !== void 0) {
          const promptReferenceIdTag = renderUserMessageIdTag(promptReferenceIdResolution.promptReferenceId);
          userContent.unshift({
            type: "text",
            text: promptReferenceIdTag
          });
        }
        const exposeMessageIds = sendMessageEnabled && shouldExposeIncomingMessageId(userMessage);
        const replyToMessageIdTag = exposeMessageIds && config2.featureFlags?.projectSendMessageReplyTo === true ? renderReplyToMessageIdTag(userMessage.replyTo) : void 0;
        if (replyToMessageIdTag !== void 0) {
          userContent.unshift({
            type: "text",
            text: replyToMessageIdTag
          });
        }
        const incomingMessageIdTag = exposeMessageIds ? renderIncomingMessageIdTag(userMessage.messageId) : void 0;
        if (incomingMessageIdTag !== void 0) {
          userContent.unshift({
            type: "text",
            text: incomingMessageIdTag
          });
        }
        userContent.push({
          type: "text",
          text: `${currentTimePrefix}${renderUserTurnText({
            text: userMessage.text,
            sender: userMessage.sender,
            frameMessageSender: config2.frameMessageSender,
            forkedContext: userMessage.forkedContext,
            eagerEditingNote
          })}`
        });
        const promptReferenceId = !promptReferenceIdResolution.hasStructuredPromptReferenceId && promptReferenceIdResolution.promptReferenceId !== void 0 ? promptReferenceIdResolution.promptReferenceId : userMessage.promptReferenceId;
        const threadId = resolveUserMessageThreadId({
          ...userMessage,
          promptReferenceId,
          messageId: userMessage.messageId
        });
        const storedSelectedDocuments = this.privacyMode === PrivacyMode.NO_STORAGE ? [] : selectedDocuments;
        const storedSelectedVideos = this.privacyMode === PrivacyMode.NO_STORAGE ? [] : selectedVideos;
        userMessage = new UserMessage({
          ...userMessage,
          ...(promptReferenceId !== void 0 ? {
            promptReferenceId
          } : {}),
          selectedContext: new SelectedContext({
            ...userMessage.selectedContext,
            selectedDocuments: storedSelectedDocuments,
            selectedImages,
            selectedVideos: storedSelectedVideos
          })
        });
        if (threadId !== void 0) {
          userMessage.threadId = threadId;
        }
        const requestId = getRequestId(ctx);
        const isProjectSendMessageRequestBoundary = sendMessageEnabled && userMessage.isSimulatedMsg !== true;
        const isSyntheticUserTurn = userMessage.isSimulatedMsg === true && config2.featureFlags?.compactionSkipsSimulatedUserTurns === true;
        const isAgentMessageTurn = rendersAsAgentMessage(userMessage.sender, config2.frameMessageSender);
        const message = {
          role: "user",
          content: userContent,
          ...((requestId !== void 0 || isProjectSendMessageRequestBoundary || isSyntheticUserTurn || isAgentMessageTurn) && {
            providerOptions: {
              cursor: {
                ...(requestId !== void 0 ? {
                  requestId
                } : {}),
                ...(isProjectSendMessageRequestBoundary ? {
                  [PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY]: true
                } : {}),
                ...(isSyntheticUserTurn ? {
                  [SYNTHETIC_USER_TURN_PROVIDER_KEY]: true
                } : {}),
                ...(isAgentMessageTurn ? {
                  [AGENT_MESSAGE_TURN_PROVIDER_KEY]: true
                } : {})
              }
            }
          })
        };
        const redactedMessage = toRedactedCoreMessage(message, this.privacyMode);
        coreToRedactedMap.set(message, redactedMessage);
        if (userMessage.simulatedMsgReason !== SimulatedMsgReason.BACKGROUND_TASK_COMPLETION) {
          this.rootPromptBuilder.appendMessages(redactedMessage);
        }
        const redactedUserMessage = toRedactedUserMessage2(userMessage, this.privacyMode);
        const userMessageBlobStart = performance.now();
        const serializedUserMessage = this.serdes.userMessage.serialize(redactedUserMessage);
        const userMessageBlobId = await getBlobId(serializedUserMessage);
        getBlobMetadataCallback(this.blobStore)?.({
          blobId: userMessageBlobId,
          blobType: {
            kind: "proto",
            typeName: "agent.v1.UserMessage"
          }
        });
        await this.blobStore.setBlob(ctx, userMessageBlobId, serializedUserMessage);
        userMessageBlobDuration.histogram(ctx, performance.now() - userMessageBlobStart);
        const routedModelDisplayName = options2?.recordRoutedModelDisplayName === true ? config2.routedModelDisplayName?.trim() : void 0;
        const inner = new AgentConversationTurnStructure({
          userMessage: new Uint8Array(userMessageBlobId),
          steps: [],
          requestId,
          encryptedModel: config2.encryptedMcidAndParams,
          ...(currentDynamicToolCount !== void 0 ? {
            dynamicToolCount: currentDynamicToolCount,
            dynamicToolNames: [...currentDynamicToolNames]
          } : {}),
          ...(routedModelDisplayName !== void 0 && routedModelDisplayName !== "" ? {
            routedModelDisplayName
          } : {}),
          ...(userMessage.messageId.trim().length > 0 ? {
            userMessageId: userMessage.messageId.trim()
          } : {})
        });
        const turn = new AgentConversationTurnHandle(this.blobStore, this.serdes, this.privacyMode, inner, this.rootPromptBuilder);
        const turnReference = new EagerReference({
          deserialize: blob => {
            const outer = conversationTurnStructureSerde2.deserialize(blob);
            if (outer.turn.case !== "agentConversationTurn") {
              throw new Error("Expected agent turn");
            }
            return new AgentConversationTurnHandle(this.blobStore, this.serdes, this.privacyMode, outer.turn.value, this.rootPromptBuilder);
          },
          serialize: value => value.serialize()
        }, this.blobStore, turn);
        this.turns.push(turnReference);
        this.createdTurnSimulatedFields.set(turnReference, simulatedMessageFieldsOf(userMessage));
        this.olderAgentTurnCount += appendRecentUserMessageId(this.recentUserMessageIds, userMessage.messageId, config2.recentUserMessageIdIndexLimit ?? RECENT_USER_MESSAGE_ID_INDEX_LIMIT);
        return {
          turn,
          systemReminder: callerOffloadReminder
        };
      } catch (e_3) {
        env_3.error = e_3;
        env_3.hasError = true;
      } finally {
        __disposeResources58(env_3);
      }
    };