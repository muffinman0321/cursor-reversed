var init_resume_action_handler = __esm({
  "../agent/dist/actions/user-message-action/resume-action-handler.js"() {
    "use strict";

    init_server();
    init_dist8();
    init_dist();
    init_agent_v1();
    init_dist12();
    init_interaction_handler();
    init_agent_loop_detector();
    init_pending_tool_call_contract();
    init_state();
    init_tool_stream_executor();
    init_file_operation_lock_manager();
    init_core2();
    init_tool_call_id_tagging();
    init_invocation_id();
    init_request_context4();
    init_meta_agent_notes();
    init_abstract_user_message_action_handler();
    init_pending_messages();
    __addDisposableResource67 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources67 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    ResumeActionHandler = class extends AbstractUserMessageActionHandler {
      constructor() {
        super(...arguments);
        this.actionClass = "ResumeActionHandler";
        this.emptyResponseRetryAction = "ok_resume_action";
      }
      async executePendingToolCalls(ctx, rootPromptExecutor, stateHandler, mergedMcpTools, requestContext, invocationId) {
        const pendingMessages = stateHandler.getRawPendingMessages();
        if (pendingMessages.length === 0) {
          return false;
        }
        if (stateHandler.turns.length === 0) {
          return false;
        }
        const lastTurnRef = stateHandler.turns[stateHandler.turns.length - 1];
        const turn = await lastTurnRef.get(ctx);
        if (!(turn instanceof AgentConversationTurnHandle)) {
          throw new Error("Expected last turn to be an agent turn");
        }
        const interactionHandler = new InteractionHandler(toUnredactedInteractionListener(this.interactionListener, stateHandler.getPrivacyMode()), turn, invocationId, void 0, this.config.thinkingStyle, resolveAgentSingleMessageLoopDetection(this.config));
        const mode = (await turn.userMessage.get(ctx)).mode;
        const fileOperationLockManager = new FileOperationLockManager();
        const toolSetHandle = this.config.toolsGenerator({
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          agentSessionId: this.config.agentSessionId,
          mcpTools: mergedMcpTools,
          repositoryInfos: requestContext.repositoryInfo,
          blobStore: stateHandler.getBlobStore(),
          mode,
          loggingContext: ctx,
          requestContext,
          fileOperationLockManager,
          smartModeClassifierMode: this.config.smartModeClassifierMode,
          smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
          autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
        });
        const pending = splitPendingMessages(pendingMessages.map(p2 => JSON.parse(p2.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED))));
        if (pending === void 0) {
          throw new Error("No assistant message to resume from");
        }
        const {
          messages,
          lastMessage,
          completedToolResults
        } = pending;
        const contracts = readPendingToolExecutionContracts(lastMessage);
        const {
          allowedToolNames,
          admittedEffectiveToolNames
        } = collectPendingToolAdmission({
          contracts: contracts.values()
        });
        const modelVisibleTools = toolSetHandle.getStaticTools();
        const scopedModelVisibleTools = allowedToolNames === void 0 ? modelVisibleTools : modelVisibleTools.filter(tool => allowedToolNames.has(tool.name) || admittedEffectiveToolNames.has(tool.name));
        const toolExecutionSet = toolSetHandle.getToolExecutionSet(scopedModelVisibleTools);
        const executableTools = getExecutableTools(toolExecutionSet);
        const directDynamicToolNames = getDirectDynamicToolNames(toolExecutionSet);
        const toolMap = createToolMap(executableTools);
        const renderProps = {
          allTools: extractToolMetadataMap(executableTools),
          blobStore: stateHandler.getBlobStore()
        };
        const executePending = async recordingCtx => {
          const toolPromises = [];
          if (Array.isArray(lastMessage.content)) {
            for (const content of lastMessage.content) {
              if (content.type !== "tool-call") continue;
              const completedResult = completedToolResults.get(content.toolCallId);
              if (completedResult !== void 0) {
                toolPromises.push(Promise.resolve(completedResult));
                continue;
              }
              const contract = contracts.get(content.toolCallId);
              const descriptor = resolveDescriptorForPendingToolCall({
                toolCallId: content.toolCallId,
                toolName: content.toolName,
                args: content.args,
                contract,
                toolExecutionSet
              });
              const effectiveToolName = descriptor.effectiveNativeToolCall?.toolName ?? descriptor.toolName;
              const tool = toolMap[effectiveToolName];
              if (contract !== void 0 && tool !== void 0) {
                const validation = validatePendingToolContractIdentity({
                  contract,
                  tool,
                  descriptor,
                  directDynamicToolNames
                });
                if (!validation.ok) {
                  toolPromises.push(Promise.resolve(createPendingToolContractMismatchResult(descriptor, validation.reason)));
                  continue;
                }
              }
              const conflictNoticesEnabled = this.config.featureFlags?.enableAgentStoreConflictNotices === true;
              toolPromises.push(executeDeferredToolCall(tool?.toolIdentifier === "TASK" ? recordingCtx.with(pendingSubagentReplayKey, {
                toolCallId: content.toolCallId
              }) : recordingCtx, descriptor, toolMap, interactionHandler, {
                repositoryInfos: requestContext.repositoryInfo,
                stateHandler,
                workspacePaths: requestContext.env?.workspacePaths,
                enableHookAdditionalContext: this.config.featureFlags?.enableHookAdditionalContext === true,
                enableAgentStoreConflictNoticeCollector: conflictNoticesEnabled,
                enableAgentStoreConflictNotices: conflictNoticesEnabled,
                writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
              }, async () => {}, renderProps, void 0, void 0, directDynamicToolNames));
            }
          }
          return Promise.all(toolPromises);
        };
        const toolResults = await (rootPromptExecutor.runWithToolCallEventRecorder?.(ctx, executePending) ?? executePending(ctx));
        messages.push(...toolResults);
        if (shouldTagToolCallIdsForCurrentContext(ctx)) {
          appendToolCallIdTagsToToolResults(messages);
        }
        turn.appendPromptMessages(toRedactedCoreMessages(messages, stateHandler.getPrivacyMode()));
        return true;
      }
      async handle(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource67(env_1, createSpan(parentCtx.withName("ResumeActionHandler.handle")), false);
          const ctx = span.ctx;
          const invocationId = getInvocationId(ctx);
          span.span.setAttribute("invocationId", invocationId);
          const requestContext = await getRequestContext(ctx, action.requestContext ? fromRedactedRequestContext(action.requestContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, buildRequestContextOptions(this.config));
          const mergedMcpTools = this.mergeRequestContextTools(mcpTools, requestContext.tools);
          const completedPendingTools = await this.executePendingToolCalls(ctx, rootPromptExecutor, stateHandler, mergedMcpTools, requestContext, invocationId);
          if (completedPendingTools) {
            await onStateUpdate(ctx, await stateHandler.computeNewStructure(ctx));
            ctx.signal.throwIfAborted();
          }
          if (stateHandler.turns.length === 0) {
            return await stateHandler.computeNewStructure(ctx);
          }
          const lastTurnRef = stateHandler.turns[stateHandler.turns.length - 1];
          const maybeTurn = await lastTurnRef.get(ctx);
          if (!(maybeTurn instanceof AgentConversationTurnHandle)) {
            throw new Error("Expected last turn to be an agent turn");
          }
          const turn = maybeTurn;
          await this.runTurnLoop(ctx, rootPromptExecutor, stateHandler, turn, this.config.toolsGenerator, mergedMcpTools, requestContext.repositoryInfo, requestContext, onStateUpdate);
          return await stateHandler.computeNewStructure(ctx);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources67(env_1);
        }
      }
      async setupResumeStep(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const invocationId = getInvocationId(ctx);
        const {
          requestContext,
          provenance: requestContextProvenance
        } = await resolveRequestContext({
          parentCtx: ctx,
          maybeRequestContext: action.requestContext ? fromRedactedRequestContext(action.requestContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0,
          resources: this.resourceAccessor,
          options: buildRequestContextOptions(this.config)
        });
        const mergedMcpTools = this.mergeRequestContextTools(mcpTools, requestContext.tools);
        const completedPendingTools = await this.executePendingToolCalls(ctx, rootPromptExecutor, stateHandler, mergedMcpTools, requestContext, invocationId);
        if (completedPendingTools) {
          await onStateUpdate(ctx, await stateHandler.computeNewStructure(ctx));
          ctx.signal.throwIfAborted();
        }
        if (stateHandler.turns.length === 0) {
          return {
            noTurns: true
          };
        }
        const lastTurnRef = stateHandler.turns[stateHandler.turns.length - 1];
        const maybeTurn = await lastTurnRef.get(ctx);
        if (!(maybeTurn instanceof AgentConversationTurnHandle)) {
          throw new Error("Expected last turn to be an agent turn");
        }
        return {
          turn: maybeTurn,
          mergedMcpTools,
          requestContext,
          requestContextProvenance
        };
      }
      async handleSingleStep(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource67(env_2, createSpan(parentCtx.withName("ResumeActionHandler.handleSingleStep")), false);
          const ctx = span.ctx;
          span.span.setAttribute("invocationId", getInvocationId(ctx));
          const setup = await this.setupResumeStep(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate);
          if ("noTurns" in setup) {
            return {
              state: await stateHandler.computeNewStructure(ctx),
              hasToolCall: false
            };
          }
          const {
            turn,
            mergedMcpTools,
            requestContext
          } = setup;
          const {
            hasToolCall
          } = await this.runSingleStep(ctx, rootPromptExecutor, stateHandler, turn, this.config.toolsGenerator, mergedMcpTools, requestContext.repositoryInfo, requestContext, onStateUpdate);
          return {
            state: await stateHandler.computeNewStructure(ctx),
            hasToolCall
          };
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources67(env_2);
        }
      }
      async handleModelStep(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource67(env_3, createSpan(parentCtx.withName("ResumeActionHandler.handleModelStep")), false);
          const ctx = span.ctx;
          span.span.setAttribute("invocationId", getInvocationId(ctx));
          const setup = await this.setupResumeStep(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate);
          if ("noTurns" in setup) {
            return {
              state: await stateHandler.computeNewStructure(ctx),
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
          }
          const {
            turn,
            mergedMcpTools,
            requestContext,
            requestContextProvenance
          } = setup;
          const {
            toolCallDescriptors,
            splitStepData
          } = await this.runModelStep(ctx, rootPromptExecutor, stateHandler, turn, this.config.toolsGenerator, mergedMcpTools, requestContext.repositoryInfo, requestContext, onStateUpdate);
          return {
            state: await stateHandler.computeNewStructure(ctx),
            toolCallDescriptors,
            splitStepData: {
              ...splitStepData,
              requestContextProvenance
            }
          };
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources67(env_3);
        }
      }
    };
  }
});
function ensureSnapshotCapacity(toolCallId) {
  if (shellOutputSnapshots.has(toolCallId) || shellOutputSnapshots.size < MAX_SHELL_SNAPSHOT_COUNT) {
    return;
  }
  const oldestKey = shellOutputSnapshots.keys().next().value;
  if (oldestKey !== void 0) {
    shellOutputSnapshots.delete(oldestKey);
  }
}
function startInterruptedShellOutputSnapshot(toolCallId) {
  ensureSnapshotCapacity(toolCallId);
  shellOutputSnapshots.set(toolCallId, "");
}
function appendInterruptedShellOutputSnapshot(toolCallId, output) {
  if (output.length === 0) {
    return;
  }
  const existing = shellOutputSnapshots.get(toolCallId);
  if (existing === void 0) {
    ensureSnapshotCapacity(toolCallId);
    shellOutputSnapshots.set(toolCallId, output.slice(-MAX_SHELL_SNAPSHOT_CHARS));
    return;
  }
  shellOutputSnapshots.set(toolCallId, `${existing}${output}`.slice(-MAX_SHELL_SNAPSHOT_CHARS));
}
function getInterruptedShellOutputSnapshot(toolCallId) {
  return shellOutputSnapshots.get(toolCallId);
}
function clearInterruptedShellOutputSnapshot(toolCallId) {
  shellOutputSnapshots.delete(toolCallId);
}
var MAX_SHELL_SNAPSHOT_CHARS, MAX_SHELL_SNAPSHOT_COUNT, shellOutputSnapshots;
var init_interrupted_shell_output = __esm({
  "../agent/dist/tools/core/shell/interrupted-shell-output.js"() {
    "use strict";

    MAX_SHELL_SNAPSHOT_CHARS = 2e4;
    MAX_SHELL_SNAPSHOT_COUNT = 100;
    shellOutputSnapshots = new Map();
  }
});
function isBuiltInComposerSubagentSlug(modelId) {
  return BUILT_IN_COMPOSER_MODEL_ID_PATTERN.test(canonicalSubagentComposerSlug(modelId));
}
function canonicalSubagentComposerSlug(slug) {
  return slug === LEGACY_SUBAGENT_COMPOSER_SLUG ? SubagentComposerModelId.standard : slug;
}
function isComposerSubagentDefaultId(modelId) {
  return BUILT_IN_COMPOSER_MODEL_ID_PATTERN.test(canonicalSubagentComposerSlug(modelId));
}
function orderedExploreSubagentComposerIds(defaultModelIds, parentModelId, compareModelCosts) {
  const [fastModelId, standardModelId, ...restModelIds] = defaultModelIds;
  if (fastModelId !== void 0 && standardModelId !== void 0 && compareModelCosts(fastModelId, parentModelId) > 0) {
    return [standardModelId, fastModelId, ...restModelIds];
  }
  return defaultModelIds;
}
function resolveUnlistedModelArg(normalizedRequestedModel) {
  const t = normalizedRequestedModel.toLowerCase();
  if (t === "default" || t === "auto") {
    return {
      kind: "composer_hint",
      modelId: SubagentComposerModelId.standard
    };
  }
  if (!t.endsWith("-fast")) {
    return {
      kind: "unknown"
    };
  }
  const withoutFastSuffix = normalizedRequestedModel.slice(0, -"-fast".length);
  const namesComposer = t.includes("composer") || ["", "auto", "default"].includes(withoutFastSuffix.toLowerCase());
  return namesComposer ? {
    kind: "composer_hint",
    modelId: SubagentComposerModelId.fast
  } : {
    kind: "composer_hint",
    modelId: SubagentComposerModelId.fast,
    withoutFastSuffix
  };
}
function shouldNormalizeTaskArgModelInput(modelsBySlug) {
  return ![...modelsBySlug.keys()].some(slug => slug !== slug.toLowerCase() || slug.includes("_"));
}
function normalizeTaskArgModelInput(requestedModel, modelsBySlug) {
  const trimmedRequestedModel = requestedModel.trim();
  if (!shouldNormalizeTaskArgModelInput(modelsBySlug)) {
    return trimmedRequestedModel;
  }
  return trimmedRequestedModel.toLowerCase().replaceAll("_", "-");
}
function lookupSlugAlias(normalizedRequestedModel, modelsBySlug, normalizeSlugAlias) {
  if (normalizeSlugAlias === void 0) {
    return void 0;
  }
  const canonicalSlug = normalizeSlugAlias(normalizedRequestedModel);
  if (canonicalSlug === normalizedRequestedModel) {
    return void 0;
  }
  return modelsBySlug.get(canonicalSlug)?.slug;
}
function withoutCursorSlugPrefix(slug, accepts, normalizeSlugAlias) {
  if (!slug.startsWith(CURSOR_SLUG_PREFIX)) {
    return void 0;
  }
  const unprefixed = slug.slice(CURSOR_SLUG_PREFIX.length);
  if (!accepts(unprefixed)) {
    return void 0;
  }
  const canonicalSlug = normalizeSlugAlias?.(unprefixed) ?? unprefixed;
  return canonicalSlug === unprefixed || canonicalSlug === slug ? unprefixed : void 0;
}
function resolveTaskModelArg(requestedModel, {
  modelsBySlug,
  normalizeSlugAlias
}, inheritableParentModelId) {
  const trimmedRequestedModel = requestedModel.trim();
  const normalizedRequestedModel = normalizeTaskArgModelInput(requestedModel, modelsBySlug);
  const aliasNormalizedRequestedModel = normalizeSlugAlias?.(normalizedRequestedModel) ?? normalizedRequestedModel;
  const unprefixedRequestedModel = withoutCursorSlugPrefix(normalizedRequestedModel, unprefixed2 => modelsBySlug.has(unprefixed2) || unprefixed2 === inheritableParentModelId, normalizeSlugAlias);
  const normalizedIsListed = modelsBySlug.has(normalizedRequestedModel);
  const spelledByCatalogAlias = aliasNormalizedRequestedModel !== normalizedRequestedModel && !normalizedIsListed;
  if (inheritableParentModelId !== void 0) {
    const parent = spelling => ({
      kind: "parent",
      modelId: inheritableParentModelId,
      spelling
    });
    if (trimmedRequestedModel === inheritableParentModelId) {
      return parent("exact");
    }
    if (aliasNormalizedRequestedModel === inheritableParentModelId) {
      return parent(spelledByCatalogAlias ? "catalog_alias" : "normalized");
    }
    if (!normalizedIsListed && !modelsBySlug.has(aliasNormalizedRequestedModel) && unprefixedRequestedModel === inheritableParentModelId) {
      return parent("cursor_prefix");
    }
  }
  const listed = (slug, spelling) => ({
    kind: "listed",
    modelId: canonicalSubagentComposerSlug(slug),
    spelling
  });
  const exact = modelsBySlug.get(normalizedRequestedModel)?.slug;
  if (exact !== void 0) {
    const modelId = canonicalSubagentComposerSlug(exact);
    return {
      kind: "listed",
      modelId,
      spelling: modelId === trimmedRequestedModel ? "exact" : "normalized"
    };
  }
  const aliased = lookupSlugAlias(normalizedRequestedModel, modelsBySlug, normalizeSlugAlias);
  if (aliased !== void 0) {
    return listed(aliased, "catalog_alias");
  }
  const unprefixed = unprefixedRequestedModel === void 0 ? void 0 : modelsBySlug.get(unprefixedRequestedModel)?.slug;
  if (unprefixed !== void 0) {
    return listed(unprefixed, "cursor_prefix");
  }
  return resolveUnlistedModelArg(normalizedRequestedModel);
}
var LEGACY_SUBAGENT_COMPOSER_SLUG, BUILT_IN_COMPOSER_MODEL_ID_PATTERN, CURSOR_SLUG_PREFIX;
var init_composer_subagent_resolution = __esm({
  "../agent/dist/tools/composer-subagent-resolution.js"() {
    "use strict";

    init_subagent_composer_model_ids();
    LEGACY_SUBAGENT_COMPOSER_SLUG = "composer-1.5";
    BUILT_IN_COMPOSER_MODEL_ID_PATTERN = /^composer-\d+(?:\.\d+)?(?:-fast)?$/;
    CURSOR_SLUG_PREFIX = "cursor-";
  }
});
var hasImageTags, parseImageTags, buildScreenshotPathLookup, buildInterleavedContent, tryHydrateReferencedImages;
var init_image_processing = __esm({
  "../agent/dist/tools/core/subagent/image-processing.js"() {
    "use strict";

    init_shared();
    hasImageTags = text4 => {
      const imgTagRegex = /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi;
      return imgTagRegex.test(text4);
    };
    parseImageTags = text4 => {
      const imgTagRegex = /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi;
      const results = [];
      let match2 = imgTagRegex.exec(text4);
      while (match2 !== null) {
        const src = match2[1];
        if (src !== void 0) {
          results.push({
            filepath: src,
            startIndex: match2.index,
            endIndex: match2.index + match2[0].length
          });
        }
        match2 = imgTagRegex.exec(text4);
      }
      return results;
    };
    buildScreenshotPathLookup = conversationSteps => {
      const pathMap = new Map();
      for (const step of conversationSteps) {
        if (step.message.case !== "toolCall" || step.message.value.tool.case !== "computerUseToolCall") {
          continue;
        }
        const computerUseResult = step.message.value.tool.value.result;
        if (computerUseResult === void 0) {
          continue;
        }
        const resultValue = computerUseResult.result.value;
        if (resultValue === void 0) {
          continue;
        }
        const {
          screenshotPath,
          screenshot
        } = resultValue;
        if (screenshotPath !== void 0 && screenshotPath !== "" && screenshot !== void 0 && screenshot !== "") {
          pathMap.set(screenshotPath, {
            base64: screenshot,
            mimeType: DEFAULT_SCREENSHOT_MIME_TYPE
          });
        }
      }
      return pathMap;
    };
    buildInterleavedContent = (text4, screenshotMap) => {
      const images = parseImageTags(text4);
      const content = [];
      if (images.length === 0) {
        return [{
          type: "text",
          text: text4
        }];
      }
      let lastIndex = 0;
      for (const img of images) {
        const textWithTag = text4.slice(lastIndex, img.endIndex);
        if (textWithTag !== "") {
          content.push({
            type: "text",
            text: textWithTag
          });
        }
        const imageData = screenshotMap.get(img.filepath);
        if (imageData !== void 0) {
          content.push({
            type: "image",
            data: imageData.base64,
            mimeType: imageData.mimeType
          });
        }
        lastIndex = img.endIndex;
      }
      const remainingText = text4.slice(lastIndex);
      if (remainingText !== "") {
        content.push({
          type: "text",
          text: remainingText
        });
      }
      return content;
    };
    tryHydrateReferencedImages = (text4, conversationSteps) => {
      if (!hasImageTags(text4)) {
        return void 0;
      }
      const screenshotLookup = buildScreenshotPathLookup(conversationSteps);
      if (screenshotLookup.size === 0) {
        return void 0;
      }
      const content = buildInterleavedContent(text4, screenshotLookup);
      return {
        content,
        isError: false
      };
    };
  }
});
function pinSubagentModels(subagentModels, pinnedSlug) {
  return {
    modelsBySlug: new Map([[pinnedSlug, subagentModels.modelsBySlug.get(pinnedSlug) ?? {
      slug: pinnedSlug
    }]]),
    ...(subagentModels.normalizeSlugAlias !== void 0 ? {
      normalizeSlugAlias: subagentModels.normalizeSlugAlias
    } : {})
  };
}
function byEffort(a, b2) {
  return EFFORT_LADDER.indexOf(a) - EFFORT_LADDER.indexOf(b2) || a.localeCompare(b2);
}
function splitLastSegment(slug) {
  const index = slug.lastIndexOf("-");
  return index > 0 && index < slug.length - 1 ? [slug.slice(0, index), slug.slice(index + 1)] : void 0;
}
function compactSubagentModelSlugs(slugs) {
  if (slugs.some(slug => COMPACT_NOTATION_CHARS.test(slug))) {
    return void 0;
  }
  const slugSet = new Set(slugs);
  const twinSuffixesByBase = new Map();
  for (const slug of slugSet) {
    const split = splitLastSegment(slug);
    if (split === void 0 || !slugSet.has(split[0])) {
      continue;
    }
    const suffixes = twinSuffixesByBase.get(split[0]) ?? [];
    suffixes.push(`-${split[1]}`);
    twinSuffixesByBase.set(split[0], suffixes);
  }
  const optionalSuffixByBase = new Map();
  const foldedTwins = new Set();
  for (const [base, suffixes] of twinSuffixesByBase) {
    const [suffix] = suffixes;
    const twin = `${base}${suffix}`;
    if (suffixes.length !== 1 || twinSuffixesByBase.has(twin)) {
      continue;
    }
    optionalSuffixByBase.set(base, suffix);
    foldedTwins.add(twin);
  }
  const groups = new Map();
  for (const slug of slugSet) {
    if (foldedTwins.has(slug)) {
      continue;
    }
    const optionalSuffix = optionalSuffixByBase.get(slug);
    const [prefix, value] = splitLastSegment(slug) ?? [void 0, slug];
    const key = prefix === void 0 ? `\0${slug}` : `${prefix}\0${optionalSuffix ?? ""}`;
    const group = groups.get(key);
    if (group === void 0) {
      groups.set(key, {
        prefix,
        values: [value],
        optionalSuffix
      });
    } else {
      group.values.push(value);
    }
  }
  if (groups.size === slugSet.size) {
    return void 0;
  }
  return [...groups.values()].map(({
    prefix,
    values,
    optionalSuffix
  }) => {
    values.sort(byEffort);
    const packed = prefix === void 0 ? values[0] : values.length === 1 ? `${prefix}-${values[0]}` : `${prefix}-{${values.join(",")}}`;
    return optionalSuffix === void 0 ? packed : `${packed}{,${optionalSuffix}}`;
  }).sort();
}
function renderSlugList(lines2) {
  return lines2.map(line => `- ${line}`).join("\n");
}
function compactCatalogLines(subagentModels) {
  if (subagentModels.description !== void 0) {
    return void 0;
  }
  return compactSubagentModelSlugs([...subagentModels.modelsBySlug.keys()]);
}
function buildAvailableModelsDescription(subagentModels, options2 = {}) {
  if (subagentModels.modelsBySlug.size === 0) {
    return "No alternative models are available. Subagents will inherit the parent model.";
  }
  if (subagentModels.description !== void 0) {
    return subagentModels.description;
  }
  const inheritOption = options2.includeInheritOption === true ? "- inherit (default; required unless the user explicitly requested another model)\n" : "";
  const compactLines = options2.compactSlugList === true ? compactCatalogLines(subagentModels) : void 0;
  const slugList = renderSlugList(compactLines ?? [...subagentModels.modelsBySlug.keys()].sort());
  return `If the user explicitly asks for the model of a subagent/task, you may ONLY use model slugs from this list:
${inheritOption}${slugList}

If the user isn't asking for a specific version, prefer the latest version of the model family. As an example, if the user just says "gpt" or "claude", use the latest available version of GPT or Claude.

IMPORTANT: If the user requests a model that is NOT in the list above, do NOT substitute a different model or guess. Instead, skip launching the subagent with that model and tell the user which model was unavailable and which models are available.

When speaking to the USER about which model you selected for a subagent, do NOT use the kebab-case model names unless the user requested the model using that format. Ue the same naming scheme the user used to discuss the model when they requested it.`;
}
var DEFAULT_SUBAGENT_SLUG, COMPACT_NOTATION_CHARS, EFFORT_LADDER;
var init_models = __esm({
  "../agent/dist/tools/core/subagent/models.js"() {
    "use strict";

    init_subagent_composer_model_ids();
    DEFAULT_SUBAGENT_SLUG = SubagentComposerModelId.standard;
    COMPACT_NOTATION_CHARS = /[{},]/;
    EFFORT_LADDER = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
  }
});
function messageTextParts(message) {
  const content = message.content;
  if (typeof content === "string") return [content];
  if (!Array.isArray(content)) return [];
  const texts = [];
  for (const part of content) {
    if (part.type === "text") texts.push(part.text);
  }
  return texts;
}
function userText2(message) {
  return message.role === "user" ? messageTextParts(message).join("\n") : "";
}
function lastUserQuery(text4) {
  const open8 = text4.lastIndexOf(USER_QUERY_OPEN);
  if (open8 < 0) return void 0;
  const start = open8 + USER_QUERY_OPEN.length;
  const close = text4.indexOf(USER_QUERY_CLOSE, start);
  return text4.slice(start, close < 0 ? void 0 : close);
}
function isCompactionSummary(message) {
  return message.role === "user" && message.providerOptions?.cursor?.isSummary === true;
}
function forkTurnOf(message, index, options2) {
  if (message.role !== "user" || isCompactionSummary(message)) return void 0;
  const text4 = userText2(message);
  const notificationOnly = isNotificationOnlyUserMessage(message);
  if (!text4.includes(USER_QUERY_OPEN) && !notificationOnly) return void 0;
  const request3 = notificationOnly ? requestBearingNotificationText(message) : void 0;
  const query = cleanUserQuery(request3 ?? lastUserQuery(text4) ?? "");
  const synthetic = notificationOnly && request3 === void 0 || isSyntheticUserTurnMessage(message) || query.length === 0 || options2.isSyntheticUserQuery?.(query) === true;
  const relayed = query.length > 0 && (request3 !== void 0 || options2.isRelayedUserQuery?.(query) === true);
  return {
    index,
    query,
    synthetic,
    relayed
  };
}
function classifyForkTurns(messages, options2) {
  return messages.flatMap((message, index) => forkTurnOf(message, index, options2) ?? []);
}
function forkTurnBoundaryIndices(messages, options2 = {}) {
  return classifyForkTurns(messages, options2).map(turn => turn.index);
}
function forkStartIndex(messages, forkTurns, options2 = {}) {
  return startIndexOf(classifyForkTurns(messages, options2), forkTurns, messages.length);
}
function startIndexOf(turns, forkTurns, messageCount) {
  const first = turns[0]?.index ?? messageCount;
  const userTurns = turns.filter(turn => !turn.synthetic);
  if (forkTurns === "all" || userTurns.length <= forkTurns) return first;
  return userTurns[userTurns.length - forkTurns]?.index ?? first;
}
function assertValidForkTurns(forkTurns) {
  if (forkTurns !== "all" && (!Number.isInteger(forkTurns) || forkTurns < 1)) {
    throw new Error(`forkTurns must be "all" or a positive integer, got ${String(forkTurns)}`);
  }
}
function cleanUserQuery(text4) {
  return text4.replace(SYSTEM_REMINDER_PATTERN, "").trim();
}
function truncateForkedConversationState(state, rootPromptMessages, forkTurns) {
  assertValidForkTurns(forkTurns);
  if (rootPromptMessages.length !== state.rootPromptMessagesJson.length) return void 0;
  const boundaries = forkTurnBoundaryIndices(rootPromptMessages);
  const first = boundaries[0];
  const start = forkStartIndex(rootPromptMessages, forkTurns);
  if (first === void 0 || start <= first) return state;
  const keptTurns = boundaries.filter(index => index >= start).length;
  const truncated = state.clone();
  truncated.rootPromptMessagesJson = [...state.rootPromptMessagesJson.slice(0, first), ...state.rootPromptMessagesJson.slice(start)];
  truncated.turns = state.turns.slice(-keptTurns);
  return truncated;
}
var USER_QUERY_OPEN, USER_QUERY_CLOSE, SYSTEM_REMINDER_PATTERN;
var init_subagent_fork = __esm({
  "../agent/dist/tools/core/subagent/subagent-fork.js"() {
    "use strict";

    init_dist19();
    init_synthetic_user_message();
    init_prompt_xml_escape();
    USER_QUERY_OPEN = "<user_query>";
    USER_QUERY_CLOSE = "</user_query>";
    SYSTEM_REMINDER_PATTERN = /<system_reminder>[\s\S]*?<\/system_reminder>/g;
  }
});
function preprocessLenientBoolean(value) {
  if (value === "true" || value === "false") {
    return reportShim(stringifiedBoolean.applied(value === "true")).value;
  }
  return value;
}
function lenientBoolean(schema2) {
  return external_exports.preprocess(preprocessLenientBoolean, schema2 ?? external_exports.boolean());
}
var stringifiedBoolean;
var init_lenient_boolean = __esm({
  "../agent/dist/tools/lenient-boolean.js"() {
    "use strict";

    init_zod();
    init_shim();
    stringifiedBoolean = defineShim({
      name: "stringified_boolean"
    });
  }
});
function isRequestBasedComposerForceUnavailable(policy, forceModelId) {
  return policy === SubagentModelForcePolicy.RequestBasedComposer && forceModelId === void 0;
}
function advertisedSubagentModels(subagentModels, policy, forceModelId) {
  return policy === SubagentModelForcePolicy.ParentPin && forceModelId !== void 0 ? pinSubagentModels(subagentModels, forceModelId) : subagentModels;
}
function isForcedSubagentModelBlocked(policy, forceModelId, isModelBlocked) {
  return policy !== SubagentModelForcePolicy.None && forceModelId !== void 0 && isModelBlocked(forceModelId);
}
var SubagentModelForcePolicy;
var init_subagent_model_force_policy = __esm({
  "../agent/dist/tools/subagent-model-force-policy.js"() {
    "use strict";

    init_models();
    SubagentModelForcePolicy = {
      None: "none",
      ParentPin: "parent_pin",
      RequestBasedComposer: "request_based_composer"
    };
  }
});
async function resolvePinnedForceModelId(args) {
  const {
    forceModelId,
    subagentModelForcePolicy,
    isModelBlocked,
    isMaxModeCompatible,
    logForcedModel
  } = args;
  if (forceModelId !== void 0 && !isModelBlocked(forceModelId) && (await isMaxModeCompatible(forceModelId))) {
    return logForcedModel({
      candidateModelId: forceModelId,
      modelResolutionReason: "force_model",
      reasonDetails: {
        forceModelId,
        subagentModelForcePolicy
      }
    });
  }
  return void 0;
}