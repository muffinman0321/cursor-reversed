function resolveImageMimeType(mimeType) {
  const trimmed = mimeType?.trim();
  return trimmed !== void 0 && trimmed !== "" ? trimmed : DEFAULT_IMAGE_MIME_TYPE;
}
function toUserMessageImagePart(part) {
  if (typeof part.image !== "string") {
    return {
      type: "image",
      image: part.image,
      ...(part.mimeType !== void 0 ? {
        mimeType: part.mimeType
      } : {})
    };
  }
  const image2 = DATA_OR_REMOTE_URL_PREFIX.test(part.image) ? part.image : `data:${resolveImageMimeType(part.mimeType)};base64,${part.image}`;
  return {
    type: "image",
    image: image2,
    ...(part.mimeType !== void 0 ? {
      mimeType: part.mimeType
    } : {})
  };
}
function findLatestImagePart(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    if (message.role === "tool") {
      for (let j2 = message.content.length - 1; j2 >= 0; j2--) {
        const expContent = message.content[j2].experimental_content;
        if (expContent === void 0) {
          continue;
        }
        for (let k2 = expContent.length - 1; k2 >= 0; k2--) {
          const item = expContent[k2];
          if (item.type === "image" && typeof item.data === "string") {
            return {
              image: item.data,
              ...(typeof item.mimeType === "string" ? {
                mimeType: item.mimeType
              } : {})
            };
          }
        }
      }
      continue;
    }
    if (message.role === "user" && Array.isArray(message.content)) {
      for (let j2 = message.content.length - 1; j2 >= 0; j2--) {
        const part = message.content[j2];
        if (part.type === "image") {
          return {
            image: part.image,
            ...(part.mimeType !== void 0 ? {
              mimeType: part.mimeType
            } : {})
          };
        }
      }
    }
  }
  return null;
}
var DEFAULT_IMAGE_MIME_TYPE, DATA_OR_REMOTE_URL_PREFIX;
var init_latest_image = __esm({
  "../agent-summarization/dist/latest-image.js"() {
    "use strict";

    DEFAULT_IMAGE_MIME_TYPE = "image/png";
    DATA_OR_REMOTE_URL_PREFIX = /^(data:|https?:|blob:)/i;
  }
});
function warnIfPreservedTailShapeInvalid(ctx, partitioned, options2) {
  const tail = partitioned.preservedTailMessages;
  if (tail.length === 0) {
    return;
  }
  const headIsUser = tail[0].role === "user";
  const laterUserIndex = tail.findIndex((message, index) => index > 0 && message.role === "user");
  if (headIsUser && laterUserIndex === -1) {
    return;
  }
  logger20.warn(ctx, "[summarization-pipeline] preservedTailMessages shape invariant violated", {
    summarization: {
      preservedTailLength: tail.length,
      preservedTailRoles: tail.map(message => message.role),
      headRole: tail[0].role,
      headIsUser,
      laterUserIndex,
      messagesToSummarizeLength: partitioned.messagesToSummarize.length,
      fullSummarization: options2.fullSummarization === true,
      backgroundSummarizationMode: options2.backgroundSummarizationMode,
      triggerReason: options2.triggerReason
    }
  });
}
async function runSummarizationPipeline(summarizer, ctx, messages, options2) {
  const partitioned = summarizer.partitionMessages(messages, options2);
  warnIfPreservedTailShapeInvalid(ctx, partitioned, options2);
  const enrichments = {
    skillBlocks: partitioned.skillBlocks,
    todoContent: options2.todoContent,
    currentPlan: options2.currentPlan,
    modePrompt: options2.modePrompt,
    customModeSkillBlock: options2.customModeSkillBlock,
    projectRootPrompt: options2.projectRootPrompt,
    automationTriggerContext: options2.automationTriggerContext,
    activeSubscriptionsContext: options2.activeSubscriptionsContext,
    agentTranscriptsFolder: options2.agentTranscriptsFolder,
    conversationId: options2.conversationId,
    subagentId: options2.subagentId
  };
  const rawSummary = await summarizer.generateSummary(ctx, partitioned, options2);
  const builtSummary = summarizer.buildSummaryMessage(rawSummary, partitioned, enrichments, options2);
  const trailingMessages = partitioned.trailingMessages ?? [];
  const finalMessages = [...summarizer.assembleFinalMessages(partitioned, builtSummary.message), ...trailingMessages];
  return {
    messagesActuallySummarized: partitioned.messagesToSummarize,
    newSummaryMessage: builtSummary.message,
    preservedOriginalTailMessages: [...partitioned.preservedTailMessages, ...trailingMessages],
    fullReplacementMessages: finalMessages,
    rawSummary,
    summaryTextLength: builtSummary.summaryTextLength
  };
}
var logger20;
var init_pipeline2 = __esm({
  "../agent-summarization/dist/pipeline.js"() {
    "use strict";

    init_dist();
    logger20 = createLogger("summarization-pipeline");
  }
});
function hasUserInfoTag(message) {
  const unredactedMessage = fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  const content = unredactedMessage.content;
  const textContent = Array.isArray(content) ? content.filter(part => part.type === "text").map(part => part.text).join("\n") : content;
  return USER_INFO_TAG_REGEX.test(textContent);
}
function isEmptyAssistantMessage3(message) {
  if (message.role !== "assistant") {
    return false;
  }
  const unredacted = fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  const content = unredacted.content;
  if (typeof content === "string") {
    return content.length === 0;
  }
  if (Array.isArray(content)) {
    return content.length === 0;
  }
  return false;
}
function plainTextOf(value) {
  if (typeof value === "string") return value;
  if (isRedactedString(value)) return value.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  return void 0;
}
function textOnlyContentOf(content) {
  const whole = plainTextOf(content);
  if (whole !== void 0 || !Array.isArray(content)) return whole;
  let text4 = "";
  for (const part of content) {
    if (part.type !== "text") return void 0;
    const partText = plainTextOf(part.text);
    if (partText === void 0) return void 0;
    text4 += partText;
  }
  return text4;
}
function isInjectedReminderMessage(message) {
  if (message.role !== "user") {
    return false;
  }
  const text4 = textOnlyContentOf(message.content);
  return text4 !== void 0 && text4.trimStart().startsWith(SYSTEM_REMINDER_OPEN) && SYSTEM_REMINDER_ONLY_RE.test(text4);
}
function isSyntheticUserTurnMessage(message) {
  return message.role === "user" && (message.providerOptions?.cursor?.[SYNTHETIC_USER_TURN_PROVIDER_KEY] === true || isInjectedReminderMessage(message));
}
function isAgentMessageTurnMessage(message) {
  return message.role === "user" && message.providerOptions?.cursor?.[AGENT_MESSAGE_TURN_PROVIDER_KEY] === true;
}
function prepareMessagesForCompaction(messages) {
  const systemMessage = messages.find(message => message.role === "system");
  let messagesForSummarization = messages.filter(message => message.role !== "system" && !isEmptyAssistantMessage3(message));
  let userInfoMessage;
  if (messagesForSummarization.length >= 2 && messagesForSummarization[0].role === "user" && messagesForSummarization[1].role === "user" && hasUserInfoTag(messagesForSummarization[0])) {
    userInfoMessage = messagesForSummarization[0];
    messagesForSummarization = messagesForSummarization.slice(1);
  }
  return {
    systemMessage,
    userInfoMessage,
    messagesForSummarization
  };
}
var USER_INFO_TAG_REGEX, SYSTEM_REMINDER_OPEN, SYSTEM_REMINDER_ONLY_RE, SYNTHETIC_USER_TURN_PROVIDER_KEY, AGENT_MESSAGE_TURN_PROVIDER_KEY;
var init_prepare_messages = __esm({
  "../agent-summarization/dist/prepare-messages.js"() {
    "use strict";

    init_dist12();
    USER_INFO_TAG_REGEX = /<user_info>[\s\S]*<\/user_info>/;
    SYSTEM_REMINDER_OPEN = "<system_reminder>";
    SYSTEM_REMINDER_ONLY_RE = /^\s*(?:<system_reminder>(?:(?!<\/system_reminder>)[\s\S])*<\/system_reminder>\s*)+$/;
    SYNTHETIC_USER_TURN_PROVIDER_KEY = "syntheticUserTurn";
    AGENT_MESSAGE_TURN_PROVIDER_KEY = "agentMessageTurn";
  }
});
function extractManuallyAttachedSkillBlocks(redactedMessage) {
  const message = fromRedactedCoreMessage(redactedMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  if (message.role !== "user") {
    return [];
  }
  const content = message.content;
  const textSegments = typeof content === "string" ? [content] : content.filter(part => part.type === "text").map(part => part.text);
  const skillBlocks = [];
  for (const segment of textSegments) {
    const matches = segment.match(MANUALLY_ATTACHED_SKILLS_REGEX) ?? [];
    for (const match2 of matches) {
      const normalized = match2.trim();
      if (normalized.length > 0) {
        skillBlocks.push(normalized);
      }
    }
  }
  return skillBlocks;
}
function collectAllSkillBlocks(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user" && messages[i].providerOptions?.cursor?.isSummary !== true) {
      return extractManuallyAttachedSkillBlocks(messages[i]);
    }
  }
  return [];
}
var MANUALLY_ATTACHED_SKILLS_REGEX;
var init_skill_persistence = __esm({
  "../agent-summarization/dist/skill-persistence.js"() {
    "use strict";

    init_dist12();
    MANUALLY_ATTACHED_SKILLS_REGEX = /<manually_attached_skills>[\s\S]*?<\/manually_attached_skills>/g;
  }
});
function safeLength(value) {
  if (typeof value === "string") {
    return value.length;
  }
  if (typeof value === "object" && value !== null && "length" in value) {
    try {
      const length = value.length;
      return typeof length === "number" ? length : 0;
    } catch {
      return 0;
    }
  }
  return 0;
}
function estimatePartChars(part) {
  switch (part.type) {
    case "text":
      {
        return safeLength(part.text);
      }
    case "tool-call":
      {
        const argsLen = safeLength(part.args);
        return argsLen + TOOL_CALL_OVERHEAD_CHARS;
      }
    case "tool-result":
      {
        const resultLen = safeLength(part.result);
        return resultLen + TOOL_CALL_OVERHEAD_CHARS;
      }
    case "unknown":
      {
        return safeLength(part.data);
      }
    default:
      return 0;
  }
}
function defaultTextContentLength(message) {
  const content = message.content;
  if (isRedactedString(content) || typeof content === "string") {
    return safeLength(content);
  }
  if (Array.isArray(content)) {
    let len = 0;
    for (const part of content) {
      if (part.type === "text") {
        len += safeLength(part.text);
      }
    }
    return len;
  }
  return 0;
}
function estimateTokenCount(messages, options2) {
  const includeNonText = options2?.includeNonTextContent ?? false;
  const getTextLen = options2?.textContentLengthFn ?? defaultTextContentLength;
  let totalChars = 0;
  for (const message of messages) {
    const content = message.content;
    if (isRedactedString(content) || typeof content === "string") {
      totalChars += getTextLen(message);
    } else if (Array.isArray(content)) {
      if (includeNonText) {
        for (const part of content) {
          totalChars += estimatePartChars(part);
        }
      } else {
        totalChars += getTextLen(message);
      }
    }
    totalChars += MESSAGE_OVERHEAD_CHARS;
  }
  return Math.ceil(totalChars / CHARS_PER_TOKEN2);
}
var CHARS_PER_TOKEN2, MESSAGE_OVERHEAD_CHARS, TOOL_CALL_OVERHEAD_CHARS;
var init_token_estimate2 = __esm({
  "../agent-summarization/dist/token-estimate.js"() {
    "use strict";

    init_dist12();
    CHARS_PER_TOKEN2 = 2.5;
    MESSAGE_OVERHEAD_CHARS = 25;
    TOOL_CALL_OVERHEAD_CHARS = 50;
  }
});
async function executeSummarizationStream(ctx, promptSession, summaryPrompt, maxOutputTokens) {
  const executor = promptSession.getExecutor([{
    role: "system",
    content: SUMMARIZATION_SYSTEM_PROMPT
  }, {
    role: "user",
    content: summaryPrompt,
    providerOptions: SUMMARIZATION_CURSOR_PROVIDER_OPTIONS
  }]);
  const streamOptions = maxOutputTokens !== void 0 ? {
    maxTokens: maxOutputTokens
  } : {};
  const result = executor.stream(ctx, void 0, void 0, streamOptions);
  const streamLogFields = {
    promptLength: summaryPrompt.length,
    maxOutputTokens
  };
  result.extendedUsage.catch(e => {
    logger21.error(ctx, "[summarization-handler] Error getting extended usage", e, {
      summarization: streamLogFields
    });
  });
  result.usage.catch(e => {
    logger21.error(ctx, "[summarization-handler] Error getting usage", e, {
      summarization: streamLogFields
    });
  });
  result.providerMetadata.catch(e => {
    logger21.error(ctx, "[summarization-handler] Error getting provider metadata", e, {
      summarization: streamLogFields
    });
  });
  result.invocationId.catch(e => {
    logger21.error(ctx, "[summarization-handler] Error getting invocation id", e, {
      summarization: streamLogFields
    });
  });
  result.response.catch(e => {
    logger21.error(ctx, "[summarization-handler] Error getting response", e, {
      summarization: streamLogFields
    });
  });
  for await (const _chunk of result.fullStream) {}
  const response = await result.response;
  const assistantMessages = response.messages.filter(m2 => m2.role === "assistant");
  if (assistantMessages.length > 1) {
    logger21.warn(ctx, "[summarization-handler] Summarization response contained more than one assistant message; using only the last to avoid duplicated summaries", {
      summarization: {
        ...streamLogFields,
        assistantMessageCount: assistantMessages.length
      }
    });
  }
  const lastAssistantMessage = assistantMessages.at(-1);
  const text4 = lastAssistantMessage === void 0 ? "" : Array.isArray(lastAssistantMessage.content) ? lastAssistantMessage.content.map(c => c.type === "text" ? c.text : "").join("") : lastAssistantMessage.content;
  let inputTokens;
  let outputTokens;
  try {
    const extendedUsage = await result.extendedUsage;
    inputTokens = extendedUsage.inputTokens;
    outputTokens = extendedUsage.outputTokens;
  } catch {}
  if (text4.trim().length === 0) {
    throw new Error("Summarization returned empty text");
  }
  return {
    text: text4,
    inputTokens,
    outputTokens
  };
}
function formatGuardedToolPart(prefix, serializedValue) {
  if (serializedValue.length > MAX_TOOL_CONTENT_PART_CHARS) {
    const truncated = serializedValue.slice(0, MAX_TOOL_CONTENT_PART_CHARS);
    return `${prefix} ${truncated}
[... truncated, ${serializedValue.length} total chars]`;
  }
  return `${prefix} ${serializedValue}`;
}
function turnMessageToString(redactedMessage, enablePromptSizeGuards) {
  const message = fromRedactedCoreMessage(redactedMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  const content = message.content;
  if (!Array.isArray(content)) {
    return content;
  }
  return content.map(c => {
    if (c.type === "text") {
      return c.text;
    } else if (c.type === "image") {
      return `[Image]`;
    } else if (c.type === "file") {
      return `[File]`;
    } else if (c.type === "reasoning") {
      return `[Thinking] ${c.text}`;
    } else if (c.type === "redacted-reasoning") {
      return `[Thinking]`;
    } else if (c.type === "tool-call") {
      const argsStr = JSON.stringify(c.args) ?? "null";
      if (enablePromptSizeGuards) {
        return formatGuardedToolPart(`[Tool call] ${c.toolName}`, argsStr);
      }
      return `[Tool call] ${c.toolName} ${argsStr}`;
    } else if (c.type === "tool-result") {
      const resultStr = JSON.stringify(c.result) ?? "null";
      if (enablePromptSizeGuards) {
        return formatGuardedToolPart(`[Tool result] ${c.toolName}`, resultStr);
      }
      return `[Tool result] ${c.toolName} ${resultStr}`;
    } else {
      return "";
    }
  }).join("\n\n");
}
function buildSummarizationPrompt(ctx, messages, options2) {
  const suffix = `
<summarization_request>${MORE_PROMPT}${options2?.requestShorterOutput ? SHORTER_OUTPUT_RETRY_PROMPT : ""}</summarization_request>`;
  const serialized = messages.map(m2 => `${m2.role}: ${turnMessageToString(m2, true)}`);
  const fullPrompt = serialized.join("\n\n") + suffix;
  let promptBudget = options2?.maxPromptChars ?? MAX_SUMMARIZATION_PROMPT_CHARS;
  const fullPromptBytes = Buffer.byteLength(fullPrompt, "utf-8");
  let didByteAdjust = false;
  let oldPromptBudget = -1;
  if (fullPromptBytes > MAX_PROMPT_BYTES) {
    const anticipatedBytesPerChar = fullPromptBytes / fullPrompt.length;
    const currentBytesPerChar = MAX_PROMPT_BYTES / promptBudget;
    if (anticipatedBytesPerChar > currentBytesPerChar * .95) {
      const newPromptBudget = Math.floor(MAX_PROMPT_BYTES / anticipatedBytesPerChar * .8);
      logger21.info(ctx, "[summarization-handler] Reducing prompt budget due to byte limit", {
        summarization: {
          byteAdjustment: {
            anticipatedBytesPerChar,
            currentBytesPerChar,
            oldPromptBudget: promptBudget,
            newPromptBudget
          }
        }
      });
      oldPromptBudget = promptBudget;
      promptBudget = newPromptBudget;
      didByteAdjust = true;
    }
  }
  if (fullPrompt.length > promptBudget) {
    logger21.info(ctx, "[summarization-handler] Would truncate summarization prompt", {
      summarization: {
        promptTruncation: {
          totalMessages: messages.length,
          fullPromptLength: fullPrompt.length,
          lastSerializedMessageLength: serialized.at(-1)?.length ?? 0,
          didByteAdjust,
          promptBudget
        }
      }
    });
  }
  const shouldTruncatePrompt = options2?.maxPromptChars !== void 0;
  if (!shouldTruncatePrompt || fullPrompt.length <= promptBudget) {
    return {
      prompt: fullPrompt,
      didTruncate: false
    };
  }
  const roles = messages.map(m2 => m2.role);
  const result = truncatePromptFairly({
    ctx,
    serialized,
    roles,
    suffix,
    charBudget: promptBudget
  });
  if (result === null) {
    logger21.warn(ctx, "[summarization-handler] failed to build summarization prompt", {
      summarization: {
        totalMessages: messages.length,
        originalChars: fullPrompt.length,
        promptBudget
      }
    });
    throw new CannotTruncatePromptError("Cannot fit any summarization message within prompt char budget", {
      totalMessages: messages.length,
      originalChars: fullPrompt.length,
      budgetChars: promptBudget
    });
  }
  const {
    resultParts,
    droppedCount,
    truncatedCount,
    fullCount
  } = result;
  const separator = "\n\n";
  const preamble = droppedCount > 0 ? formatOmittedMessagesPreamble(droppedCount) : "";
  const joinedResult = resultParts.join(separator);
  const finalPrompt = preamble + joinedResult + suffix;
  if (joinedResult.length < 500) {
    logger21.warn(ctx, "[summarization-handler] Suspiciously short joined result length for summarization", {
      summarization: {
        joinedResultLength: joinedResult.length
      }
    });
  }
  const finalPromptBytes = Buffer.byteLength(finalPrompt, "utf-8");
  if (finalPromptBytes > MAX_PROMPT_BYTES) {
    logger21.warn(ctx, "[summarization-handler] Final prompt exceeded byte budget", {
      summarization: {
        adjustmentInfo: {
          promptBudget,
          originalPromptBytes: fullPromptBytes,
          originalPromptLength: fullPrompt.length,
          finalPromptLength: finalPrompt.length,
          finalPromptBytes,
          maxPromptBytes: MAX_PROMPT_BYTES,
          didByteAdjust,
          oldPromptBudget
        }
      }
    });
  }
  logger21.info(ctx, "[summarization-handler] Summarization prompt exceeded char budget; truncated", {
    summarization: {
      promptTruncation: {
        totalMessages: messages.length,
        fullyDroppedMessages: droppedCount,
        truncatedMessages: truncatedCount,
        originalMessagesCount: fullCount,
        originalPromptLength: fullPrompt.length,
        originalPromptBytes: fullPromptBytes,
        originalLastMessageLength: serialized.at(-1)?.length ?? 0,
        finalPromptBytes,
        finalPromptLength: finalPrompt.length,
        promptBudget,
        didByteAdjust
      }
    }
  });
  return {
    prompt: finalPrompt,
    didTruncate: true
  };
}
function stripNonPrintableCharacters(input) {
  return input.replace(/[^\P{Cc}\n\r\t]/gu, "");
}
function reducePromptBudget(opts) {
  const divisor = opts.attempt >= 2 ? 3 : 2;
  let next = Math.floor(opts.current / divisor);
  if (opts.originalPromptLength !== void 0) {
    next = Math.min(next, Math.floor(opts.originalPromptLength * .75));
  }
  return Math.max(MIN_SUMMARIZATION_PROMPT_CHARS, next);
}
function parseSummarizerModelLabel(modelId) {
  const anthropicRouted = modelId.match(/^((?:us|eu|global)\.anthropic)\.(.+)$/);
  if (anthropicRouted) {
    return {
      model: anthropicRouted[2],
      provider: anthropicRouted[1]
    };
  }
  const accountRouted = modelId.match(/^accounts\/([^/]+)\/models\/(.+)$/);
  if (accountRouted) {
    return {
      model: accountRouted[2],
      provider: accountRouted[1]
    };
  }
  return {
    model: modelId,
    provider: "default"
  };
}
async function executeSummarizationWithRetry(ctx, promptSession, messages, options2) {
  const {
    model: metricsModel,
    provider: metricsProvider
  } = parseSummarizerModelLabel(promptSession.getModelId());
  const orchestrationLogFields = {
    summarizationMode: options2.backgroundSummarizationMode,
    triggerReason: options2.triggerReason,
    model: metricsModel
  };
  let promptBudget = options2.maxPromptChars ?? MAX_SUMMARIZATION_PROMPT_CHARS;
  let requestShorterOutput = false;
  let lastErrorKind;
  let rateLimitError;
  const errorKinds = [];
  let attemptsPerformed = 0;
  let lastFailedPromptLength;
  let expectTruncationFromInputReduction = false;
  for (let attempt = 1; attempt <= MAX_SUMMARIZATION_RETRIES; attempt++) {
    if (options2.cancellationToken?.cancelled) {
      break;
    }
    attemptsPerformed++;
    try {
      logger21.info(ctx, "[summarization-handler] Attempt started", {
        summarization: {
          ...orchestrationLogFields,
          attempt,
          maxRetries: MAX_SUMMARIZATION_RETRIES,
          promptBudget,
          requestShorterOutput
        }
      });
      summarizationTryAttempts.increment(ctx, 1, {
        model: metricsModel,
        provider: metricsProvider
      });
      const buildPromptOptions = {
        requestShorterOutput,
        maxPromptChars: Math.min(promptBudget, MAX_SUMMARIZATION_PROMPT_CHARS)
      };
      let {
        prompt: summaryPrompt,
        didTruncate
      } = buildSummarizationPrompt(ctx, messages, buildPromptOptions);
      if (expectTruncationFromInputReduction && attempt === MAX_SUMMARIZATION_RETRIES) {
        const originalLength = summaryPrompt.length;
        summaryPrompt = stripNonPrintableCharacters(summaryPrompt);
        const strippedChars = originalLength - summaryPrompt.length;
        if (strippedChars > 0) {
          logger21.info(ctx, "[summarization-handler] Stripped non-printable characters from prompt on final input-limit retry", {
            summarization: {
              attempt,
              originalLength,
              strippedLength: summaryPrompt.length,
              strippedChars
            }
          });
        }
      }
      if (expectTruncationFromInputReduction && !didTruncate) {
        logger21.warn(ctx, "[summarization-handler] Expected prompt truncation after input limit reduction but prompt fit within reduced budget", {
          summarization: {
            attempt,
            promptBudget,
            promptLength: summaryPrompt.length,
            lastFailedPromptLength
          }
        });
      }
      expectTruncationFromInputReduction = false;
      lastFailedPromptLength = summaryPrompt.length;
      const result = await executeSummarizationStream(ctx, promptSession, summaryPrompt, options2.maxOutputTokens);
      logger21.info(ctx, "[summarization-handler] Attempt succeeded", {
        summarization: {
          ...orchestrationLogFields,
          attempt,
          contentLength: result.text.length,
          fullPromptLength: summaryPrompt.length,
          promptBudget,
          didTruncate
        }
      });
      summarizationTrySuccess.increment(ctx, 1, {
        model: metricsModel,
        provider: metricsProvider
      });
      summarizationAttempts.increment(ctx, 1, {
        invocation: options2.backgroundSummarizationMode,
        triggerReason: options2.triggerReason,
        model: metricsModel,
        provider: metricsProvider
      });
      summarizationSuccess.increment(ctx, 1, {
        invocation: options2.backgroundSummarizationMode,
        triggerReason: options2.triggerReason,
        model: metricsModel,
        provider: metricsProvider
      });
      if (options2.isFallbackToMainModel) {
        summarizationFallbackAttempts.increment(ctx);
      }
      return {
        ...result,
        hadError: false
      };
    } catch (error3) {
      const enableReduceInputsRetry = options2.enableReduceInputsRetry ?? false;
      const enableRetryUncategorizedErrors = options2.enableRetryUncategorizedErrors ?? true;
      const enableRetryOutputTokenLimit = options2.enableRetryOutputTokenLimit ?? true;
      const enableRetryRateLimited = options2.enableRetryRateLimited ?? true;
      const retryDirective = getRetryDirective(error3, {
        transientRetryDelayMs: TRANSIENT_SUMMARIZATION_RETRY_DELAY_MS,
        enableReduceInputsRetry,
        enableRetryUncategorizedErrors,
        enableRetryOutputTokenLimit,
        enableRetryRateLimited
      });
      if (retryDirective.reduceInputs) {
        logger21.info(ctx, "[summarization-handler] prompt guard did not reduce inputs enough", {
          summarization: {
            attempt,
            promptBudget,
            lastFailedPromptLength,
            summarizationMode: options2.backgroundSummarizationMode,
            triggerReason: options2.triggerReason
          }
        });
      }
      lastErrorKind = retryDirective.errorType;
      rateLimitError = retryDirective.errorType === "RateLimited" ? error3 : void 0;
      errorKinds.push(retryDirective.errorType);
      const willRetry = retryDirective.shouldRetry && attempt < MAX_SUMMARIZATION_RETRIES;
      summarizationTryFailures.increment(ctx, 1, {
        errorKind: retryDirective.errorType,
        invocation: options2.backgroundSummarizationMode,
        triggerReason: options2.triggerReason,
        model: metricsModel,
        provider: metricsProvider
      });
      logger21.error(ctx, "[summarization-handler] Error summarizing messages", error3, {
        summarization: {
          ...orchestrationLogFields,
          attempt,
          maxRetries: MAX_SUMMARIZATION_RETRIES,
          errorType: retryDirective.errorType,
          willRetry,
          retryDelayMs: retryDirective.retryDelayMs,
          requestShorterOutput: retryDirective.requestShorterOutput,
          reduceInputs: retryDirective.reduceInputs,
          options: {
            enableReduceInputsRetry,
            enableRetryUncategorizedErrors,
            enableRetryOutputTokenLimit,
            enableRetryRateLimited
          }
        }
      });
      if (!willRetry) {
        break;
      }
      summarizationRetries.increment(ctx, 1, {
        errorKind: retryDirective.errorType
      });
      if (retryDirective.requestShorterOutput) {
        requestShorterOutput = true;
        logger21.info(ctx, "[summarization-handler] Retrying with shorter-output instruction", {
          summarization: {
            ...orchestrationLogFields,
            attempt
          }
        });
      }
      if (retryDirective.reduceInputs) {
        const nextPromptBudget = reducePromptBudget({
          current: promptBudget,
          attempt,
          originalPromptLength: lastFailedPromptLength
        });
        logger21.info(ctx, "[summarization-handler] Retrying with reduced input budget", {
          summarization: {
            ...orchestrationLogFields,
            attempt,
            previousPromptBudget: promptBudget,
            nextPromptBudget,
            lastFailedPromptLength
          }
        });
        promptBudget = nextPromptBudget;
        expectTruncationFromInputReduction = true;
      }
      if (retryDirective.retryDelayMs > 0) {
        logger21.info(ctx, "[summarization-handler] Retrying after delay", {
          summarization: {
            ...orchestrationLogFields,
            attempt,
            retryDelayMs: retryDirective.retryDelayMs
          }
        });
        await new Promise(resolve31 => setTimeout(resolve31, retryDirective.retryDelayMs));
        if (options2.cancellationToken?.cancelled) {
          break;
        }
      }
    }
  }
  const wasCancelled = options2.cancellationToken?.cancelled === true;
  const errorKind = wasCancelled ? "Cancelled" : lastErrorKind ?? "UnknownError";
  if (wasCancelled) {
    logger21.info(ctx, "[summarization-handler] Summarization retries cancelled", {
      summarization: {
        ...orchestrationLogFields,
        attempts: attemptsPerformed,
        maxRetries: MAX_SUMMARIZATION_RETRIES,
        errorKind,
        errorKinds
      }
    });
  } else {
    logger21.warn(ctx, "[summarization-handler] All retries exhausted", {
      summarization: {
        ...orchestrationLogFields,
        attempts: attemptsPerformed,
        maxRetries: MAX_SUMMARIZATION_RETRIES,
        errorKind,
        errorKinds
      }
    });
  }
  summarizationAttempts.increment(ctx, 1, {
    invocation: options2.backgroundSummarizationMode,
    triggerReason: options2.triggerReason,
    model: metricsModel,
    provider: metricsProvider
  });
  summarizationFailures.increment(ctx, 1, {
    errorKind,
    invocation: options2.backgroundSummarizationMode,
    triggerReason: options2.triggerReason,
    model: metricsModel,
    provider: metricsProvider
  });
  if (options2.isFallbackToMainModel) {
    summarizationFallbackAttempts.increment(ctx);
    summarizationFallbackFailures.increment(ctx, 1, {
      errorKind,
      invocation: options2.backgroundSummarizationMode,
      triggerReason: options2.triggerReason
    });
  }
  if (options2.throwOnRetryExhaustion && !wasCancelled) {
    throw new Error(`Summarization failed after ${attemptsPerformed} attempts (${errorKinds.join(", ")})`);
  }
  return {
    text: "No summary generated",
    inputTokens: void 0,
    outputTokens: void 0,
    hadError: true,
    errorKind,
    isPlaceholder: true,
    ...(wasCancelled || rateLimitError === void 0 ? {} : {
      rateLimitError
    })
  };
}
function hasToolInvocation(message) {
  const content = message.content;
  if (!Array.isArray(content)) {
    return false;
  }
  return content.some(part => part.type === "tool-call");
}
function isToolResult(message) {
  if (message.role !== "tool") {
    return false;
  }
  const content = message.content;
  if (!Array.isArray(content)) {
    return false;
  }
  return content.some(part => part.type === "tool-result");
}
function shouldForceSummarizationForTesting(messages, evalCompletionMode) {
  if (process.env.NODE_ENV === "production" && process.env.IS_EVALS_SERVICE !== "true") {
    return void 0;
  }
  if (messages.length === 0) {
    return void 0;
  }
  const lastMessage = messages[messages.length - 1];
  const lastMessageIsUser = lastMessage.role === "user";
  const lastMessageIsToolResult = isToolResult(lastMessage);
  const numToolCalls = messages.filter(hasToolInvocation).length;
  if (evalCompletionMode === "next-human") {
    return lastMessageIsUser ? BackgroundSummarizationMode.WaitForCompletion : void 0;
  }
  if (evalCompletionMode === "in-flight") {
    return BackgroundSummarizationMode.WaitForCompletionIfStarted;
  }
  if (process.env.CURSOR_DEBUG_SUMMARIZATION !== "1") {
    return void 0;
  }
  try {
    const strategy = import_node_fs11.default.readFileSync(DEBUG_SUMMARIZATION_STRATEGY_FILE, "utf8").trim();
    if (strategy.startsWith("every-human")) {
      const numHumanMessages = messages.filter(message => message.role === "user").length;
      const numHumanMessagesLimit = Number.parseInt(strategy.includes(":") ? strategy.split(":")[1] ?? "1" : "1", 10);
      return Number.isFinite(numHumanMessagesLimit) && numHumanMessagesLimit > 0 && lastMessageIsUser && numHumanMessages % numHumanMessagesLimit === 0 ? BackgroundSummarizationMode.WaitForCompletion : void 0;
    }
    if (strategy === "next-human") {
      if (lastMessageIsUser) {
        import_node_fs11.default.rmSync(DEBUG_SUMMARIZATION_STRATEGY_FILE);
      }
      return lastMessageIsUser ? BackgroundSummarizationMode.WaitForCompletion : void 0;
    }
    if (strategy === "next-tool") {
      if (lastMessageIsToolResult) {
        import_node_fs11.default.rmSync(DEBUG_SUMMARIZATION_STRATEGY_FILE);
      }
      return lastMessageIsToolResult ? BackgroundSummarizationMode.WaitForCompletion : void 0;
    }
    if (strategy.startsWith("every-tool")) {
      const numToolCallsLimit = Number.parseInt(strategy.includes(":") ? strategy.split(":")[1] ?? "1" : "1", 10);
      return Number.isFinite(numToolCallsLimit) && numToolCallsLimit > 0 && lastMessageIsToolResult && numToolCalls % numToolCallsLimit === 0 ? BackgroundSummarizationMode.WaitForCompletion : void 0;
    }
  } catch (_err) {}
  return void 0;
}
function tailOverflowsContextWindow(tail, contextWindowTokens) {
  return tail.length > 1 && contextWindowTokens !== void 0 && contextWindowTokens > 0 && estimateTokenCount(tail, {
    includeNonTextContent: true
  }) >= contextWindowTokens;
}
function isRequestMessage(message) {
  return message.role === "user" && !isSummaryCarrier(message) && !isInjectedReminderMessage(message);
}
function isSummaryCarrier(message) {
  return message.providerOptions?.cursor?.isSummary === true;
}
function isTurnUnfinished(messagesAfterRequest) {
  const last = messagesAfterRequest.findLast(message => !isInjectedReminderMessage(message));
  return last !== void 0 && (last.role !== "assistant" || hasToolInvocation(last));
}
var import_node_fs11, import_node_os5, import_node_path11, logger21, MAX_TOOL_CONTENT_PART_CHARS, MAX_PROMPT_BYTES, MAX_SUMMARIZATION_RETRIES, TRANSIENT_SUMMARIZATION_RETRY_DELAY_MS, MIN_SUMMARIZATION_PROMPT_CHARS, INPUT_TOKENS_WARN_THRESHOLD, OUT_TOKENS_WARN_THRESHOLD, SHORTER_OUTPUT_RETRY_PROMPT, SUMMARIZATION_CURSOR_PROVIDER_OPTIONS, summarizationSuccess, summarizationAttempts, summarizationFailures, summarizationTryAttempts, summarizationTrySuccess, summarizationTryFailures, summarizationRetries, summaryLengthChars, summaryBlockingDurationMs, summarizationInputTokens, summarizationOutputTokens, summarizationCompressionPercent, summarizationOriginalLengthChars, summarizationPersistedLengthChars, summarizationTotalCompressionPercent, summarizationDeterministicFallbackUsed, summarizationFallbackAttempts, summarizationFallbackFailures, timeBetweenLastTwoMessagesMs, DEBUG_SUMMARIZATION_STRATEGY_FILE, SUMMARIZATION_SYSTEM_PROMPT, PREVIOUS_CONVERSATION_SUMMARY_PREFIX, SUMMARY_PRESERVED_IMAGE_NOTE, MORE_PROMPT, SummarizationHandler;