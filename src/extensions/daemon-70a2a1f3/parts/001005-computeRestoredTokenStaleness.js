function computeRestoredTokenStaleness(args) {
  const boundary = args.messageCountAtLastCompaction;
  if (boundary === void 0) {
    return false;
  }
  if (args.messages.length < boundary) {
    return false;
  }
  return !args.messages.slice(boundary).some(message => message.role === "assistant");
}
var init_summarization_stale_tokens = __esm({
  "../agent/dist/summarization-stale-tokens.js"() {
    "use strict";
  }
});
function createToolCountingMiddleware(state) {
  return executor => ({
    appendMessages(messages) {
      executor.appendMessages(messages);
      return this;
    },
    getState() {
      return executor.getState();
    },
    getMessages() {
      return executor.getMessages();
    },
    clearMessages() {
      executor.clearMessages();
    },
    executeToolStream(ctx, convState, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook) {
      return executor.executeToolStream(ctx, convState, interactionHandler, tools, extraT, async (ctx2, result, loggedToolName, errorClassification) => {
        await recordToolCallResult(ctx2, result, loggedToolName, errorClassification);
        state.toolCallCount++;
        if (errorClassification !== void 0) {
          const currentCount = state.resultClassificationCounts.get(errorClassification) ?? 0;
          state.resultClassificationCounts.set(errorClassification, currentCount + 1);
        }
      }, descriptionProps, firstToolCallHook);
    },
    executeModelStreamOnly(ctx, convState, interactionHandler, tools, descriptionProps, firstToolCallHook) {
      return executor.executeModelStreamOnly(ctx, convState, interactionHandler, tools, descriptionProps, firstToolCallHook);
    },
    stream(ctx, invocationId, tools, options2) {
      return executor.stream(ctx, invocationId, tools, options2);
    }
  });
}
var ToolCountingStateTracker;
var init_tool_counting_middleware = __esm({
  "../agent/dist/tool-counting-middleware.js"() {
    "use strict";

    init_core2();
    ToolCountingStateTracker = class {
      constructor() {
        this.toolCallCount = 0;
        this.resultClassificationCounts = new Map();
      }
      getFailedToolCallCount() {
        return Array.from(this.resultClassificationCounts.values()).reduce((sum, count2) => sum + count2, 0);
      }
      getUnexpectedToolCallErrorCount() {
        return (this.resultClassificationCounts.get(ToolErrorClassification.TIMEOUT) ?? 0) + (this.resultClassificationCounts.get(ToolErrorClassification.PROVIDER_ERROR) ?? 0) + (this.resultClassificationCounts.get(ToolErrorClassification.BAD_USER_DEVICE_STATE) ?? 0) + (this.resultClassificationCounts.get(ToolErrorClassification.OTHER_ERROR) ?? 0);
      }
      hasFailedToolCalls() {
        return this.getFailedToolCallCount() > 0 ? "true" : "false";
      }
      hasUnexpectedToolCallErrors() {
        return this.getUnexpectedToolCallErrorCount() > 0 ? "true" : "false";
      }
    };
  }
});
function hasTagAtEnd(text4, tag) {
  return text4.trimEnd().endsWith(tag);
}
function appendTag(text4, tag) {
  if (hasTagAtEnd(text4, tag)) {
    return text4;
  }
  return `${text4}
${tag}`;
}
function appendToolCallIdTagsToToolResults(messages) {
  for (const message of messages) {
    if (message.role !== "tool" || !Array.isArray(message.content)) {
      continue;
    }
    for (const part of message.content) {
      if (part.type !== "tool-result") {
        continue;
      }
      const refId = createToolCallReferenceId(part.toolCallId);
      if (!isValidPromptReferenceId(refId)) {
        continue;
      }
      const tag = renderToolCallIdTag(refId);
      if (typeof part.result === "string") {
        part.result = appendTag(part.result, tag);
      } else if (part.result === void 0 || part.result === null) {
        part.result = tag;
      }
      if (!Array.isArray(part.experimental_content)) {
        continue;
      }
      let updatedTextPart = false;
      for (let i = part.experimental_content.length - 1; i >= 0; i--) {
        const contentPart = part.experimental_content[i];
        if (contentPart?.type === "text") {
          contentPart.text = appendTag(contentPart.text, tag);
          updatedTextPart = true;
          break;
        }
      }
      if (!updatedTextPart) {
        part.experimental_content.push({
          type: "text",
          text: tag
        });
      }
    }
  }
}
function shouldTagToolCallIdsForCurrentContext(ctx) {
  return getIsDirectMetaParentChildSubagentFromContext(ctx);
}
var init_tool_call_id_tagging = __esm({
  "../agent/dist/tools/tool-call-id-tagging.js"() {
    "use strict";

    init_request_id();
    init_prompt_reference_contract();
  }
});
function buildPromptTokenBreakdownSnapshot(ctx, params) {
  const sources = collectAllCategorySources(params.messages, params.tools, params.descriptionProps);
  const charCounts = mapCategoryRecord(sources, segments => sumCharacterCount(segments));
  emitCategoryEstimatedTokensMetric(ctx, sources);
  const previousSnapshot = params.previousSnapshot;
  if (previousSnapshot === void 0 || !snapshotHasCharacterCounts(previousSnapshot)) {
    return buildApportionedSnapshot(sources, charCounts, params);
  }
  const previousByCategory = indexCategoriesById(previousSnapshot);
  const avgRatio = computeAvgRatio(previousByCategory);
  const resolved = resolveCacheableCategories(charCounts, previousByCategory, avgRatio);
  const cacheableSum = sumCacheableEstimatedTokens(resolved);
  const total = roundClampNonNegative(params.totalUsedTokens);
  if (cacheableSum > total) {
    return previousSnapshot;
  }
  return buildSnapshotFromResolvedCategories({
    resolved,
    conversationCharCount: charCounts.conversation,
    conversationEstimatedTokens: total - cacheableSum,
    totalUsedTokens: params.totalUsedTokens,
    maxTokens: params.maxTokens
  });
}
function buildSummarizeRefreshSnapshot(params) {
  if (!snapshotHasCharacterCounts(params.previousSnapshot)) {
    return params.previousSnapshot;
  }
  const previousByCategory = indexCategoriesById(params.previousSnapshot);
  const avgRatio = computeAvgRatio(previousByCategory);
  const resolved = resolveSummarizeRefreshCategories(previousByCategory, avgRatio, params.newSummarizedConversationCharCount);
  const cacheableSum = sumCacheableEstimatedTokens(resolved);
  const total = roundClampNonNegative(params.totalUsedTokens);
  if (cacheableSum > total) {
    return params.previousSnapshot;
  }
  return buildSnapshotFromResolvedCategories({
    resolved,
    conversationCharCount: params.newConversationCharCount,
    conversationEstimatedTokens: total - cacheableSum,
    totalUsedTokens: params.totalUsedTokens,
    maxTokens: params.maxTokens
  });
}
function estimatePostSummarizeUsedTokens(params) {
  let estimate = roundClampNonNegative(params.messagesEstimate);
  const previousByCategory = indexCategoriesById(params.previousSnapshot);
  if (snapshotHasCharacterCounts(params.previousSnapshot) && !hasUncalibratedKeptCategories(previousByCategory)) {
    const avgRatio = computeAvgRatio(previousByCategory);
    const resolved = resolveSummarizeRefreshCategories(previousByCategory, avgRatio, params.newSummarizedConversationCharCount);
    const conversation = resolveCachedCategory(params.newConversationCharCount, previousByCategory.get("conversation"), avgRatio);
    estimate = sumCacheableEstimatedTokens(resolved) + conversation.estimatedTokens;
  }
  const previousUsedTokens = roundClampNonNegative(params.previousUsedTokens);
  return previousUsedTokens > 0 ? Math.min(estimate, previousUsedTokens) : estimate;
}
function collectAllCategorySources(messages, tools, descriptionProps) {
  const {
    tools: toolSegments,
    subagents: subagentSegments
  } = collectToolAndSubagentSegments(tools, descriptionProps);
  const messageSegments = collectMessageCategorySegments(messages);
  return {
    ...messageSegments,
    tools: toolSegments,
    subagents: [...subagentSegments, ...messageSegments.subagents]
  };
}
function collectMessageCategorySegments(messages) {
  const segments = Object.fromEntries(PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(category => [category.id, []]));
  visitPromptContextParts(messages, part => {
    segments[part.categoryId].push(promptContextPartText(part));
  });
  return segments;
}
function collectToolAndSubagentSegments(tools, descriptionProps) {
  const descriptionPropsToUse = descriptionProps ?? buildDescriptionGeneratorProps(tools);
  const agentTools = toAgentTools(tools, descriptionPropsToUse);
  const toolSegments = [];
  const subagentSegments = [];
  for (let index = 0; index < tools.length; index++) {
    const tool = tools[index];
    const agentTool = agentTools[index];
    if (tool === void 0 || agentTool === void 0) {
      continue;
    }
    const split = splitSubagentDescriptionFromTool(tool, agentTool.description, descriptionPropsToUse);
    toolSegments.push(serializeProviderFacingToolDefinition({
      ...agentTool,
      description: split.toolDescription
    }));
    if (split.subagentText.length > 0) {
      subagentSegments.push(split.subagentText);
    }
  }
  return {
    tools: toolSegments,
    subagents: subagentSegments
  };
}
function splitSubagentDescriptionFromTool(tool, description3, descriptionProps) {
  if (tool.toolIdentifier !== "TASK" || !("descriptionTokenPartsGenerator" in tool)) {
    return {
      toolDescription: description3,
      subagentText: ""
    };
  }
  const subagentText = tool.descriptionTokenPartsGenerator?.(descriptionProps).subagentDescriptionText ?? "";
  if (subagentText.length === 0) {
    return {
      toolDescription: description3,
      subagentText: ""
    };
  }
  const lastOccurrence = description3.lastIndexOf(subagentText);
  if (lastOccurrence === -1) {
    return {
      toolDescription: description3,
      subagentText: ""
    };
  }
  return {
    toolDescription: description3.slice(0, lastOccurrence) + description3.slice(lastOccurrence + subagentText.length),
    subagentText
  };
}
function serializeProviderFacingToolDefinition(tool) {
  return `${tool.name} ${tool.description} ${JSON.stringify(tool.customToolFormat ?? tool.parameters)}`;
}
function apportionRawWeightsToTotal(rawTokensByCategory, targetTotalTokens) {
  const total = roundClampNonNegative(targetTotalTokens);
  const apportioned = Object.fromEntries(PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(category => [category.id, 0]));
  if (total === 0) {
    return apportioned;
  }
  const weights = PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map((category, index) => ({
    id: category.id,
    originalIndex: index,
    weight: Math.max(0, rawTokensByCategory[category.id] ?? 0)
  }));
  const weightTotal = weights.reduce((sum, w2) => sum + w2.weight, 0);
  if (weightTotal === 0) {
    apportioned.conversation = total;
    return apportioned;
  }
  const scaled = weights.map(({
    id,
    originalIndex,
    weight
  }) => {
    const exact = weight / weightTotal * total;
    const floored = Math.floor(exact);
    return {
      id,
      originalIndex,
      floored,
      remainder: exact - floored
    };
  });
  for (const {
    id,
    floored
  } of scaled) {
    apportioned[id] = floored;
  }
  let remaining = total - scaled.reduce((sum, s3) => sum + s3.floored, 0);
  const byLargestRemainder = [...scaled].sort((left, right) => {
    if (right.remainder !== left.remainder) {
      return right.remainder - left.remainder;
    }
    return left.originalIndex - right.originalIndex;
  });
  for (const {
    id
  } of byLargestRemainder) {
    if (remaining <= 0) {
      break;
    }
    apportioned[id] += 1;
    remaining -= 1;
  }
  return apportioned;
}
function buildApportionedSnapshot(sources, charCounts, params) {
  const rawTokensByCategory = mapCategoryRecord(sources, segments => sumRawTokens(segments));
  const apportioned = apportionRawWeightsToTotal(rawTokensByCategory, params.totalUsedTokens);
  return assemblePromptTokenBreakdownSnapshot({
    estimatedTokensByCategory: apportioned,
    characterCountsByCategory: charCounts,
    totalUsedTokens: params.totalUsedTokens,
    maxTokens: params.maxTokens
  });
}
function resolveCachedCategory(characterCount, cached2, avgRatio) {
  if (characterCount === 0) {
    return {
      characterCount: 0,
      estimatedTokens: 0
    };
  }
  if (cached2?.characterCount !== void 0 && cached2.characterCount > 0) {
    if (cached2.characterCount === characterCount) {
      return {
        characterCount,
        estimatedTokens: cached2.estimatedTokens
      };
    }
    const scaled = Math.round(cached2.estimatedTokens * (characterCount / cached2.characterCount));
    return {
      characterCount,
      estimatedTokens: Math.max(0, scaled)
    };
  }
  if (avgRatio !== void 0) {
    return {
      characterCount,
      estimatedTokens: Math.max(0, Math.round(characterCount * avgRatio))
    };
  }
  return {
    characterCount,
    estimatedTokens: Math.max(0, Math.round(characterCount / 4))
  };
}
function computeAvgRatio(previousByCategory) {
  let totalChars = 0;
  let totalTokens = 0;
  for (const category of previousByCategory.values()) {
    if (category.characterCount === void 0 || category.characterCount <= 0) {
      continue;
    }
    totalChars += category.characterCount;
    totalTokens += category.estimatedTokens;
  }
  if (totalChars === 0) {
    return void 0;
  }
  return totalTokens / totalChars;
}
function resolveCacheableCategories(charCounts, previousByCategory, avgRatio) {
  const resolved = new Map();
  for (const id of CACHEABLE_CATEGORY_IDS) {
    resolved.set(id, resolveCachedCategory(charCounts[id], previousByCategory.get(id), avgRatio));
  }
  return resolved;
}
function resolveSummarizeRefreshCategories(previousByCategory, avgRatio, newSummarizedConversationCharCount) {
  const resolved = new Map();
  for (const id of CACHEABLE_CATEGORY_IDS) {
    if (id === "summarized_conversation") {
      resolved.set(id, resolveCachedCategory(newSummarizedConversationCharCount, previousByCategory.get(id), avgRatio));
      continue;
    }
    const previous = previousByCategory.get(id);
    resolved.set(id, {
      characterCount: previous?.characterCount ?? 0,
      estimatedTokens: previous?.estimatedTokens ?? 0
    });
  }
  return resolved;
}
function hasUncalibratedKeptCategories(previousByCategory) {
  let characterCount = 0;
  let estimatedTokens = 0;
  for (const id of CACHEABLE_CATEGORY_IDS) {
    if (id === "summarized_conversation") {
      continue;
    }
    const previous = previousByCategory.get(id);
    characterCount += previous?.characterCount ?? 0;
    estimatedTokens += previous?.estimatedTokens ?? 0;
  }
  return characterCount > 0 && estimatedTokens === 0;
}
function indexCategoriesById(snapshot) {
  const map4 = new Map();
  if (!snapshot) {
    return map4;
  }
  const knownIds = new Set(PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(c => c.id));
  for (const category of snapshot.categories) {
    if (knownIds.has(category.id)) {
      map4.set(category.id, category);
    }
  }
  return map4;
}
function snapshotHasCharacterCounts(snapshot) {
  if (!snapshot) {
    return false;
  }
  return snapshot.categories.some(c => c.characterCount !== void 0);
}
function sumCacheableEstimatedTokens(resolved) {
  let sum = 0;
  for (const id of CACHEABLE_CATEGORY_IDS) {
    sum += resolved.get(id)?.estimatedTokens ?? 0;
  }
  return sum;
}
function buildSnapshotFromResolvedCategories(args) {
  const resolved = new Map(args.resolved);
  resolved.set("conversation", {
    characterCount: args.conversationCharCount,
    estimatedTokens: args.conversationEstimatedTokens
  });
  return new PromptTokenBreakdownSnapshot({
    totalUsedTokens: roundClampNonNegative(args.totalUsedTokens),
    maxTokens: roundClampNonNegative(args.maxTokens),
    categories: PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(category => {
      const entry = resolved.get(category.id) ?? {
        characterCount: 0,
        estimatedTokens: 0
      };
      return new PromptTokenBreakdownCategory({
        id: category.id,
        label: category.label,
        estimatedTokens: entry.estimatedTokens,
        characterCount: entry.characterCount
      });
    })
  });
}
function assemblePromptTokenBreakdownSnapshot(args) {
  return new PromptTokenBreakdownSnapshot({
    totalUsedTokens: roundClampNonNegative(args.totalUsedTokens),
    maxTokens: roundClampNonNegative(args.maxTokens),
    categories: PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(category => new PromptTokenBreakdownCategory({
      id: category.id,
      label: category.label,
      estimatedTokens: args.estimatedTokensByCategory[category.id],
      characterCount: args.characterCountsByCategory[category.id]
    }))
  });
}
function sumCharacterCount(segments) {
  let total = 0;
  for (const segment of segments) {
    total += segment.length;
  }
  return total;
}
function sumRawTokens(segments) {
  let total = 0;
  for (const segment of segments) {
    total += estimateStringTokenCount(segment);
  }
  return total;
}
function mapCategoryRecord(record3, fn) {
  const out = {};
  for (const category of PROMPT_TOKEN_BREAKDOWN_CATEGORIES) {
    out[category.id] = fn(record3[category.id], category.id);
  }
  return out;
}
function roundClampNonNegative(value) {
  return Math.max(0, Math.round(value));
}
function emitCategoryEstimatedTokensMetric(ctx, sources) {
  for (const category of PROMPT_TOKEN_BREAKDOWN_CATEGORIES) {
    promptTokenBreakdownCategoryEstimatedTokens.histogram(ctx, sumRawTokens(sources[category.id]), {
      category: category.id
    });
  }
}
var CACHEABLE_CATEGORY_IDS, promptTokenBreakdownCategoryEstimatedTokens;
var init_prompt_token_breakdown = __esm({
  "../agent/dist/utils/prompt-token-breakdown.js"() {
    "use strict";

    init_dist7();
    init_dist4();
    init_agent_pb();
    init_core2();
    CACHEABLE_CATEGORY_IDS = PROMPT_TOKEN_BREAKDOWN_CATEGORIES.map(c => c.id).filter(id => id !== "conversation");
    promptTokenBreakdownCategoryEstimatedTokens = createHistogram("agent.prompt_token_breakdown.category_estimated_tokens", {
      description: "Raw (pre-apportionment) estimated tokens per category for the prompt-token breakdown visualizer. Tagged with `category` (system_prompt, tools, rules, skills, mcp, subagents, summarized_conversation, conversation).",
      labelNames: ["category"]
    });
  }
});
function buildPromptContextToolTree(params) {
  const nodes = [];
  const descriptionProps = params.descriptionProps ?? buildDescriptionGeneratorProps(params.tools);
  const agentTools = toAgentTools(params.tools, descriptionProps);
  for (let index = 0; index < params.tools.length; index++) {
    const tool = params.tools[index];
    const agentTool = agentTools[index];
    if (tool === void 0 || agentTool === void 0) {
      continue;
    }
    const split = splitSubagentDescriptionFromTool(tool, agentTool.description, descriptionProps);
    appendOverviewNode(nodes, {
      id: `tool:${index}`,
      parentId: categoryNodeId("tools"),
      kind: "tool_definition",
      label: agentTool.name,
      categoryId: "tools",
      text: serializeProviderFacingToolDefinition({
        ...agentTool,
        description: split.toolDescription
      }),
      carrier: {
        kind: "metadata"
      }
    });
    if (split.subagentText.length > 0) {
      appendSubagentOverviewNodes(nodes, {
        toolIndex: index,
        toolName: agentTool.name,
        text: split.subagentText
      });
    }
  }
  return promptContextUsageTree(nodes);
}
function appendSubagentOverviewNodes(nodes, params) {
  const types3 = subagentTypeLines(params.text);
  const categoryParentId = categoryNodeId("subagents");
  if (types3.length === 0) {
    appendOverviewNode(nodes, {
      id: `tool:${params.toolIndex}:subagents`,
      parentId: categoryParentId,
      kind: "subagent_description",
      label: params.toolName,
      categoryId: "subagents",
      text: params.text,
      carrier: {
        kind: "inline"
      }
    });
    return;
  }
  for (const [index, type2] of types3.entries()) {
    appendOverviewNode(nodes, {
      id: `tool:${params.toolIndex}:subagent:${index}`,
      parentId: categoryParentId,
      kind: "subagent_type",
      label: type2.name,
      categoryId: "subagents",
      text: params.text.slice(type2.start, type2.end),
      carrier: {
        kind: "inline"
      }
    });
  }
}
var init_prompt_context_tool_tree = __esm({
  "../agent/dist/utils/prompt-context-tool-tree.js"() {
    "use strict";

    init_dist7();
    init_core2();
    init_prompt_token_breakdown();
  }
});
function nextRedactedPromptContextDetails(ctx, config2, stateHandler, params) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const spanCtxt = __addDisposableResource60(env_1, createSpan(ctx.withName("nextRedactedPromptContextDetails")), false);
    const tracedCtx = spanCtxt.ctx;
    const previousRedacted = stateHandler.tokenDetails.breakdown;
    const previousSnapshot = previousRedacted ? fromRedactedPromptTokenBreakdownSnapshot(previousRedacted, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0;
    const breakdownSnapshot = buildPromptTokenBreakdownSnapshot(tracedCtx, {
      ...params,
      previousSnapshot
    });
    const privacyMode = stateHandler.getPrivacyMode();
    return {
      breakdown: toRedactedPromptTokenBreakdownSnapshot(breakdownSnapshot, privacyMode),
      promptContextUsageTree: config2.featureFlags?.promptContextUsageTree === true ? toRedactedPromptContextUsageTree(buildPromptContextToolTree({
        tools: params.tools,
        descriptionProps: params.descriptionProps
      }), privacyMode) : void 0
    };
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources60(env_1);
  }
}
var __addDisposableResource60, __disposeResources60;
var init_next_redacted_prompt_context_details = __esm({
  "../agent/dist/utils/next-redacted-prompt-context-details.js"() {
    "use strict";

    init_dist();
    init_agent_v1();
    init_dist12();
    init_prompt_context_tool_tree();
    init_prompt_token_breakdown();
    __addDisposableResource60 = function (env, value, async) {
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
    __disposeResources60 = (function (SuppressedError2) {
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
  }
});
function emitSkillCatalogBudgetMetrics(ctx, input) {
  const tags = {
    strategy: input.strategy,
    path_aliases: input.pathAliases ? "enabled" : "disabled",
    placement: input.placement
  };
  skillCatalogBudgetApplied.increment(ctx, 1, tags);
  skillCatalogBudgetRenderedTokens.histogram(ctx, input.renderedTokens, tags);
  skillCatalogBudgetUncappedTokens.histogram(ctx, input.uncappedTokens, tags);
  skillCatalogBudgetOmittedCount.histogram(ctx, input.omittedCount, tags);
}
var skillCatalogBudgetApplied, skillCatalogBudgetRenderedTokens, skillCatalogBudgetUncappedTokens, skillCatalogBudgetOmittedCount;
var init_skill_catalog_budget_metrics = __esm({
  "../agent/dist/utils/skill-catalog-budget-metrics.js"() {
    "use strict";

    init_dist4();
    skillCatalogBudgetApplied = createCounter("skill_catalog_budget.applied", {
      description: "Model invocations that ran the skill-catalog budget pipeline, tagged by which strategy was selected",
      labelNames: ["strategy", "path_aliases", "placement"]
    });
    skillCatalogBudgetRenderedTokens = createHistogram("skill_catalog_budget.rendered_tokens", {
      description: "Estimated tokens rendered for the skill catalog after budgeting, tagged by strategy",
      labelNames: ["strategy", "path_aliases", "placement"]
    });
    skillCatalogBudgetUncappedTokens = createHistogram("skill_catalog_budget.uncapped_tokens", {
      description: "Estimated tokens the skill catalog would have rendered with no budget applied, tagged by the strategy that ran",
      labelNames: ["strategy", "path_aliases", "placement"]
    });
    skillCatalogBudgetOmittedCount = createHistogram("skill_catalog_budget.omitted_count", {
      description: "Number of skills omitted from the rendered catalog, tagged by strategy",
      labelNames: ["strategy", "path_aliases", "placement"]
    });
  }
});
function trackPromptTokenUsage(params) {
  const {
    ctx,
    mcpTools,
    requestContext,
    messages,
    selectedContext,
    userInfoDisplayOptions,
    readToolName,
    invocationId,
    agentTokenLimit,
    modelInfo,
    featureFlags,
    stateHandler,
    mcpMetaToolServerCount,
    messageTokenEstimates,
    skillCatalogToolBudget
  } = params;
  const {
    mcpToolTokens,
    mcpToolCount
  } = countMcpToolDefinitionTokens(mcpTools);
  const {
    mcpEnabled,
    discoveryMode,
    serverCount
  } = getMcpPromptTrackingContext(requestContext, mcpMetaToolServerCount);
  const {
    ruleTokens,
    ruleCount
  } = countCursorRuleTokens({
    rules: requestContext.rules,
    requestContext,
    userInfoDisplayOptions
  });
  const {
    availableSkillTokens,
    availableSkillCount
  } = countAvailableSkillPromptUsage({
    ctx,
    requestContext,
    userInfoDisplayOptions,
    readToolName,
    agentTokenLimit,
    modelInfo,
    featureFlags,
    stateHandler,
    skillCatalogToolBudget
  });
  const {
    manuallyAttachedSkillTokens,
    manuallyAttachedSkillCount
  } = countManuallyAttachedSkillPromptUsage(selectedContext);
  const {
    conversationHistoryTokens,
    conversationHistoryMessageCount
  } = countConversationHistoryTokens(messages, messageTokenEstimates);
  const {
    fileAttachmentTokens,
    fileAttachmentCount
  } = countFileAttachmentTokens(selectedContext);
  emitMcpEligibleModelInvocation(ctx, {
    discoveryMode,
    serverCount
  });
  emitMcpPromptToolStats(ctx, {
    discoveryMode,
    toolCount: mcpToolCount,
    toolTokens: mcpToolTokens
  });
  const options2 = {
    mcpToolTokens,
    mcpToolCount,
    mcpEnabled,
    mcpDiscoveryMode: discoveryMode,
    mcpServerCount: serverCount,
    ruleTokens,
    ruleCount,
    availableSkillTokens,
    availableSkillCount,
    manuallyAttachedSkillTokens,
    manuallyAttachedSkillCount,
    conversationHistoryTokens,
    conversationHistoryMessageCount,
    fileAttachmentTokens,
    fileAttachmentCount,
    invocationId
  };
  const eventTracker = getAgentEventTracker(ctx);
  eventTracker.trackPromptTokens(ctx, options2);
}
function countMcpToolDefinitionTokens(mcpTools) {
  let mcpToolTokens = 0;
  const mcpToolCount = mcpTools.length;
  for (const tool of mcpTools) {
    const toolStr = JSON.stringify({
      name: tool.name,
      description: tool.description,
      parameters: tool.inputSchema
    });
    mcpToolTokens += estimateStringTokenCount(toolStr);
  }
  return {
    mcpToolTokens,
    mcpToolCount
  };
}
function getMcpPromptTrackingContext(requestContext, mcpMetaToolServerCount) {
  const metaToolOptions = requestContext.mcpMetaToolOptions;
  if (metaToolOptions?.enabled) {
    return {
      mcpEnabled: true,
      discoveryMode: "meta",
      serverCount: metaToolOptions.mcpDescriptors.length
    };
  }
  if (mcpMetaToolServerCount !== void 0 && mcpMetaToolServerCount > 0) {
    return {
      mcpEnabled: true,
      discoveryMode: "meta",
      serverCount: mcpMetaToolServerCount
    };
  }
  const fileSystemOptions = requestContext.mcpFileSystemOptions;
  if (fileSystemOptions?.enabled) {
    return {
      mcpEnabled: true,
      discoveryMode: "filesystem",
      serverCount: fileSystemOptions.mcpDescriptors.length
    };
  }
  return {
    mcpEnabled: false,
    discoveryMode: "disabled",
    serverCount: 0
  };
}
function countCursorRuleTokens(params) {
  let ruleTokens = 0;
  const workspacePaths = params.requestContext.env?.workspacePaths ?? [];
  const {
    globalRules,
    agentRequestableRules,
    userRules
  } = categorizeCursorRules(params.rules, workspacePaths, params.userInfoDisplayOptions?.agentType, params.userInfoDisplayOptions?.cacheDisableModelInvocation === true ? {
    cacheDisableModelInvocation: true
  } : void 0);
  const promptRules = [...globalRules, ...agentRequestableRules, ...userRules];
  const ruleCount = promptRules.length;
  for (const rule of promptRules) {
    ruleTokens += estimateStringTokenCount(rule.fullPath ?? "");
    ruleTokens += estimateStringTokenCount(rule.content ?? "");
  }
  return {
    ruleTokens,
    ruleCount
  };
}
function getSkillCatalogToolBudget(toolSetHandle, displayOptions) {
  const toolName = displayOptions?.skillCatalogToolName;
  if (toolName === void 0) {
    return void 0;
  }
  const tool = toolSetHandle.getStaticTools().find(candidate => candidate.name === toolName);
  return tool !== void 0 && "skillCatalogBudget" in tool ? tool.skillCatalogBudget?.() : void 0;
}
function countAvailableSkillPromptUsage(params) {
  const placement = params.userInfoDisplayOptions?.skillCatalogToolName === void 0 ? "user_info" : "tool_description";
  const catalog = placement === "user_info" ? budgetUserInfoSkillCatalog(params) : params.skillCatalogToolBudget;
  if (params.stateHandler !== void 0) {
    params.stateHandler.lastSkillCatalogBudgetStrategy = catalog?.strategy;
  }
  if (catalog === void 0) {
    return {
      availableSkillTokens: 0,
      availableSkillCount: 0
    };
  }
  emitSkillCatalogBudgetMetrics(params.ctx, {
    strategy: catalog.strategy,
    renderedTokens: catalog.renderedEstimatedTokens,
    uncappedTokens: catalog.uncappedEstimatedTokens,
    omittedCount: catalog.omittedCount,
    pathAliases: placement === "user_info" && params.featureFlags?.aliasSkillCatalogPathPrefixes === true,
    placement
  });
  return {
    availableSkillTokens: catalog.renderedEstimatedTokens,
    availableSkillCount: catalog.retainedCount
  };
}
function budgetUserInfoSkillCatalog(params) {
  const {
    section,
    skillCount,
    renderedEstimatedTokens,
    uncappedEstimatedTokens,
    omittedSkillCount,
    strategy
  } = buildAvailableSkillsPromptSection({
    cursorRules: params.requestContext.rules,
    agentSkills: params.requestContext.agentSkills,
    displayOptions: params.userInfoDisplayOptions,
    env: params.requestContext.env,
    agentTokenLimit: params.agentTokenLimit,
    featureFlags: params.featureFlags,
    modelInfo: params.modelInfo
  }, {
    readToolName: params.readToolName
  });
  if (section === void 0 || strategy === void 0 || renderedEstimatedTokens === void 0 || uncappedEstimatedTokens === void 0) {
    return void 0;
  }
  return {
    retainedCount: skillCount,
    omittedCount: omittedSkillCount ?? 0,
    renderedEstimatedTokens,
    uncappedEstimatedTokens,
    strategy
  };
}
function countManuallyAttachedSkillPromptUsage(selectedContext) {
  if (!selectedContext) {
    return {
      manuallyAttachedSkillTokens: 0,
      manuallyAttachedSkillCount: 0
    };
  }
  const normalizedSelectedContext = normalizeSelectedContextSkillInput(selectedContext);
  const {
    selectedSkills
  } = resolveSelectedContextSkillSections(normalizedSelectedContext);
  const manuallyAttachedSkillsText = renderManuallyAttachedSkillsSection(selectedSkills);
  return {
    manuallyAttachedSkillTokens: manuallyAttachedSkillsText ? estimateStringTokenCount(manuallyAttachedSkillsText) : 0,
    manuallyAttachedSkillCount: selectedSkills.length
  };
}
function normalizeSelectedContextSkillInput(selectedContext) {
  const selectedContextWithSkills = selectedContext;
  return {
    selectedSkills: (selectedContextWithSkills.selectedSkills ?? []).map(skill => ({
      fullPath: unwrapMaybeRedactedString(skill.fullPath) ?? "",
      content: unwrapMaybeRedactedString(skill.content) ?? "",
      plugin: unwrapMaybeRedactedString(skill.plugin),
      marketplace: unwrapMaybeRedactedString(skill.marketplace)
    })),
    cursorRules: (selectedContextWithSkills.cursorRules ?? []).map(cursorRule => ({
      rule: cursorRule.rule === void 0 ? void 0 : {
        fullPath: unwrapMaybeRedactedString(cursorRule.rule.fullPath),
        content: unwrapMaybeRedactedString(cursorRule.rule.content)
      }
    }))
  };
}
function unwrapMaybeRedactedString(value) {
  if (typeof value === "string") {
    return value;
  }
  if (typeof value === "object" && value !== null && "unwrap" in value && typeof value.unwrap === "function") {
    return value.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  }
  return void 0;
}
function countConversationHistoryTokens(messages, messageTokenEstimates) {
  let conversationHistoryTokens = 0;
  let conversationHistoryMessageCount = 0;
  for (const message of messages) {
    if (message.role === "system") {
      continue;
    }
    conversationHistoryMessageCount += 1;
    let messageTokens = messageTokenEstimates?.get(message);
    if (messageTokens === void 0) {
      messageTokens = estimateMessageTokens(message);
      messageTokenEstimates?.set(message, messageTokens);
    }
    conversationHistoryTokens += messageTokens;
  }
  return {
    conversationHistoryTokens,
    conversationHistoryMessageCount
  };
}
function estimateMessageTokens(message) {
  if (typeof message.content === "string") {
    return estimateStringTokenCount(message.content);
  }
  if (!Array.isArray(message.content)) {
    return 0;
  }
  let tokens = 0;
  for (const part of message.content) {
    if (typeof part === "string") {
      tokens += estimateStringTokenCount(part);
    } else if (typeof part === "object" && part !== null) {
      if ("text" in part && typeof part.text === "string") {
        tokens += estimateStringTokenCount(part.text);
      }
      if ("toolName" in part && typeof part.toolName === "string") {
        tokens += estimateStringTokenCount(part.toolName);
      }
      if ("args" in part && part.args !== void 0) {
        tokens += estimateStringTokenCount(JSON.stringify(part.args));
      }
      if ("result" in part && part.result !== void 0) {
        tokens += estimateStringTokenCount(JSON.stringify(part.result));
      }
    }
  }
  return tokens;
}