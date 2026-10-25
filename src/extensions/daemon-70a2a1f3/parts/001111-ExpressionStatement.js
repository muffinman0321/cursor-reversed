createTaskTool = (resourceAccessor, getTaskToolConfig, parentModelInfo, stateHandler, subagentConfigs, options2) => {
      const {
        readonlyShellEnabled,
        allowCustomModelId,
        includeModelParameter = true,
        modelParameterDescription,
        includeExploreSubagent,
        enableExecuteHookExec,
        subagentModels: configuredSubagentModels,
        subagentModelsInUserInfo = false,
        subagentInheritGuidance = subagentModelsInUserInfo,
        compactSubagentModelCatalog = false,
        catalogUpdatesOnUserTurns = false,
        catalogsInDynamicDescription = false,
        isModelBlocked,
        isModelValid,
        parentMaxMode,
        forceModelId,
        subagentModelForcePolicy,
        compareModelCosts,
        requiresMaxMode: requiresMaxMode2,
        requireServerSideSubagent,
        configuredSteps,
        useClientSideSubagent,
        enableCloudAsyncSubagents,
        defaultSubagentsRunInBackground,
        enableMultitaskMode,
        enableJobCompletionNotifications,
        forbidPollingOnlyInBackgroundHint = false,
        enableAgentChatLinks = true,
        cloudCoordinatorTaskVariant,
        enableExploreParentModelInheritance,
        subagentExperimentGroup,
        subagentCredentials,
        attachedMediaUrlProvider,
        geminiVideoAttachedMediaUrlProvider,
        inlineVideoMaxBytes,
        signedUrlVideoMaxBytes,
        trustedVideoAttachmentRoots,
        selfForkTurns
      } = options2;
      if (selfForkTurns !== void 0) {
        assertValidForkTurns(selfForkTurns);
      }
      const subagentModels = advertisedSubagentModels(configuredSubagentModels, subagentModelForcePolicy, forceModelId);
      const canUseClientSideSubagent = Boolean(useClientSideSubagent) && !requireServerSideSubagent;
      const supportsAsyncSubagents = canUseClientSideSubagent || enableCloudAsyncSubagents === true;
      const allowResumeSelfFork = supportsAsyncSubagents && options2.allowResumeSelfFork === true;
      const enableSubagentInterrupt = supportsAsyncSubagents && options2.enableSubagentInterrupt === true;
      const shouldDefaultSubagentsRunInBackground = supportsAsyncSubagents && defaultSubagentsRunInBackground === true;
      const taskToolNotificationHintsEnabled = enableJobCompletionNotifications === true && supportsAsyncSubagents;
      const enableTaskToolHooksExec = Boolean(enableExecuteHookExec);
      const taskSchemaOptions = {
        resumeOnlySubagentConfigs: options2.resumeOnlySubagentConfigs,
        allowCustomModelId,
        includeModelParameter,
        modelParameterDescription,
        subagentModels,
        subagentModelsInUserInfo,
        subagentInheritGuidance,
        catalogUpdatesOnUserTurns,
        useClientSideSubagent: canUseClientSideSubagent,
        includeRunInBackgroundInTaskSchema: supportsAsyncSubagents,
        defaultSubagentsRunInBackground: shouldDefaultSubagentsRunInBackground,
        enableSubagentInterrupt,
        environmentParamForSubagent: options2.environmentParamForSubagent === true,
        requestedEnvironmentBuildParamForSubagent: options2.requestedEnvironmentBuildParamForSubagent === true,
        cloudSubagentTargeting: options2.cloudSubagentTargeting === true,
        requireExplicitSubagentTypeForNewSession: options2.requireExplicitSubagentTypeForNewSession === true,
        allowResumeSelfFork,
        enableMultitaskMode,
        taskToolNotificationHintsEnabled,
        enableAgentChatLinks
      };
      const {
        schemaTowardsModel,
        schemaForParsing
      } = memoizedTaskParametersSchema(subagentConfigs, taskSchemaOptions);
      const replayConfigs = (options2.resumeOnlySubagentConfigs ?? []).filter(config2 => findSubagentConfigByName(subagentConfigs, getSubagentTypeName(config2.subagent_type)) === void 0);
      const replaySchema = replayConfigs.length > 0 && options2.supportsRetiredSubagentReattachment === true && canUseClientSideSubagent ? memoizedTaskParametersSchema([subagentConfigs[0], ...subagentConfigs.slice(1), ...replayConfigs], {
        ...taskSchemaOptions,
        resumeOnlySubagentConfigs: void 0
      }).schemaForParsing : schemaForParsing;
      const isPendingReplay = (ctx, meta) => options2.supportsRetiredSubagentReattachment === true && replayConfigs.length > 0 && canUseClientSideSubagent && ctx.get(pendingSubagentReplayKey) !== void 0 && meta.toolCallId.length > 0 && ctx.get(pendingSubagentReplayKey)?.toolCallId === meta.toolCallId;
      const toolName = options2.toolName ?? getTaskToolName(parentModelInfo);
      const areCatalogsInUserInfo = options3 => subagentModelsInUserInfo || !isPromptVisibleDescription(options3) && !catalogsInDynamicDescription;
      const taskDescriptionPartsCache = new WeakMap();
      const getTaskDescriptionParts = (props, catalogsInUserInfo) => {
        let partsByPlacement = taskDescriptionPartsCache.get(props);
        const cachedParts = partsByPlacement?.get(catalogsInUserInfo);
        if (cachedParts !== void 0) {
          return cachedParts;
        }
        const {
          allTools
        } = props;
        const parts = buildTaskToolDescriptionParts({
          parentModelInfo,
          configs: subagentConfigs,
          defaultResumeMode: SubagentResumeMode.DEFAULT,
          includeExploreSubagent,
          useClientSideSubagent: canUseClientSideSubagent,
          includeRunInBackgroundInTaskSchema: supportsAsyncSubagents,
          enableSubagentInterrupt,
          taskToolNotificationHintsEnabled,
          allowResumeSelfFork,
          enableAgentChatLinks,
          includeModelParameter,
          subagentModels,
          subagentModelsInUserInfo,
          subagentInheritGuidance,
          compactSubagentModelCatalog,
          catalogsInUserInfo,
          catalogUpdatesOnUserTurns,
          toolLabel: toolName,
          readToolName: allTools.READ?.name,
          globToolName: allTools.GLOB?.name,
          subagentExperimentGroup,
          descriptionBase: options2.descriptionBase
        });
        let fullDescription = parts.fullDescription;
        if (taskToolNotificationHintsEnabled) {
          const awaitToolName = allTools.AWAIT?.name;
          const awaitPollClause = forbidPollingOnlyInBackgroundHint ? `${awaitToolName} or poll it` : `${awaitToolName}, poll, or proactively check on its progress`;
          const pollClause = forbidPollingOnlyInBackgroundHint ? "poll it" : "poll or proactively check on its progress";
          fullDescription += awaitToolName ? `

When an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${awaitPollClause}. Continue with other work or end your turn instead. Don't mention this to the user.` : `

When an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${pollClause}. Continue with other work or end your turn instead. Don't mention this to the user.`;
        }
        if (subagentExperimentGroup === "no-subagent-unless-asked") {
          fullDescription = `IMPORTANT: Do NOT use this tool unless the user has explicitly asked you to use subagents, delegate to agents, or use the ${toolName} tool. You should perform tasks directly using your own tools instead of delegating to subagents. Only use this tool when the user specifically requests it.

` + fullDescription;
        }
        const descriptionParts = {
          ...parts,
          fullDescription
        };
        if (partsByPlacement === void 0) {
          partsByPlacement = new Map();
          taskDescriptionPartsCache.set(props, partsByPlacement);
        }
        partsByPlacement.set(catalogsInUserInfo, descriptionParts);
        return descriptionParts;
      };
      const buildTaskDescription = (props, options3) => getTaskDescriptionParts(props, areCatalogsInUserInfo(options3)).fullDescription;
      const createParentStateAccessor = () => ({
        restoreSubagentState: (ctx, subagentId) => stateHandler.restoreSubagentState(ctx, subagentId),
        resolveSubagentId: subagentIdOrBcId => stateHandler.resolveSubagentId(subagentIdOrBcId),
        getSubagentIdToResume: (typeName, mode) => stateHandler.getSubagentIdToResume(typeName, mode),
        getConversationState: async ctx => {
          const result = await stateHandler.computeNewStructure(ctx);
          return fromRedactedConversationStateStructure(result, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        },
        getRootPromptMessages: () => stateHandler.rootPromptBuilder.getMessages().map(message => fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED))
      });
      const parseTaskToolCallArgs = rawArgs => {
        let parsedJson;
        try {
          parsedJson = typeof rawArgs === "string" ? JSON.parse(rawArgs) : rawArgs;
        } catch (error3) {
          const message = error3 instanceof Error ? error3.message : "Failed to parse arguments";
          throw new ToolCallArgParseError(`Invalid arguments:
argument: ${message}`);
        }
        const parseResult = schemaForParsing.safeParse(parsedJson);
        if (!parseResult.success) {
          const errorMessages = parseResult.error.errors.map(err => {
            const path57 = err.path.length > 0 ? err.path.join(".") : "argument";
            return `${path57}: ${err.message}`;
          });
          throw new ToolCallArgParseError(`Invalid arguments:
${errorMessages.join("\n")}`);
        }
        const parsedArgs = parseResult.data;
        assertResumeSelfForkAllowed(parsedArgs, allowResumeSelfFork);
        assertMachineAndLegacyArgsNotBothSet(parsedArgs);
        assertCloudOnlyTaskArgsAllowed(parsedArgs);
        return parsedArgs;
      };
      const createTaskToolHookInput = args => ({
        description: args.description,
        prompt: args.prompt,
        model: args.model,
        environment: args.environment,
        cloud_base_branch: args.cloud_base_branch,
        cloud_requested_environment_build_id: args.cloud_requested_environment_build_id,
        machine: args.machine,
        resume: args.resume,
        interrupt: args.interrupt,
        subagent_type: args.subagent_type,
        run_in_background: args.run_in_background,
        file_attachments: args.file_attachments
      });
      const applyUpdatedInputToTaskArgs = (rawArgs, updatedInput) => {
        const mergedArgs = {
          ...rawArgs,
          ...updatedInput
        };
        const parseResult = schemaForParsing.safeParse(mergedArgs);
        if (!parseResult.success) {
          const errorMessages = parseResult.error.errors.map(err => {
            const path57 = err.path.length > 0 ? err.path.join(".") : "argument";
            return `${path57}: ${err.message}`;
          });
          throw new ToolCallArgParseError(`Invalid preToolUse updated_input:
${errorMessages.join("\n")}`);
        }
        const parsedArgs = parseResult.data;
        assertResumeSelfForkAllowed(parsedArgs, allowResumeSelfFork);
        assertMachineAndLegacyArgsNotBothSet(parsedArgs);
        assertCloudOnlyTaskArgsAllowed(parsedArgs);
        return parsedArgs;
      };
      const applyTaskPreToolUseUpdatedInput = async (ctx, rawArgs, toolCallId) => {
        if (!enableTaskToolHooksExec) {
          return rawArgs;
        }
        const hookResult = await executeRemotePreToolUseHookWithPermissionCheck({
          ctx,
          toolName,
          toolInput: createTaskToolHookInput(rawArgs),
          requestContext: {
            toolCallId
          },
          options: {
            resourceAccessor,
            enableExecuteHookExec: enableTaskToolHooksExec,
            configuredSteps
          }
        });
        if (!hookResult.updatedInput) {
          return rawArgs;
        }
        return applyUpdatedInputToTaskArgs(rawArgs, hookResult.updatedInput);
      };
      const applyDefaultRunInBackground = rawArgs => {
        if (!shouldDefaultSubagentsRunInBackground || rawArgs.run_in_background !== void 0) {
          return rawArgs;
        }
        return {
          ...rawArgs,
          run_in_background: true
        };
      };
      const getUpdatedTaskRawArgs = async (ctx, rawArgs, toolCallId) => await applyTaskPreToolUseUpdatedInput(ctx, applyDefaultRunInBackground(rawArgs), toolCallId);
      const getTaskToolRuntimeConfig = async (ctx, prepared, modelParameters) => {
        logger83.info(ctx, "Getting Task tool config", {
          toolCallId: prepared.toolCallId,
          subagentType: prepared.subagentTypeName,
          overriddenModelId: prepared.resolvedModelId
        });
        try {
          return await getTaskToolConfig(prepared.resolvedModelId, prepared.subagentType, modelParameters);
        } catch (configError) {
          logger83.error(ctx, "Failed to get Task tool config", configError, {
            toolCallId: prepared.toolCallId,
            subagentType: prepared.subagentTypeName,
            overriddenModelId: prepared.resolvedModelId
          });
          throw configError;
        }
      };
      const runPreparedTaskSubagentLaunchSetup = async (ctx, prepared, taskToolConfig, creationAnalytics) => {
        if (!prepared.isResume) {
          try {
            await executeSubagentStartHook({
              resourceAccessor,
              toolCallId: prepared.toolCallId,
              subagentId: prepared.subagentId,
              subagentType: prepared.subagentTypeName,
              overriddenModelId: prepared.resolvedModelId,
              task: prepared.taskPrompt,
              parentCtx: ctx,
              enableExecuteHookExec: enableTaskToolHooksExec,
              configuredSteps
            });
          } catch (hookError) {
            if (hookError instanceof SubagentBlockedByHookError) {
              throw hookError;
            }
            logger83.error(ctx, "Error executing subagentStart hook", hookError, {
              toolCallId: prepared.toolCallId,
              subagentType: prepared.subagentTypeName
            });
          }
        }
        if (prepared.parentRequestId) {
          taskToolConfig.logSubagentStart?.({
            parentRequestId: prepared.parentRequestId,
            rootParentRequestId: prepared.rootParentRequestId ?? prepared.parentRequestId,
            parentAgentToolCallId: prepared.toolCallId,
            subagentRequestId: prepared.subagentRequestId,
            action: prepared.initialAction,
            conversationState: prepared.conversationState,
            modelId: prepared.resolvedModelId
          });
        }
        if (creationAnalytics) {
          trackPreparedTaskSubagentCreated(ctx, prepared, creationAnalytics);
        }
      };
      const prepareResolvedTaskSubagentForLaunch = async (ctx, rawArgs, meta, resolved, parentState, options3) => {
        const parentCursorCommands = await getLatestParentCursorCommands(ctx, stateHandler);
        const prepared = await prepareTaskSubagent({
          resolved,
          ctx,
          rawArgs,
          meta,
          parentState,
          resourceAccessor,
          parentModelInfo,
          subagentCredentials,
          enableExecuteHookExec: enableTaskToolHooksExec,
          configuredSteps,
          readonlyShellEnabled,
          toolName,
          parentCursorCommands: parentCursorCommands ?? void 0,
          privacyMode: stateHandler.getPrivacyMode(),
          attachedMediaUrlProvider,
          geminiVideoAttachedMediaUrlProvider,
          inlineVideoMaxBytes,
          signedUrlVideoMaxBytes,
          selfForkTurns
        });
        const taskToolConfig = options3?.taskToolConfig ?? (await getTaskToolRuntimeConfig(ctx, {
          toolCallId: prepared.toolCallId,
          subagentTypeName: prepared.subagentTypeName,
          subagentType: prepared.subagentType,
          resolvedModelId: prepared.resolvedModelId
        }, resolved.resolvedModelParameters));
        await runPreparedTaskSubagentLaunchSetup(ctx, prepared, taskToolConfig, options3?.creationAnalytics);
        return {
          prepared,
          taskToolConfig
        };
      };
      const prepareTaskSubagentForLaunch = async (ctx, rawArgs, meta, launchOptions) => {
        const updatedRawArgs = await getUpdatedTaskRawArgs(ctx, rawArgs, meta.toolCallId);
        await stateHandler.ensureSubagentStatesLoaded(ctx);
        const parentState = createParentStateAccessor();
        const resolved = await resolveTaskSubagentConfig({
          ctx,
          rawArgs: updatedRawArgs,
          meta,
          subagentConfigs,
          resumeOnlySubagentConfigs: options2.resumeOnlySubagentConfigs,
          parentState,
          parentModelInfo,
          options: {
            forceModelId,
            subagentModelForcePolicy,
            parentRequestedModelName: options2.parentRequestedModelName,
            parentModelParameters: options2.parentModelParameters,
            parentMaxMode,
            subagentModels,
            isModelBlocked,
            isModelValid,
            requiresMaxMode: requiresMaxMode2,
            compareModelCosts,
            enableExploreParentModelInheritance,
            compactSubagentModelCatalog
          }
        });
        const {
          prepared
        } = await prepareResolvedTaskSubagentForLaunch(ctx, updatedRawArgs, meta, resolved, parentState, launchOptions);
        return prepared;
      };
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_7 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource68(env_7, createSpan(parentCtx.withName("taskExecute")), false);
          const updatedRawArgs = await getUpdatedTaskRawArgs(spanCtxt.ctx, rawArgs, meta.toolCallId);
          assertResumeSelfForkAllowed(updatedRawArgs, allowResumeSelfFork);
          {
            const env_8 = {
              stack: [],
              error: void 0,
              hasError: false
            };
            try {
              const statesSpan = __addDisposableResource68(env_8, createSpan(spanCtxt.ctx.withName("taskExecute.ensureSubagentStatesLoaded")), false);
              await stateHandler.ensureSubagentStatesLoaded(statesSpan.ctx);
            } catch (e_7) {
              env_8.error = e_7;
              env_8.hasError = true;
            } finally {
              __disposeResources68(env_8);
            }
          }
          const parentState = createParentStateAccessor();
          const reattachOnly = isPendingReplay(spanCtxt.ctx, meta) && !updatedRawArgs.resume && findSubagentConfigByName(replayConfigs, updatedRawArgs.subagent_type ?? "") !== void 0;
          const executionCtx = reattachOnly ? spanCtxt.ctx.with(pendingSubagentReplayKey, {
            toolCallId: meta.toolCallId,
            reattachOnly: true
          }) : spanCtxt.ctx;
          const resolved = await resolveTaskSubagentConfig({
            ctx: executionCtx,
            rawArgs: updatedRawArgs,
            meta,
            subagentConfigs,
            resumeOnlySubagentConfigs: options2.resumeOnlySubagentConfigs,
            reattachOnly,
            parentState,
            parentModelInfo,
            options: {
              forceModelId,
              subagentModelForcePolicy,
              parentRequestedModelName: options2.parentRequestedModelName,
              parentModelParameters: options2.parentModelParameters,
              parentMaxMode,
              subagentModels,
              isModelBlocked,
              isModelValid,
              requiresMaxMode: requiresMaxMode2,
              compareModelCosts,
              enableExploreParentModelInheritance,
              compactSubagentModelCatalog
            }
          });
          const {
            subagentConfig,
            effectiveReadonly,
            useAskModeForSubagent,
            typeName,
            analyticsSubagentType,
            resolvedModelId,
            resolvedModelParameters,
            subagentIdToResume,
            subagentId,
            isSelfForkRequested,
            effectiveEnvironment,
            effectiveTargetMachine
          } = resolved;
          const freshClientSubagentPlacement = canUseClientSideSubagent && subagentIdToResume === void 0 ? toClientSubagentPlacement(effectiveTargetMachine) : void 0;
          const args = new TaskArgs({
            description: updatedRawArgs.description,
            prompt: updatedRawArgs.prompt,
            subagentType: subagentConfig.subagent_type,
            model: resolvedModelId,
            resume: updatedRawArgs.resume,
            agentId: subagentId,
            attachments: updatedRawArgs.file_attachments,
            environment: effectiveEnvironment,
            machine: targetMachineToProto(effectiveTargetMachine)
          });
          const baseToolCall = new TaskToolCall({
            args,
            result: void 0
          });
          await interactionHandler.emitPartialToolCall(executionCtx, meta.toolCallId, createTaskToolCall(new TaskToolCall({
            args,
            result: void 0
          })));
          const taskResult = await interactionHandler.executeToolCall(executionCtx, createTaskToolCall(baseToolCall), meta.toolCallId, async ctx => {
            const executionStartTime = Date.now();
            const eventTracker = getAgentEventTracker(ctx);
            if (canUseClientSideSubagent) {
              logger83.info(ctx, "Using client-side subagent execution", {
                toolCallId: meta.toolCallId,
                subagentType: typeName,
                modelId: resolvedModelId
              });
              trackTaskSubagentCreated(ctx, {
                analyticsSubagentType,
                subagentTypeName: typeName,
                resolvedModelId,
                effectiveReadonly,
                isResume: subagentIdToResume !== void 0,
                rawArgs: new TaskToolCallArgsProto({
                  description: updatedRawArgs.description,
                  prompt: updatedRawArgs.prompt,
                  model: updatedRawArgs.model,
                  subagentType: updatedRawArgs.subagent_type,
                  resume: updatedRawArgs.resume,
                  runInBackground: updatedRawArgs.run_in_background,
                  attachments: updatedRawArgs.file_attachments ?? [],
                  environment: effectiveEnvironment,
                  cloudBaseBranch: updatedRawArgs.cloud_base_branch,
                  cloudRequestedEnvironmentBuildId: updatedRawArgs.cloud_requested_environment_build_id,
                  interrupt: updatedRawArgs.interrupt
                }),
                toolCallId: meta.toolCallId,
                plugin: subagentConfig.plugin,
                marketplace: subagentConfig.marketplace,
                pluginId: subagentConfig.pluginId,
                marketplaceId: subagentConfig.marketplaceId,
                subagentSource: subagentConfig.subagentSource,
                parentModelName: parentModelInfo.modelName
              }, {
                isParallel: false,
                parallelBatchSize: void 0
              });
              const persistClientSideSubagentState = ({
                agentId,
                transcriptPath
              }) => {
                if (agentId === void 0 || agentId.length === 0 || reattachOnly && stateHandler.restoreSubagentState(ctx, agentId) !== void 0) {
                  return;
                }
                stateHandler.persistSubagentState(ctx, agentId, subagentConfig.subagent_type, reattachOnly ? new SubagentPersistedState() : effectiveEnvironment === SubagentExecutionEnvironment.CLOUD ? buildCloudSubagentPersistedState({
                  bcId: agentId,
                  modelId: resolvedModelId,
                  transcriptPath,
                  machine: effectiveTargetMachine
                }) : new SubagentPersistedState({
                  modelId: resolvedModelId
                }));
              };
              try {
                const subagentExecutor = resourceAccessor.get(subagentExecutorResource);
                const continuationConfig = buildClientContinuationConfig(subagentConfig);
                const clientReadonly = useAskModeForSubagent;
                const rootParentConversationId = getConversationGroupId(ctx);
                const parentConversationId = getConversationId(ctx);
                const runInBackground2 = updatedRawArgs.run_in_background ?? subagentConfig.isBackground;
                let selectedContext2;
                const privacyMode = stateHandler.getPrivacyMode();
                if (updatedRawArgs.file_attachments && updatedRawArgs.file_attachments.length > 0) {
                  const userAttachedVideoPaths = await getUserAttachedVideoPaths(ctx, stateHandler);
                  selectedContext2 = await buildClientSubagentAttachmentsContext(ctx, updatedRawArgs.file_attachments, resourceAccessor, meta.toolCallId, {
                    resolvedModelId,
                    privacyMode,
                    attachedMediaUrlProvider: isGeminiVideoSubagentType(subagentConfig.subagent_type) ? geminiVideoAttachedMediaUrlProvider ?? attachedMediaUrlProvider : attachedMediaUrlProvider,
                    conversationId: parentConversationId,
                    inlineVideoMaxBytes,
                    signedUrlVideoMaxBytes,
                    userAttachedVideoPaths,
                    trustedVideoAttachmentRoots
                  });
                }
                const steerSignal = meta.contextInjectionSignal;
                let stopSteerHandoff;
                if (steerSignal !== void 0 && runInBackground2 !== true) {
                  const STEER_HANDOFF_RETRY_MS = 500;
                  let stopped = false;
                  let handoffInFlight = false;
                  let handoffAccepted = false;
                  let retryTimer;
                  let unsubscribe;
                  const requestSteerHandoff = () => {
                    if (stopped || handoffInFlight || handoffAccepted) {
                      return;
                    }
                    handoffInFlight = true;
                    void (async () => {
                      try {
                        const forceBackgroundExecutor = resourceAccessor.get(forceBackgroundSubagentExecutorResource);
                        const forceBackgroundResult = await forceBackgroundExecutor.execute(ctx, new ForceBackgroundSubagentArgs({
                          toolCallId: meta.toolCallId
                        }));
                        if (forceBackgroundResult.status === ForceBackgroundSubagentStatus.ACCEPTED) {
                          handoffAccepted = true;
                        }
                      } catch (error3) {
                        logger83.debug(ctx, "Steer-driven subagent background handoff failed", {
                          toolCallId: meta.toolCallId,
                          error: error3
                        });
                      } finally {
                        handoffInFlight = false;
                        if (!stopped && !handoffAccepted && retryTimer === void 0 && steerSignal.hasPendingUserInjections()) {
                          retryTimer = setTimeout(() => {
                            retryTimer = void 0;
                            requestSteerHandoff();
                          }, STEER_HANDOFF_RETRY_MS);
                        }
                      }
                    })();
                  };
                  stopSteerHandoff = () => {
                    stopped = true;
                    if (retryTimer !== void 0) {
                      clearTimeout(retryTimer);
                      retryTimer = void 0;
                    }
                    unsubscribe?.();
                    unsubscribe = void 0;
                  };
                  unsubscribe = steerSignal.onUserInjectionAdmitted(() => {
                    requestSteerHandoff();
                  });
                  if (steerSignal.hasPendingUserInjections()) {
                    requestSteerHandoff();
                  }
                }
                let result;
                try {
                  result = await subagentExecutor.execute(ctx, new SubagentArgs({
                    toolCallId: meta.toolCallId,
                    subagentType: typeName,
                    modelId: resolvedModelId,
                    modelParameters: resolvedModelParameters?.map(parameter => ({
                      id: parameter.id,
                      value: parameter.value
                    })),
                    credentials: subagentCredentials,
                    prompt: updatedRawArgs.prompt,
                    readonly: clientReadonly,
                    resumeAgentId: isSelfForkRequested ? void 0 : subagentIdToResume,
                    forkAgentId: isSelfForkRequested ? parentConversationId : void 0,
                    interrupt: enableSubagentInterrupt && updatedRawArgs.interrupt === true ? true : void 0,
                    runInBackground: runInBackground2,
                    continuationConfig,
                    rootParentConversationId,
                    parentConversationId,
                    selectedContext: selectedContext2,
                    environment: freshClientSubagentPlacement?.environment ?? effectiveEnvironment,
                    cloudBaseBranch: subagentIdToResume === void 0 ? freshClientSubagentPlacement?.cloudBaseBranch : updatedRawArgs.cloud_base_branch
                  }));
                } finally {
                  stopSteerHandoff?.();
                }
                if (result.result.case === "error") {
                  const error3 = result.result.value;
                  const durationMs3 = Date.now() - executionStartTime;
                  const canResumeByAgentId = (subagentConfig.resumeModeOverride ?? SubagentResumeMode.DEFAULT) === SubagentResumeMode.DEFAULT;
                  if (subagentIdToResume === void 0 && canResumeByAgentId) {
                    persistClientSideSubagentState({
                      agentId: error3.agentId
                    });
                  }
                  logger83.warn(ctx, "Client-side subagent failed or was aborted", {
                    toolCallId: meta.toolCallId,
                    subagentType: typeName,
                    agentId: error3.agentId,
                    error: error3.error,
                    durationMs: durationMs3
                  });
                  const message = maybeAppendInterruptRetryHint(error3.error ?? "Unknown subagent error", enableSubagentInterrupt, updatedRawArgs.interrupt === true);
                  throw new Error(canResumeByAgentId && error3.agentId && error3.agentId !== subagentIdToResume ? `${message}

Agent ID: ${error3.agentId} (can be used with the \`resume\` parameter to send a follow-up)` : message);
                }
                if (result.result.case !== "success") {
                  throw new Error("Unknown subagent result");
                }
                const success = result.result.value;
                if (success.backgroundReason === SubagentBackgroundReason.QUEUED_FOLLOW_UP) {
                  return new TaskResult({
                    result: {
                      case: "error",
                      value: new TaskError({
                        error: maybeAppendInterruptRetryHint(RUNNING_SUBAGENT_FOLLOWUP_ERROR, enableSubagentInterrupt, updatedRawArgs.interrupt === true)
                      })
                    }
                  });
                }
                const lastAgentId = effectiveEnvironment === SubagentExecutionEnvironment.CLOUD ? success.agentId : success.agentId ?? subagentId;
                persistClientSideSubagentState({
                  agentId: lastAgentId,
                  transcriptPath: success.transcriptPath
                });
                const isBackground = success.backgroundReason !== SubagentBackgroundReason.UNSPECIFIED;
                const totalLoops = 1;
                const durationMs2 = Date.now() - executionStartTime;
                logger83.info(ctx, "Client-side subagent completed successfully", {
                  toolCallId: meta.toolCallId,
                  subagentType: typeName,
                  agentId: lastAgentId,
                  durationMs: durationMs2,
                  totalLoops
                });
                eventTracker.trackSubagentCompleted(ctx, {
                  subagentType: analyticsSubagentType,
                  subagentModel: resolvedModelId,
                  parentModel: parentModelInfo.modelName,
                  status: "success",
                  durationMs: durationMs2,
                  toolCallCount: success.toolCallCount,
                  messageCount: 0,
                  isReadonly: effectiveReadonly,
                  isParallel: false,
                  toolCallId: meta.toolCallId,
                  plugin: subagentConfig.plugin,
                  marketplace: subagentConfig.marketplace,
                  pluginId: subagentConfig.pluginId,
                  marketplaceId: subagentConfig.marketplaceId
                });
                const conversationSteps = [];
                if (!isBackground && success.finalMessage) {
                  conversationSteps.push(new ConversationStep({
                    message: {
                      case: "assistantMessage",
                      value: new AssistantMessage({
                        text: success.finalMessage
                      })
                    }
                  }));
                }
                return new TaskResult({
                  result: {
                    case: "success",
                    value: new TaskSuccess({
                      conversationSteps,
                      durationMs: BigInt(durationMs2),
                      agentId: lastAgentId,
                      isBackground,
                      backgroundReason: success.backgroundReason,
                      transcriptPath: success.transcriptPath,
                      resultSuffix: appendSystemRemindersToResultSuffix(void 0, resolved.shimNotices)
                    })
                  }
                });
              } catch (error3) {
                if (error3 instanceof DeferredInteractionResponseError) {
                  throw error3;
                }
                const durationMs2 = Date.now() - executionStartTime;
                const isStreamClosed = isWritableIterableClosedError(error3);
                const errorMessage4 = isStreamClosed ? SUBAGENT_STREAM_CLOSED_ERROR : error3 instanceof Error ? error3.message : String(error3);
                if (isStreamClosed) {
                  logger83.info(ctx, "Client-side subagent execution interrupted by stream teardown", {
                    toolCallId: meta.toolCallId,
                    subagentType: typeName,
                    durationMs: durationMs2
                  });
                } else {
                  logger83.error(ctx, "Client-side subagent execution threw error", error3, {
                    toolCallId: meta.toolCallId,
                    subagentType: typeName,
                    durationMs: durationMs2
                  });
                }
                eventTracker.trackSubagentCompleted(ctx, {
                  subagentType: analyticsSubagentType,
                  subagentModel: resolvedModelId,
                  parentModel: parentModelInfo.modelName,
                  status: "error",
                  durationMs: durationMs2,
                  toolCallCount: 0,
                  messageCount: 0,
                  isReadonly: effectiveReadonly,
                  isParallel: false,
                  toolCallId: meta.toolCallId,
                  plugin: subagentConfig.plugin,
                  marketplace: subagentConfig.marketplace,
                  pluginId: subagentConfig.pluginId,
                  marketplaceId: subagentConfig.marketplaceId
                });
                return new TaskResult({
                  result: {
                    case: "error",
                    value: new TaskError({
                      error: errorMessage4
                    })
                  }
                });
              }
            }
            const overriddenModelId = resolvedModelId;
            let state;
            const blobStore = stateHandler.getBlobStore();
            const interactionListener = toRedactedInteractionListener(new StreamingTaskInteractionListener(interactionHandler, meta.toolCallId), stateHandler.getPrivacyMode());
            const conversationActionReceiver = new NoopConversationActionReceiver();
            const {
              prepared,
              taskToolConfig
            } = await prepareResolvedTaskSubagentForLaunch(ctx, updatedRawArgs, meta, resolved, parentState);
            const selectedContext = prepared.selectedContext;
            const action = prepared.initialAction;
            const conversationState = prepared.conversationState;
            const postToolUseHookInput = buildPreparedTaskToolHookInput(prepared);
            const {
              agentConfig: baseAgentConfig,
              promptSession,
              summarizationHandler
            } = taskToolConfig;
            let effectiveResourceAccessor = resourceAccessor;
            if (effectiveReadonly) {
              effectiveResourceAccessor = createReadonlyResourceAccessor(resourceAccessor, !readonlyShellEnabled);
            }
            const subagentRequestId = prepared.subagentRequestId;
            const subagentAgentConfig = createSubagentAgentConfig({
              baseAgentConfig,
              subagentConfig,
              overriddenModelId,
              subagentInstanceId: subagentRequestId,
              subagentId
            });
            const initialTurnsCount = prepared.initialTurnsCount;
            logger83.info(ctx, "Creating subagent and starting execution", {
              toolCallId: meta.toolCallId,
              subagentType: typeName,
              modelId: subagentAgentConfig.modelId,
              initialTurnsCount,
              subagentId
            });
            const subagentDetachedCtx = ctx.withDetached();
            const [subagentCtx, cancelSubagent] = subagentDetachedCtx.withCancel();
            const registry2 = resourceAccessor.get(subagentRegistryResource);
            const parentRequestId = prepared.parentRequestId;
            const rootParentRequestId = prepared.rootParentRequestId;
            const baseSubagentCtx = createSubagentContext(subagentCtx, subagentRequestId, meta.toolCallId);
            const telemetryModelName = subagentConfig.isGithubBugbotSubagent ? "github_bugbot" : overriddenModelId;
            let subagentCtxWithTelemetry = baseSubagentCtx.with(requestModelNameKey, telemetryModelName);
            if (parentRequestId) {
              subagentCtxWithTelemetry = subagentCtxWithTelemetry.with(parentRequestIdKey, parentRequestId);
            }
            registry2.register(subagentId, {
              cancel: cancelSubagent
            }, meta.toolCallId);
            const executionTimeoutMs = subagentConfig.executionTimeoutMs;
            const executionTimeoutId = executionTimeoutMs !== void 0 && Number.isFinite(executionTimeoutMs) && executionTimeoutMs > 0 ? setTimeout(() => {
              registry2.cancel(subagentId, {
                intentional: true,
                reason: `Subagent exceeded execution timeout of ${executionTimeoutMs}ms`
              });
            }, executionTimeoutMs) : void 0;
            const isParallel = registry2.size > 1;
            const parallelBatchSize = isParallel ? registry2.size : void 0;
            trackPreparedTaskSubagentCreated(ctx, prepared, {
              isParallel,
              parallelBatchSize
            });
            const agent = new AnysphereAgent(subagentAgentConfig, promptSession, interactionListener, effectiveResourceAccessor, blobStore, summarizationHandler, conversationActionReceiver);
            const iterState = {
              loopCount: 0,
              runStreamCompleted: false,
              subagentStopCalled: false
            };
            let currentAction = action;
            let currentState = conversationState;
            const completionCtx = {
              subagentId,
              subagentRequestId,
              toolCallId: meta.toolCallId,
              typeName,
              analyticsSubagentType,
              overriddenModelId,
              effectiveReadonly,
              useAskModeForSubagent,
              initialTurnsCount,
              executionStartTime,
              isParallel,
              parentModelName: parentModelInfo.modelName,
              resultSuffix: prepared.resultSuffix,
              selectedContext,
              plugin: subagentConfig.plugin,
              marketplace: subagentConfig.marketplace,
              pluginId: subagentConfig.pluginId,
              marketplaceId: subagentConfig.marketplaceId,
              rawArgsPrompt: updatedRawArgs.prompt,
              rawArgsDescription: updatedRawArgs.description
            };
            const hookContext = {
              resourceAccessor,
              toolCallId: meta.toolCallId,
              subagentId,
              subagentType: typeName,
              overriddenModelId,
              parentCtx: ctx,
              enableExecuteHookExec: enableTaskToolHooksExec,
              configuredSteps
            };
            const completionDeps = {
              ctx,
              blobStore,
              resourceAccessor,
              registry: registry2,
              hookContext,
              enableTaskToolHooksExec,
              configuredSteps,
              toolName,
              postToolUseHookInput
            };
            try {
              while (true) {
                iterState.runStreamCompleted = false;
                iterState.subagentStopCalled = false;
                const turnsAtStartOfIteration = iterState.loopCount === 0 ? initialTurnsCount : currentState.turns.length;
                try {
                  state = await agent.runStream(subagentCtxWithTelemetry, toRedactedConversationStateStructure(currentState, stateHandler.getPrivacyMode()), toRedactedConversationAction(currentAction, stateHandler.getPrivacyMode()), [], async (_ctx, _state) => {});
                  iterState.runStreamCompleted = true;
                  currentState = state;
                } catch (runStreamError) {
                  await handleSubagentRunStreamError(runStreamError, currentState, iterState, completionCtx, completionDeps, subagentCtx.canceled, registry2.lastAbortOptions);
                }
                const iterResult = await processSubagentIterationSuccess(currentState, turnsAtStartOfIteration, iterState, completionCtx, completionDeps, (persistCtx, persistSubagentId, _subagentType, persistedState) => {
                  stateHandler.persistSubagentState(persistCtx, persistSubagentId, subagentConfig.subagent_type, persistedState);
                }, subagentConfig.subagent_type);
                if (iterResult.shouldContinue) {
                  currentAction = iterResult.nextAction;
                } else {
                  return iterResult.finalResult;
                }
              }
            } catch (error3) {
              return await handleSubagentExecutionError(error3, state, iterState, completionCtx, completionDeps, subagentCtx.canceled, registry2.lastAbortOptions);
            } finally {
              if (executionTimeoutId !== void 0) {
                clearTimeout(executionTimeoutId);
              }
            }
          }, r => createTaskToolCall(new TaskToolCall({
            args: baseToolCall.args,
            result: r
          })));
          return taskResult;
        } catch (e_8) {
          env_7.error = e_8;
          env_7.hasError = true;
        } finally {
          __disposeResources68(env_7);
        }
      };
      const render2 = async (_ctx, taskResult, _props) => {
        const fullText = renderTaskResultToString(taskResult, {
          enableJobCompletionNotifications: taskToolNotificationHintsEnabled,
          enableAgentChatLinks,
          cloudCoordinatorTaskVariant
        });
        if (taskResult.result.case === "success" && taskResult.result.value.backgroundReason === SubagentBackgroundReason.UNSPECIFIED) {
          const hydratedResult = tryHydrateReferencedImages(fullText, taskResult.result.value.conversationSteps);
          if (hydratedResult !== void 0) {
            return hydratedResult;
          }
        }
        return createStringResult(fullText, taskResult.result.case === "error");
      };
      return createZodAgentTool("TASK", {
        name: toolName,
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Spawn local and cloud subagents natively."
        },
        descriptionGenerator: buildTaskDescription,
        descriptionTokenPartsGenerator: (props, options3) => {
          const catalogsInUserInfo = areCatalogsInUserInfo(options3);
          const parts = getTaskDescriptionParts(props, catalogsInUserInfo);
          return {
            subagentDescriptionText: catalogsInUserInfo ? void 0 : parts.subagentTypeDescriptionsText,
            availableSubagentModelsDescriptionText: includeModelParameter && catalogsInUserInfo ? parts.modelsDescription : void 0,
            availableSubagentTypesDescriptionText: catalogsInUserInfo ? parts.subagentTypeDescriptionsText : void 0
          };
        },
        parameters: schemaTowardsModel,
        prepareSubagent: async (ctx, rawArgs, meta) => {
          const shims = new ShimCall();
          let parsedArgs;
          try {
            parsedArgs = shims.run(() => parseTaskToolCallArgs(rawArgs));
          } finally {
            shims.flush(ctx);
          }
          return await prepareTaskSubagentForLaunch(ctx, parsedArgs, meta);
        },
        execute: (ctx, handler, argsStream, meta) => withSafeParsedArgs(isPendingReplay(ctx, meta) ? replaySchema : schemaForParsing, execute, createTaskToolCall(new TaskToolCall()))(ctx, handler, argsStream, meta),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createTaskToolCall(new TaskToolCall({
            result: new TaskResult({
              result: {
                case: "error",
                value: new TaskError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };