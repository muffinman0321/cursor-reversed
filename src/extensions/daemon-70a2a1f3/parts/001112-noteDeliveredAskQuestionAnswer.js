function noteDeliveredAskQuestionAnswer(answers, message) {
  const metadata = message.simulatedMessageMetadata?.interactionResponse;
  const response = metadata?.response?.result;
  if (message.isSimulatedMsg !== true || message.simulatedMsgReason !== SimulatedMsgReason.INTERACTION_RESPONSE || metadata === void 0 || metadata.interactionId === "" || response?.case !== "askQuestionInteractionResponse") {
    return;
  }
  const result = response.value.result;
  if (result?.result.case === "rejected") {
    answers.set(metadata.interactionId, result);
  } else if (result?.result.case === "success") {
    const delivered = result.result.value.answers;
    const privacyMode = result._privacyMode;
    const answered = new Set(delivered.map(answer => answer.questionId));
    const blanks = [...new Set(metadata.skippedQuestionIds)].filter(questionId => !answered.has(questionId)).map(questionId => createRedactedAskQuestionSuccess_Answer(privacyMode, {
      questionId
    }));
    answers.set(metadata.interactionId, blanks.length === 0 ? result : createRedactedAskQuestionResult(privacyMode, {
      result: {
        case: "success",
        value: createRedactedAskQuestionSuccess(privacyMode, {
          answers: [...delivered, ...blanks]
        })
      }
    }));
  }
}
function recordInitialCheckpointOutcomeSafely(ctx, record3, outcome) {
  try {
    record3?.(outcome);
  } catch (error3) {
    logger84.warn(ctx, "Failed to record initial checkpoint outcome", {
      error: error3
    });
  }
}
function recordConversationInitMs(ctx, durationMs2) {
  conversationInitDuration.histogram(ctx, durationMs2);
  ctx.get(conversationInitMsRecorderKey)?.(durationMs2);
}
function getFirstUserInfoRequestContextCompleteness(priorMessages) {
  const firstMsg = priorMessages[0];
  if (firstMsg?.role !== "user") {
    return void 0;
  }
  return parseRequestContextCompletenessMetadata(firstMsg.providerOptions?.cursor?.requestContextCompleteness);
}
function getFirstUserInfoSummarizationEpoch(priorMessages) {
  const firstMsg = priorMessages[0];
  if (firstMsg?.role !== "user") {
    return void 0;
  }
  return parseUserInfoSummarizationEpochMetadata(firstMsg.providerOptions?.cursor?.userInfoSummarizationEpoch);
}
function getFirstUserInfoTeamRulesFingerprint(priorMessages) {
  const firstMsg = priorMessages[0];
  if (firstMsg?.role !== "user") {
    return void 0;
  }
  const value = firstMsg.providerOptions?.cursor?.userInfoTeamRulesFingerprint;
  return typeof value === "string" ? value : void 0;
}
function getFirstUserInfoAgentSkillsFingerprint(priorMessages) {
  const firstMsg = priorMessages[0];
  if (firstMsg?.role !== "user") {
    return void 0;
  }
  const value = firstMsg.providerOptions?.cursor?.userInfoAgentSkillsFingerprint;
  return typeof value === "string" ? value : void 0;
}
function getFirstUserInfoMemoryContextResolved(priorMessages) {
  const value = priorMessages[0]?.providerOptions?.cursor?.userInfoMemoryContextResolved;
  return typeof value === "boolean" ? value : void 0;
}
function getFirstUserInfoMemoryWithheld(priorMessages) {
  return priorMessages[0]?.providerOptions?.cursor?.userInfoMemoryWithheld === true;
}
function extractMemoryContextBlock(userInfoContent) {
  return userInfoContent?.match(/<memory_context>[\s\S]*?<\/memory_context>/u)?.[0];
}
function hasSummaryCarrierMessage(priorMessages) {
  return priorMessages.some(message => message.providerOptions?.cursor?.isSummary === true);
}
function getDataUrlBase64(data) {
  const match2 = /^data:image\/[^;,]+;base64,(.*)$/iu.exec(data);
  return match2?.[1];
}
function toCoreUserImage(data, mimeType) {
  if (getDataUrlBase64(data) !== void 0 || mimeType === void 0) {
    return data;
  }
  return `data:${mimeType};base64,${data}`;
}
function toCoreToolImageData(data) {
  return getDataUrlBase64(data) ?? data;
}
function toCoreUserContent(content) {
  const parts = [];
  for (const part of content) {
    switch (part.content.case) {
      case "text":
        parts.push({
          type: "text",
          text: part.content.value.text
        });
        break;
      case "image":
        parts.push({
          type: "image",
          image: toCoreUserImage(part.content.value.data, part.content.value.mimeType),
          mimeType: part.content.value.mimeType
        });
        break;
      case void 0:
        break;
      default:
        {
          const _exhaustive = part.content;
          return _exhaustive;
        }
    }
  }
  return parts;
}
function toCoreToolResultContent(content) {
  const experimentalContent = [];
  const textParts = [];
  for (const part of content) {
    switch (part.content.case) {
      case "text":
        textParts.push(part.content.value.text);
        experimentalContent.push({
          type: "text",
          text: part.content.value.text
        });
        break;
      case "image":
        experimentalContent.push({
          type: "image",
          data: toCoreToolImageData(part.content.value.data),
          mimeType: part.content.value.mimeType
        });
        break;
      case void 0:
        break;
      default:
        {
          const _exhaustive = part.content;
          return _exhaustive;
        }
    }
  }
  return {
    result: textParts.length > 0 ? textParts.join("\n") : void 0,
    experimentalContent
  };
}
function toCoreAssistantContent(content) {
  const parts = [];
  for (const part of content) {
    switch (part.content.case) {
      case "text":
        parts.push({
          type: "text",
          text: part.content.value.text
        });
        break;
      case "reasoning":
        parts.push({
          type: "reasoning",
          text: part.content.value.text,
          signature: part.content.value.signature
        });
        break;
      case "redactedReasoning":
        parts.push({
          type: "redacted-reasoning",
          data: part.content.value.data
        });
        break;
      case "toolCall":
        parts.push({
          type: "tool-call",
          toolCallId: part.content.value.toolCallId,
          toolName: part.content.value.toolName,
          args: JSON.parse(part.content.value.argsJson)
        });
        break;
      case void 0:
        break;
      default:
        {
          const _exhaustive = part.content;
          return _exhaustive;
        }
    }
  }
  if (parts.length === 0) {
    return "";
  }
  if (parts.length === 1 && parts[0]?.type === "text") {
    return parts[0].text;
  }
  return parts;
}
function conversationHistoryToCoreMessages(history) {
  if (history === void 0) {
    return [];
  }
  const messages = [];
  for (const message of history.messages) {
    switch (message.message.case) {
      case "user":
        {
          messages.push({
            role: "user",
            content: toCoreUserContent(message.message.value.content)
          });
          break;
        }
      case "assistant":
        {
          messages.push({
            role: "assistant",
            content: toCoreAssistantContent(message.message.value.content)
          });
          break;
        }
      case "tool":
        {
          const {
            toolCallId,
            toolName,
            content,
            isError
          } = message.message.value;
          const {
            result,
            experimentalContent
          } = toCoreToolResultContent(content);
          messages.push({
            role: "tool",
            content: [{
              type: "tool-result",
              toolCallId,
              toolName,
              result,
              experimental_content: experimentalContent,
              ...(isError !== void 0 && {
                isError
              })
            }]
          });
          break;
        }
      case void 0:
        {
          break;
        }
      default:
        {
          const _exhaustive = message.message;
          return _exhaustive;
        }
    }
  }
  return messages;
}
function deserializeConversationHistoryMessages(history, privacyMode, knownToolCallIds = new Set()) {
  const messages = conversationHistoryToCoreMessages(history === void 0 ? void 0 : fromRedactedConversationHistory(history, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)).filter(message => !mentionsToolCallId(message, knownToolCallIds));
  return toRedactedCoreMessages(messages, privacyMode);
}
function mentionsToolCallId(message, toolCallIds) {
  if (toolCallIds.size === 0 || typeof message.content === "string") return false;
  return message.content.some(part => (part.type === "tool-call" || part.type === "tool-result") && toolCallIds.has(part.toolCallId));
}
function toolCallIdsOf(messages) {
  const ids = new Set();
  for (const message of messages) {
    if (message.role !== "assistant" || !Array.isArray(message.content)) continue;
    for (const part of message.content) {
      if (part.type === "tool-call") ids.add(part.toolCallId);
    }
  }
  return ids;
}
function shouldMigrateMultitaskEnterReminderToUserInfo(params) {
  return params.hasExistingNonSystemMessages && params.previousTurnMode === AgentMode.MULTITASK && params.resolvedTurnMode === AgentMode.MULTITASK && params.firstUserInfoContent !== void 0 && !params.userInfoAlreadyHasMultitaskEnterReminder && hasSummaryCarrierMessage(params.priorMessages);
}
function getPendingToolCallElapsedMs(message) {
  const startedAtMs = message.providerOptions?.cursor?.pendingToolCallStartedAtMs;
  if (typeof startedAtMs !== "number" || !Number.isFinite(startedAtMs)) {
    return void 0;
  }
  return Math.max(0, Date.now() - startedAtMs);
}
function formatElapsedText(elapsedMs2) {
  return elapsedMs2 !== void 0 ? ` after ${elapsedMs2}ms` : "";
}
function formatInterruptedAwaitResult(elapsedMs2) {
  return `Error: Await was interrupted by the user${formatElapsedText(elapsedMs2)}.`;
}
function formatInterruptedShellResult(args) {
  const snapshot = getInterruptedShellOutputSnapshot(args.toolCallId);
  clearInterruptedShellOutputSnapshot(args.toolCallId);
  if (snapshot === void 0) {
    return "Error: Shell command was interrupted before it completed. It may still be running.";
  }
  const elapsedText = formatElapsedText(args.elapsedMs);
  if (snapshot.length === 0) {
    return `Error: Shell command was interrupted by the user${elapsedText} before it completed.`;
  }
  const partialOutputSection = formatShellPartialOutputSection(snapshot, {
    heading: "Output collected before interruption",
    truncatedSuffix: " (truncated)"
  });
  return `Error: Shell command was interrupted by the user${elapsedText} before it completed.

${partialOutputSection}`;
}
function formatInterruptedToolResult(args) {
  switch (args.toolIdentifier) {
    case "AWAIT":
      return formatInterruptedAwaitResult(args.elapsedMs);
    case "SHELL":
      return formatInterruptedShellResult({
        toolCallId: args.toolCallId,
        elapsedMs: args.elapsedMs
      });
    default:
      return `Error: ${args.toolName} was interrupted by the user${formatElapsedText(args.elapsedMs)} before it completed.`;
  }
}
function formatResolvedInterruptedToolCall(args) {
  if (args.resolution === void 0) {
    return void 0;
  }
  const resolution = fromRedactedInterruptedPendingToolCallResolution(args.resolution, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED).resolution;
  switch (resolution.case) {
    case "shellResult":
      {
        const shellResult = resolution.value;
        shellResult.terminalsFolder ??= args.terminalsFolder;
        return {
          result: renderShellResultToString(shellResult, {
            autoBackgroundedForInterruption: true
          }),
          isError: shellResult.result.case !== "success"
        };
      }
    case "taskResult":
      return {
        result: renderTaskResultToString(resolution.value),
        isError: resolution.value.result.case === "error"
      };
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = resolution;
        return _exhaustive;
      }
  }
}
function getToolIdentifier(toolName, toolMap) {
  return toolMap[toolName]?.toolIdentifier ?? "other";
}
function buildInterruptedPendingToolCallMessages(stateHandler, tools, interruptedPendingToolCallResolutions, terminalsFolder) {
  const pendingMessages = stateHandler.getRawPendingMessages();
  if (pendingMessages.length === 0) {
    return [];
  }
  const messagesToAppend = [];
  const toolMap = Object.fromEntries(tools.map(tool => [tool.name, tool]));
  const resolutionByToolCallId = new Map(interruptedPendingToolCallResolutions?.resolutions.map(resolution => [resolution.toolCallId, resolution]) ?? []);
  const parsedMessages = pendingMessages.flatMap(pendingMessage => {
    try {
      return [JSON.parse(pendingMessage.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED))];
    } catch {
      return [];
    }
  });
  const completedToolResults = collectCompletedToolResults(parsedMessages);
  const completedMessages = new Set(completedToolResults.values());
  for (const parsed of parsedMessages) {
    if (completedMessages.has(parsed)) {
      continue;
    }
    messagesToAppend.push(parsed);
    if (parsed.role !== "assistant" || !Array.isArray(parsed.content)) {
      continue;
    }
    const elapsedMs2 = getPendingToolCallElapsedMs(parsed);
    let toolResults = [];
    let rawErrorMessages = [];
    const flushInterruptedResults = () => {
      if (toolResults.length === 0) {
        return;
      }
      messagesToAppend.push({
        role: "tool",
        content: toolResults,
        providerOptions: {
          cursor: {
            highLevelToolCallResult: {
              output: toolResults.map(result => result.result),
              isError: rawErrorMessages.length > 0,
              rawErrorMessages
            }
          }
        }
      });
      toolResults = [];
      rawErrorMessages = [];
    };
    for (const content of parsed.content) {
      if (content.type !== "tool-call") {
        continue;
      }
      const completed = completedToolResults.get(content.toolCallId);
      if (completed !== void 0) {
        flushInterruptedResults();
        if (messagesToAppend.at(-1) !== completed) {
          messagesToAppend.push(completed);
        }
        continue;
      }
      const toolIdentifier = getToolIdentifier(content.toolName, toolMap);
      const resolved = formatResolvedInterruptedToolCall({
        resolution: resolutionByToolCallId.get(content.toolCallId),
        terminalsFolder
      });
      const result = resolved?.result ?? formatInterruptedToolResult({
        toolCallId: content.toolCallId,
        toolName: content.toolName,
        toolIdentifier,
        elapsedMs: elapsedMs2
      });
      if (resolved?.isError !== false) {
        rawErrorMessages.push(result);
      }
      toolResults.push({
        type: "tool-result",
        toolCallId: content.toolCallId,
        toolName: content.toolName,
        result,
        experimental_content: [{
          type: "text",
          text: result
        }]
      });
    }
    flushInterruptedResults();
  }
  return toRedactedCoreMessages(messagesToAppend, stateHandler.getPrivacyMode());
}
var __addDisposableResource69, __disposeResources69, logger84, conversationInitDuration, getRequestContextDuration, prependedMessagesDuration, systemPromptGenerationDuration, createMainTurnDuration, postTurnStateDuration, DEFAULT_MAX_PREPENDED_USER_MESSAGES, UserMessageActionHandler;