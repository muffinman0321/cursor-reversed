function checkForAgentSingleMessageLooping(params) {
  const channel = params.channel ?? "response";
  if (params.detector.loopDetected()) {
    const loopInfo2 = getAgentSingleMessageLoopInfo(params.detector, channel);
    if (!loopInfo2) {
      return {
        loopDetected: false
      };
    }
    return {
      loopDetected: true,
      ...loopInfo2
    };
  }
  if (params.detector.timedOut()) {
    return {
      loopDetected: false
    };
  }
  const addTextStartTime = performance.now();
  const loopDetected = params.detector.addText({
    newText: params.newText,
    caller: params.caller
  });
  const addTextLatencyMs = performance.now() - addTextStartTime;
  if (!loopDetected && params.detector.timedOut()) {
    singleMessageLoopCheckLatency.histogram(params.ctx, addTextLatencyMs, {
      result: "timeout",
      caller: params.caller,
      channel
    });
    logger24.info(params.ctx, "NAL single-message loop detection timed out; failing open", {
      caller: params.caller,
      channel,
      newTextLength: params.newText.length
    });
    return {
      loopDetected: false
    };
  }
  if (!loopDetected) {
    singleMessageLoopCheckLatency.histogram(params.ctx, addTextLatencyMs, {
      result: "no_loop_detected",
      caller: params.caller,
      channel
    });
    return {
      loopDetected: false
    };
  }
  const loopInfo = getAgentSingleMessageLoopInfo(params.detector, channel);
  if (!loopInfo) {
    singleMessageLoopCheckLatency.histogram(params.ctx, addTextLatencyMs, {
      result: "no_loop_detected",
      caller: params.caller,
      channel
    });
    return {
      loopDetected: false
    };
  }
  singleMessageLoopCheckLatency.histogram(params.ctx, addTextLatencyMs, {
    result: "loop_detected",
    caller: params.caller,
    channel
  });
  logger24.warn(params.ctx, "NAL single-message looping detected", {
    loopKind: loopInfo.loopKind,
    repetitions: loopInfo.repetitions,
    period: loopInfo.period,
    ...(params.ctx.get(suppressAgentLoopEvidencePreviewKey) ? {} : {
      patternPreview: `${loopInfo.pattern.slice(0, 200)}${loopInfo.pattern.length > 200 ? "..." : ""}`
    })
  });
  loopDetectionCounter.increment(params.ctx, 1, {
    loop_kind: loopInfo.loopKind,
    isLoopReoccurrence: "false",
    caller: params.caller
  });
  const eventTracker = getAgentEventTracker(params.ctx);
  eventTracker.trackLoopDetected(params.ctx, {
    loopKind: loopInfo.loopKind,
    isLoopReoccurrence: false,
    period: loopInfo.period,
    repetitions: loopInfo.repetitions
  });
  const evidenceFingerprint = fingerprintAgentLoopEvidence(loopInfo.loopKind, [loopInfo.pattern]);
  reportLoopObservation(params.reporting, {
    loopKind: loopInfo.loopKind,
    repetitions: loopInfo.repetitions,
    period: loopInfo.period,
    isReoccurrence: false,
    evidenceFingerprint,
    candidateMitigation: channel === "response" || loopInfo.loopKind === "single_message_reasoning_single_line" ? "single_message_retry" : "none"
  });
  return {
    loopDetected: true,
    ...loopInfo,
    evidenceFingerprint
  };
}
function findLastUserMessageIndex(loopMessages) {
  for (let i = loopMessages.length - 1; i >= 0; i--) {
    if (loopMessages[i].role === "user") {
      return i;
    }
  }
  return -1;
}
function currentMessageForLoopDetection(params) {
  return {
    role: "assistant",
    text: stripThinkingTags(params.currentMessageText).trim(),
    toolCalls: params.currentMessageToolCalls,
    toolResultTexts: params.currentMessageToolResultTexts,
    transientRetryKinds: params.currentMessageTransientRetryKinds,
    toolResultWaited: params.currentMessageToolResultWaited
  };
}
function checkForAgentOutboundMessageFlood(params, reporting) {
  const {
    outboundMessageFlood,
    isExemptToolResult,
    isToolCall
  } = params;
  if (outboundMessageFlood === void 0 || !isToolCall) {
    return {
      loopDetected: false
    };
  }
  const {
    isOutboundMessageToolCall,
    minConsecutive
  } = outboundMessageFlood;
  if (!(minConsecutive >= 1)) {
    return {
      loopDetected: false
    };
  }
  const startTime = performance.now();
  const loopMessages = convertCoreMessagesToLoopFormat(params.currentMessages);
  const lastUserMessageIndex = findLastUserMessageIndex(loopMessages);
  if (lastUserMessageIndex === -1) {
    return {
      loopDetected: false
    };
  }
  const sequence = [...loopMessages.slice(lastUserMessageIndex + 1), currentMessageForLoopDetection(params)];
  let run = 0;
  const runToolNames = new Set();
  for (const msg of sequence) {
    if (msg.role !== "assistant") {
      continue;
    }
    const toolCalls = msg.toolCalls ?? [];
    if (toolCalls.length === 0) {
      continue;
    }
    if (isExemptToolResult !== void 0 && msg.toolResultTexts?.some(isExemptToolResult) === true) {
      continue;
    }
    if (toolCalls.every(tc => isOutboundMessageToolCall(tc.toolName, tc.args))) {
      run++;
      for (const tc of toolCalls) {
        runToolNames.add(tc.toolName);
      }
    } else {
      run = 0;
      runToolNames.clear();
    }
  }
  if (run < minConsecutive) {
    return {
      loopDetected: false
    };
  }
  const loopKind = "multi_message_outbound_flood";
  const patternKeys = [...runToolNames].sort();
  if (params.ctx) {
    logger24.warn(params.ctx, "NAL outbound message flood detected", {
      loopKind,
      consecutiveMessages: run,
      toolNames: patternKeys
    });
    loopDetectionCounter.increment(params.ctx, 1, {
      loop_kind: loopKind,
      isLoopReoccurrence: "false",
      caller: "cli"
    });
    loopDetectionLatency.histogram(params.ctx, performance.now() - startTime, {
      result: "loop_detected",
      caller: "cli"
    });
    getAgentEventTracker(params.ctx).trackLoopDetected(params.ctx, {
      loopKind: "multi_message",
      isLoopReoccurrence: false,
      period: 1,
      repetitions: run
    });
  }
  const evidenceFingerprint = fingerprintAgentLoopEvidence(loopKind, patternKeys);
  if (reporting !== void 0) {
    reportLoopObservation(reporting.sink, {
      loopKind,
      repetitions: run,
      period: 1,
      isReoccurrence: false,
      evidenceFingerprint,
      candidateMitigation: reporting.candidateMitigation
    });
  }
  return {
    loopDetected: true,
    loopKind,
    patternLength: 1,
    patternKeys,
    isReoccurrence: false,
    evidenceFingerprint
  };
}
function checkForAgentMessageLooping(params, reporting) {
  const {
    currentMessages,
    isToolCall,
    minRepetitions = 3,
    minMessageLength = 50,
    shouldIgnoreToolArgs = false,
    shouldOnlyCheckToolArgs = false,
    isExemptToolResult,
    skippedRetryBudget,
    changedResultsMinRepetitions,
    progressMinRepetitions,
    normalizeToolResultForComparison,
    normalizeMessageTextForComparison,
    repetitionTolerantTools
  } = params;
  const startTime = performance.now();
  if (!isToolCall) {
    return {
      loopDetected: false
    };
  }
  const loopMessages = convertCoreMessagesToLoopFormat(currentMessages, {
    isWaitToolResult: repetitionTolerantTools?.isWaitToolResult
  });
  const lastUserMessageIndex = findLastUserMessageIndex(loopMessages);
  if (lastUserMessageIndex === -1) {
    return {
      loopDetected: false
    };
  }
  function shouldIncludeMessage(text4, hasTools) {
    if (shouldOnlyCheckToolArgs) {
      return true;
    }
    const includeDueToLength = text4.length >= minMessageLength;
    const includeDueToTools = hasTools && !shouldIgnoreToolArgs;
    return includeDueToLength || includeDueToTools;
  }
  function isInvitedRetry(msg) {
    return (msg.transientRetryKinds?.length ?? 0) > 0 || isExemptToolResult !== void 0 && msg.toolResultTexts?.some(isExemptToolResult) === true;
  }
  function createRetrySkipper() {
    let skipped = 0;
    return msg => {
      if (!isInvitedRetry(msg)) return false;
      if (skippedRetryBudget !== void 0 && skipped >= skippedRetryBudget) return false;
      skipped++;
      return true;
    };
  }
  const skipsRetry = createRetrySkipper();
  const keyOptions = {
    ignoreToolArgs: shouldIgnoreToolArgs,
    onlyToolArgs: shouldOnlyCheckToolArgs,
    normalizeText: normalizeMessageTextForComparison
  };
  const assistantMessageKeys = [];
  const assistantMessagesForKeys = [];
  for (let i = lastUserMessageIndex + 1; i < loopMessages.length; i++) {
    const msg = loopMessages[i];
    if (msg.role === "assistant") {
      const hasTools = (msg.toolCalls?.length ?? 0) > 0;
      if (shouldIncludeMessage(msg.text, hasTools) && !skipsRetry(msg)) {
        assistantMessageKeys.push(createMessageKey(msg, keyOptions));
        assistantMessagesForKeys.push(msg);
      }
    }
  }
  const currentMessageForKey = currentMessageForLoopDetection(params);
  const hasCurrentTools = (currentMessageForKey.toolCalls?.length ?? 0) > 0;
  if (!shouldIncludeMessage(currentMessageForKey.text, hasCurrentTools) || skipsRetry(currentMessageForKey)) {
    return {
      loopDetected: false
    };
  }
  assistantMessageKeys.push(createMessageKey(currentMessageForKey, keyOptions));
  assistantMessagesForKeys.push(currentMessageForKey);
  if (assistantMessageKeys.length < minRepetitions) {
    return {
      loopDetected: false
    };
  }
  let currentPattern = detectPatternInMessages(assistantMessageKeys, minRepetitions, minMessageLength);
  if (!currentPattern) {
    return {
      loopDetected: false
    };
  }
  const runOf = pattern => describePatternRun({
    keys: assistantMessageKeys,
    messages: assistantMessagesForKeys,
    pattern,
    repetitionTolerantTools,
    normalize: normalizeToolResultForComparison
  });
  const firstRun = runOf(currentPattern);
  let noProgress = firstRun.noProgress;
  {
    let requiredRepetitions = minRepetitions;
    if (firstRun.isTolerantPattern && firstRun.resultsChanged) {
      return {
        loopDetected: false
      };
    }
    if (firstRun.isTolerantPattern && repetitionTolerantTools !== void 0) {
      requiredRepetitions = Math.max(requiredRepetitions, repetitionTolerantTools.minRepetitions);
    }
    if (firstRun.everyOccurrenceChanged && progressMinRepetitions !== void 0) {
      requiredRepetitions = Math.max(requiredRepetitions, progressMinRepetitions);
    } else if (firstRun.resultsChanged && changedResultsMinRepetitions !== void 0) {
      requiredRepetitions = Math.max(requiredRepetitions, changedResultsMinRepetitions);
    }
    if (requiredRepetitions > minRepetitions) {
      currentPattern = detectPatternInMessages(assistantMessageKeys, requiredRepetitions, minMessageLength);
      if (!currentPattern) {
        return {
          loopDetected: false
        };
      }
      noProgress = runOf(currentPattern).noProgress;
    }
  }
  let isLoopReoccurrence = false;
  if (lastUserMessageIndex > 0) {
    const previousAssistantKeys = [];
    const skipsPreviousRetry = createRetrySkipper();
    for (let i = 0; i < lastUserMessageIndex; i++) {
      const msg = loopMessages[i];
      if (msg.role === "assistant") {
        const hasTools = (msg.toolCalls?.length ?? 0) > 0;
        if (shouldIncludeMessage(msg.text, hasTools) && !skipsPreviousRetry(msg)) {
          previousAssistantKeys.push(createMessageKey(msg, keyOptions));
        }
      }
    }
    isLoopReoccurrence = hasPatternAnywhereInMessages(previousAssistantKeys, minRepetitions, minMessageLength);
  }
  const patternKeys = assistantMessageKeys.slice(currentPattern.patternStartIdx, currentPattern.patternStartIdx + currentPattern.patternLength);
  const loopKind = shouldOnlyCheckToolArgs ? "multi_message_only_toolcall_args" : shouldIgnoreToolArgs ? "multi_message_ignoring_toolcall_args" : "multi_message";
  if (params.ctx) {
    logger24.warn(params.ctx, "NAL assistant message looping detected", {
      loopKind,
      isLoopReoccurrence,
      patternLength: currentPattern.patternLength,
      repetitions: minRepetitions,
      ...(params.ctx.get(suppressAgentLoopEvidencePreviewKey) ? {} : {
        firstPatternKeyPreview: patternKeys[0]?.slice(0, 200) ?? ""
      })
    });
    loopDetectionCounter.increment(params.ctx, 1, {
      loop_kind: loopKind,
      isLoopReoccurrence: isLoopReoccurrence ? "true" : "false",
      caller: "cli"
    });
    loopDetectionLatency.histogram(params.ctx, performance.now() - startTime, {
      result: "loop_detected",
      caller: "cli"
    });
    const eventTracker = getAgentEventTracker(params.ctx);
    eventTracker.trackLoopDetected(params.ctx, {
      loopKind: loopKind === "multi_message_only_toolcall_args" ? "multi_message_only_toolcall_args" : "multi_message",
      isLoopReoccurrence,
      period: currentPattern.patternLength,
      repetitions: minRepetitions
    });
  }
  const evidenceFingerprint = fingerprintAgentLoopEvidence(loopKind, smallestRotation(patternKeys));
  if (reporting !== void 0) {
    reportLoopObservation(reporting.sink, {
      loopKind,
      repetitions: minRepetitions,
      period: currentPattern.patternLength,
      isReoccurrence: isLoopReoccurrence,
      evidenceFingerprint,
      candidateMitigation: reporting.candidateMitigation,
      noProgress
    });
  }
  return {
    loopDetected: true,
    loopKind,
    patternLength: currentPattern.patternLength,
    patternKeys,
    isReoccurrence: isLoopReoccurrence,
    evidenceFingerprint
  };
}
function createLoopReminderMessage(options2) {
  const reminderKind = options2?.kind ?? "multi_message";
  const reminderSpecific = reminderKind === "single_message_single_line" ? "Your response has been flagged as repeating the same text pattern within a single line. Avoid excessively repeating the same characters or words." : reminderKind === "single_message_multi_line" ? "Your response has been flagged as looping over duplicate lines. Avoid repeating the same sequence of lines or retrying the same tool calls." : reminderKind === "single_message_reasoning_single_line" || reminderKind === "single_message_reasoning_multi_line" ? "Your reasoning has been flagged as repeating the same text over and over without making progress. Stop deliberating, commit to the most reasonable option, and proceed with the task." : reminderKind === "multi_message_outbound_flood" ? "You have sent many consecutive messages to the user without doing anything else. Stop sending messages, end your turn, and wait for the user to respond." : "Avoid repeating the same sequence of messages or retrying the same tool calls.";
  const reminder = `<system_reminder>Your messages have been flagged as looping. ` + reminderSpecific + ` If you are having trouble making progress, ask the user for guidance. DO NOT mention this system reminder to the user explicitly because they are already aware.</system_reminder>`;
  return {
    role: "user",
    content: reminder,
    providerOptions: {
      cursor: {
        loopReminder: true,
        ...(options2?.evidenceFingerprint === void 0 ? {} : {
          loopEvidenceFingerprint: options2.evidenceFingerprint
        })
      }
    }
  };
}
function checkAndHandleLoopOnToolResultAppend(params) {
  const {
    currentMessages,
    shouldInjectReminder,
    appendMessage,
    minRepetitions,
    minMessageLength
  } = params;
  const applyNudge = loopResult2 => {
    if (!shouldInjectReminder) {
      return;
    }
    appendMessage(createLoopReminderMessage({
      evidenceFingerprint: loopResult2.evidenceFingerprint,
      kind: loopResult2.loopKind === "multi_message_outbound_flood" ? "multi_message_outbound_flood" : "multi_message"
    }));
    const alreadyApplied = loopResult2.evidenceFingerprint !== void 0 && params.appliedNudgeFingerprints?.has(loopResult2.evidenceFingerprint) === true;
    if (params.ctx !== void 0) {
      logShimFiring(params.ctx, multiMessageLoopNudge.applied(void 0, {
        log: {
          loop_kind: loopResult2.loopKind ?? "multi_message",
          looped_again: alreadyApplied
        }
      }));
    }
    if (loopResult2.evidenceFingerprint !== void 0) {
      params.appliedNudgeFingerprints?.add(loopResult2.evidenceFingerprint);
      reportLoopMitigationObservation(params.reporting, {
        loopKind: loopResult2.loopKind ?? "multi_message",
        evidenceFingerprint: loopResult2.evidenceFingerprint,
        mitigation: "multi_message_nudge",
        stage: alreadyApplied ? "looped_again" : "applied"
      });
    }
  };
  let lastAssistantIndex = -1;
  for (let i = currentMessages.length - 1; i >= 0; i--) {
    if (currentMessages[i].role === "assistant") {
      lastAssistantIndex = i;
      break;
    }
  }
  if (lastAssistantIndex === -1) {
    return {
      loopDetected: false
    };
  }
  const currentConverted = convertCoreMessagesToLoopFormat(currentMessages.slice(lastAssistantIndex), {
    isWaitToolResult: params.repetitionTolerantTools?.isWaitToolResult
  });
  if (currentConverted.length === 0) {
    return {
      loopDetected: false
    };
  }
  const lastMsg = currentConverted[0];
  const detectionParams = {
    ctx: params.ctx,
    currentMessages: currentMessages.slice(0, lastAssistantIndex),
    currentMessageText: lastMsg.text,
    currentMessageToolCalls: lastMsg.toolCalls,
    currentMessageToolResultTexts: lastMsg.toolResultTexts,
    currentMessageTransientRetryKinds: lastMsg.transientRetryKinds,
    currentMessageToolResultWaited: lastMsg.toolResultWaited,
    isToolCall: (lastMsg.toolCalls?.length ?? 0) > 0,
    minRepetitions,
    minMessageLength,
    isExemptToolResult: params.isExemptToolResult,
    skippedRetryBudget: params.skippedRetryBudget,
    changedResultsMinRepetitions: params.changedResultsMinRepetitions,
    progressMinRepetitions: params.progressMinRepetitions,
    normalizeToolResultForComparison: params.normalizeToolResultForComparison,
    normalizeMessageTextForComparison: params.normalizeMessageTextForComparison,
    outboundMessageFlood: params.outboundMessageFlood,
    repetitionTolerantTools: params.repetitionTolerantTools
  };
  const nudgeReporting = params.reporting === void 0 ? void 0 : {
    sink: params.reporting,
    candidateMitigation: "multi_message_nudge"
  };
  const loopResult = checkForAgentMessageLooping(detectionParams, nudgeReporting);
  if (loopResult.loopDetected) {
    applyNudge(loopResult);
    return loopResult;
  }
  const toolLoopResult = checkForAgentMessageLooping({
    ...detectionParams,
    shouldOnlyCheckToolArgs: true
  }, params.reporting === void 0 ? void 0 : {
    sink: params.reporting,
    candidateMitigation: "none"
  });
  if (toolLoopResult.loopDetected) {
    return toolLoopResult;
  }
  const floodResult = checkForAgentOutboundMessageFlood(detectionParams, nudgeReporting);
  if (floodResult.loopDetected) {
    applyNudge(floodResult);
    return floodResult;
  }
  return {
    loopDetected: false
  };
}
var import_node_crypto4, logger24, multiMessageLoopNudge, loopDetectionCounter, loopDetectionLatency, singleMessageLoopCheckLatency, SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS, SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE, SINGLE_MESSAGE_LOOP_DETECTOR_MAX_LINE_LENGTH, SINGLE_LINE_LOOP_MIN_REPETITIONS, SINGLE_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE, SINGLE_LINE_LOOP_MIN_P_TIMES_K, SINGLE_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE, SINGLE_LINE_LOOP_MAX_P, SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K, SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE, MULTI_LINE_LOOP_MIN_TOTAL_CHARS, MULTI_LINE_LOOP_MIN_TOTAL_CHARS_IN_CODE_FENCE, SINGLE_MESSAGE_LOOP_DETECTOR_MAX_CHECK_TIME_MS, SINGLE_MESSAGE_LOOP_KIND_BY_CHANNEL, suppressAgentLoopEvidencePreviewKey, LOOP_EVIDENCE_FINGERPRINT_DOMAIN, AgentLoopError, SINGLE_MESSAGE_LOOP_KINDS, WIRE_LOOP_KIND, WIRE_LOOP_REPETITIONS, WIRE_LOOP_PERIOD, LOOP_TOOL_RESULT_TEXT_MAX_CHARS, SingleMessageLoopDetector2;
var init_agent_loop_detector = __esm({
  "../agent/dist/loop-detection/agent-loop-detector.js"() {
    "use strict";

    import_node_crypto4 = require("node:crypto");
    init_dist();
    init_dist4();
    init_utils_pb2();
    init_esm3();
    init_shim();
    init_event_tracking();
    init_single_message_loop_detector();
    logger24 = createLogger("@anysphere/agent:loop-detection");
    multiMessageLoopNudge = defineShim({
      name: "multi_message_loop_nudge"
    });
    loopDetectionCounter = createCounter("agent.assistant_message_looping", {
      description: "Count of agent message loops detected",
      labelNames: ["loop_kind", "isLoopReoccurrence", "caller"]
    });
    loopDetectionLatency = createHistogram("agent.assistant_message_looping.latency_ms", {
      description: "Latency of loop detection in milliseconds",
      labelNames: ["result", "caller"]
    });
    singleMessageLoopCheckLatency = createHistogram("agent.single_message_looping.check_for_loop.latency_ms", {
      description: "Latency of single-message loop detector checks in milliseconds",
      labelNames: ["result", "caller", "channel"]
    });
    SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS = 2;
    SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE = 3;
    SINGLE_MESSAGE_LOOP_DETECTOR_MAX_LINE_LENGTH = 1e4;
    SINGLE_LINE_LOOP_MIN_REPETITIONS = 3;
    SINGLE_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE = 4;
    SINGLE_LINE_LOOP_MIN_P_TIMES_K = 100;
    SINGLE_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE = 200;
    SINGLE_LINE_LOOP_MAX_P = 256;
    SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K = 3;
    SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE = 4;
    MULTI_LINE_LOOP_MIN_TOTAL_CHARS = 50;
    MULTI_LINE_LOOP_MIN_TOTAL_CHARS_IN_CODE_FENCE = 100;
    SINGLE_MESSAGE_LOOP_DETECTOR_MAX_CHECK_TIME_MS = 500;
    SINGLE_MESSAGE_LOOP_KIND_BY_CHANNEL = {
      response: {
        single_line: "single_message_single_line",
        multi_line: "single_message_multi_line"
      },
      reasoning: {
        single_line: "single_message_reasoning_single_line",
        multi_line: "single_message_reasoning_multi_line"
      }
    };
    suppressAgentLoopEvidencePreviewKey = createKey(Symbol.for("anysphere.agent.suppressLoopEvidencePreview"), false);
    LOOP_EVIDENCE_FINGERPRINT_DOMAIN = "cursor-agent-loop-evidence-v1";
    AgentLoopError = class extends ConnectError {
      constructor(options2) {
        const message = options2.loopType === "assistantMessage" ? `Agent loop detected: pattern of ${options2.patternLength} messages repeating` : `Agent single-message loop detected: ${options2.loopKind}`;
        super(message, Code.FailedPrecondition, void 0, [new ErrorDetails({
          error: ErrorDetails_Error.INTERNAL,
          details: new CustomErrorDetails({
            title: "Agent Looping Detected",
            detail: "The model got stuck in a repeating response pattern, so this turn was stopped. Please try again with a different model or start a new conversation. If the problem persists, please contact support.",
            isRetryable: false,
            additionalInfo: options2.loopType === "singleMessage" ? singleMessageLoopWireInfo(options2) : {}
          })
        })]);
        this.name = "AgentLoopError";
        this.loopType = options2.loopType;
        if (options2.loopType === "singleMessage") {
          this.singleMessageLoopKind = options2.loopKind;
          this.repetitions = options2.repetitions;
          this.period = options2.period;
          this.evidenceFingerprint = options2.evidenceFingerprint;
        }
      }
    };
    AgentLoopError.telemetryName = "AgentLoopError";
    SINGLE_MESSAGE_LOOP_KINDS = new Set(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line"]);
    WIRE_LOOP_KIND = "agentLoopKind";
    WIRE_LOOP_REPETITIONS = "agentLoopRepetitions";
    WIRE_LOOP_PERIOD = "agentLoopPeriod";
    LOOP_TOOL_RESULT_TEXT_MAX_CHARS = 4096;
    SingleMessageLoopDetector2 = class extends SingleMessageLoopDetector {
      constructor() {
        super({
          multiLineLoopMinRepetitions: () => SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS,
          multiLineLoopMinRepetitionsInCodeFence: () => SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE,
          maxLineLength: () => SINGLE_MESSAGE_LOOP_DETECTOR_MAX_LINE_LENGTH,
          maxCheckTimeMs: () => SINGLE_MESSAGE_LOOP_DETECTOR_MAX_CHECK_TIME_MS,
          singleLineLoopMinRepetitions: () => SINGLE_LINE_LOOP_MIN_REPETITIONS,
          singleLineLoopMinRepetitionsInCodeFence: () => SINGLE_LINE_LOOP_MIN_REPETITIONS_IN_CODE_FENCE,
          singleLineLoopMinPTimesK: () => SINGLE_LINE_LOOP_MIN_P_TIMES_K,
          singleLineLoopMinPTimesKInCodeFence: () => SINGLE_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE,
          singleLineLoopMaxP: () => SINGLE_LINE_LOOP_MAX_P,
          multiLineLoopMinPTimesK: () => SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K,
          multiLineLoopMinPTimesKInCodeFence: () => SINGLE_MESSAGE_MULTI_LINE_LOOP_MIN_P_TIMES_K_IN_CODE_FENCE,
          multiLineLoopMinTotalChars: () => MULTI_LINE_LOOP_MIN_TOTAL_CHARS,
          multiLineLoopMinTotalCharsInCodeFence: () => MULTI_LINE_LOOP_MIN_TOTAL_CHARS_IN_CODE_FENCE
        });
      }
    };
  }
});
function extractTextContent(message) {
  const content = message.content;
  if (isRedactedString(content)) {
    return content.safeTransform(value => stripThinkingTags(value));
  }
  if (typeof content === "string") {
    return createRedactedString(stripThinkingTags(content), DataClassification.CODE, "extractedTextContent", message._privacyMode);
  }
  if (Array.isArray(content)) {
    const text4 = content.map(c => {
      if (c.type === "text") {
        return c.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
      }
      return "";
    }).filter(Boolean).join("\n");
    return createRedactedString(stripThinkingTags(text4), DataClassification.CODE, "extractedTextContent", message._privacyMode);
  }
  return safeString("");
}
function estimateTokenCount2(messages, options2) {
  return estimateTokenCount(messages, {
    ...options2,
    textContentLengthFn: message => extractTextContent(message).length
  });
}
var init_token_estimate3 = __esm({
  "../agent/dist/self-summary/token-estimate.js"() {
    "use strict";

    init_dist19();
    init_dist12();
    init_agent_loop_detector();
  }
});
function findLastUserMessageIndex2(messages, options2) {
  const lastIndexWhere = isSkipped => messages.findLastIndex(msg => msg.role === "user" && (options2?.includeSummaryMessages || !msg.providerOptions?.cursor?.isSummary) && !isSkipped(msg));
  const requestIndex = lastIndexWhere(isSyntheticUserTurnMessage);
  return requestIndex !== -1 ? requestIndex : lastIndexWhere(isInjectedReminderMessage);
}
function shouldPerformSelfSummary(messages, tokenDetails, ctx, configTokenLimit) {
  const tokenCount2 = tokenDetails?.usedTokens !== void 0 && Number.isFinite(tokenDetails.usedTokens) && tokenDetails.usedTokens > 0 ? tokenDetails.usedTokens : estimateTokenCount2(messages, {
    includeNonTextContent: true
  });
  const evalOverrideLimit = ctx !== void 0 ? EVAL_ENFORCED_SELF_SUMMARY_TOKEN_LIMIT(ctx) : void 0;
  if (evalOverrideLimit !== void 0 && ctx !== void 0) {
    logger25.info(ctx, "[self-summary] using eval override token limit", {
      evalOverrideLimit,
      configTokenLimit
    });
  }
  const fractionLimit = tokenDetails?.maxTokens !== void 0 && tokenDetails.maxTokens > 0 ? Math.floor(tokenDetails.maxTokens * SELF_SUMMARY_CONTEXT_WINDOW_FRACTION) : void 0;
  const tokenLimit = evalOverrideLimit ?? configTokenLimit ?? fractionLimit;
  if (tokenLimit === void 0) {
    return false;
  }
  const overTokenLimit = tokenCount2 >= tokenLimit;
  return overTokenLimit;
}
var logger25;
var init_self_summary = __esm({
  "../agent/dist/self-summary/self-summary.js"() {
    "use strict";

    init_dist19();
    init_dist();
    init_overridable_config();
    init_constants4();
    init_token_estimate3();
    init_constants4();
    init_token_estimate3();
    logger25 = createLogger("@anysphere/agent");
  }
});
var init_cloud_agent_artifact_paths = __esm({
  "../agent-core/dist/cloud-agent-artifact-paths.js"() {
    "use strict";
  }
});
function toRedactedRange(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    start: msg.start !== void 0 ? toRedactedPosition(msg.start, privacyMode) : void 0,
    end: msg.end !== void 0 ? toRedactedPosition(msg.end, privacyMode) : void 0
  };
}
function fromRedactedRange(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new Range2({
    start: msg.start !== void 0 ? fromRedactedPosition(msg.start, purpose, opts) : void 0,
    end: msg.end !== void 0 ? fromRedactedPosition(msg.end, purpose, opts) : void 0
  });
}
function toRedactedPosition(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    line: msg.line,
    column: msg.column
  };
}
function fromRedactedPosition(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new Position({
    line: msg.line,
    column: msg.column
  });
}
function toRedactedOutputLocation(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode),
    sizeBytes: msg.sizeBytes,
    lineCount: msg.lineCount
  };
}
function fromRedactedOutputLocation(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new OutputLocation({
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    sizeBytes: msg.sizeBytes,
    lineCount: msg.lineCount
  });
}
function toRedactedSmartModeApproval(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    requestId: msg.requestId,
    reason: createRedactedString(msg.reason, DataClassification.CODE, "reason", privacyMode)
  };
}
function fromRedactedSmartModeApproval(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SmartModeApproval({
    requestId: msg.requestId,
    reason: msg.reason.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_utils_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/utils_redacted.js"() {
    "use strict";

    init_dist12();
    init_utils_pb();
  }
});
function toRedactedAiAttributionArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    filePaths: msg.filePaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "file_paths", privacyMode)),
    startLine: msg.startLine,
    endLine: msg.endLine,
    commitHashes: msg.commitHashes,
    outputMode: msg.outputMode,
    maxCommits: msg.maxCommits,
    includeLineRanges: msg.includeLineRanges
  };
}
function fromRedactedAiAttributionArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AiAttributionArgs({
    filePaths: msg.filePaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    startLine: msg.startLine,
    endLine: msg.endLine,
    commitHashes: msg.commitHashes,
    outputMode: msg.outputMode,
    maxCommits: msg.maxCommits,
    includeLineRanges: msg.includeLineRanges
  });
}
function toRedactedAiAttributionResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedAiAttributionResult_result(msg.result, privacyMode)
  };
}
function toRedactedAiAttributionResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: toRedactedAiAttributionSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedAiAttributionError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedAiAttributionResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AiAttributionResult({
    result: fromRedactedAiAttributionResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedAiAttributionResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: fromRedactedAiAttributionSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedAiAttributionError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedAiAttributionSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    attributionText: createRedactedString(msg.attributionText, DataClassification.CODE, "attribution_text", privacyMode),
    outputLocation: msg.outputLocation !== void 0 ? toRedactedOutputLocation(msg.outputLocation, privacyMode) : void 0
  };
}
function fromRedactedAiAttributionSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AiAttributionSuccess({
    attributionText: msg.attributionText.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    outputLocation: msg.outputLocation !== void 0 ? fromRedactedOutputLocation(msg.outputLocation, purpose, opts) : void 0
  });
}
function toRedactedAiAttributionError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedAiAttributionError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AiAttributionError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAiAttributionToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedAiAttributionArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedAiAttributionResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedAiAttributionToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AiAttributionToolCall({
    args: msg.args !== void 0 ? fromRedactedAiAttributionArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedAiAttributionResult(msg.result, purpose, opts) : void 0
  });
}
var init_ai_attribution_tool_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/ai_attribution_tool_redacted.js"() {
    "use strict";

    init_dist12();
    init_ai_attribution_tool_pb();
    init_utils_redacted();
  }
});
function toRedactedApplyAgentDiffToolCall(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    args: msg.args !== void 0 ? toRedactedApplyAgentDiffArgs(msg.args, privacyMode) : void 0,
    result: msg.result !== void 0 ? toRedactedApplyAgentDiffResult(msg.result, privacyMode) : void 0
  };
}
function fromRedactedApplyAgentDiffToolCall(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ApplyAgentDiffToolCall({
    args: msg.args !== void 0 ? fromRedactedApplyAgentDiffArgs(msg.args, purpose, opts) : void 0,
    result: msg.result !== void 0 ? fromRedactedApplyAgentDiffResult(msg.result, purpose, opts) : void 0
  });
}
function toRedactedApplyAgentDiffArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    agentId: msg.agentId
  };
}