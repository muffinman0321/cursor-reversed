async function executeSelfSummaryWithRetry(parentCtx, summarizationPromptSession, stateHandler, interactionListener, summarizationInputMessages, tools, extraT, options2) {
  const env_2 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const spanCtxt = __addDisposableResource13(env_2, createSpan(parentCtx.withName("executeSelfSummaryWithRetry")), false);
    const ctx = spanCtxt.ctx;
    const membershipTags = getMembershipTypeMetricTagsFromContext(ctx);
    const maxmode = getMaxModeFromContext(ctx) ? "true" : "false";
    let currentInputMessages = summarizationInputMessages;
    let requestShorterOutput = false;
    let lastErrorKind;
    for (let attempt = 1; attempt <= MAX_SELF_SUMMARY_RETRIES; attempt++) {
      logger31.info(ctx, "[self-summary] attempt started", {
        summarization: {
          attempt,
          maxRetries: MAX_SELF_SUMMARY_RETRIES,
          inputMessageCount: currentInputMessages.length,
          requestShorterOutput
        }
      });
      selfSummaryTryAttempts.increment(ctx, 1, membershipTags);
      try {
        const executor = summarizationPromptSession.getExecutor();
        executor.appendMessages(currentInputMessages);
        const result = await executeSelfSummaryStream(ctx, executor, stateHandler, interactionListener, tools, extraT, options2.descriptionProps);
        const hasContent = result.textContent.trim().length > 0;
        if (hasContent) {
          logger31.info(ctx, "[self-summary] attempt succeeded", {
            summarization: {
              attempt,
              contentLength: result.textContent.length
            }
          });
          selfSummaryTrySuccess.increment(ctx, 1, membershipTags);
          selfSummaryStatus.increment(ctx, 1, {
            outcome: "success",
            errorKind: "Ok",
            ...membershipTags,
            maxmode
          });
          return result;
        }
        const willRetry = attempt < MAX_SELF_SUMMARY_RETRIES;
        lastErrorKind = "EmptyContent";
        selfSummaryTryFailures.increment(ctx, 1, {
          errorKind: "EmptyContent",
          ...membershipTags
        });
        logger31.warn(ctx, "[self-summary] empty content received", {
          summarization: {
            attempt,
            maxRetries: MAX_SELF_SUMMARY_RETRIES,
            willRetry
          }
        });
        if (!willRetry) {
          break;
        }
        selfSummaryRetries.increment(ctx, 1, {
          errorKind: "EmptyContent",
          ...membershipTags
        });
      } catch (error3) {
        const enableRetryNoSummaryResponse = options2.enableRetryNoSummaryResponse ?? false;
        const enableReduceInputsRetry = options2.enableReduceInputsRetry ?? true;
        const enableRetryUncategorizedErrors = options2.enableRetryUncategorizedErrors ?? true;
        const retryDirective = getRetryDirective(error3, {
          transientRetryDelayMs: TRANSIENT_SELF_SUMMARY_RETRY_DELAY_MS,
          enableRetryNoSummaryResponse,
          enableReduceInputsRetry,
          enableRetryUncategorizedErrors
        });
        const willRetry = retryDirective.shouldRetry && attempt < MAX_SELF_SUMMARY_RETRIES;
        lastErrorKind = retryDirective.errorType;
        selfSummaryTryFailures.increment(ctx, 1, {
          errorKind: retryDirective.errorType,
          ...membershipTags
        });
        logger31.error(ctx, "[self-summary] attempt failed with error", error3, {
          summarization: {
            attempt,
            maxRetries: MAX_SELF_SUMMARY_RETRIES,
            errorType: retryDirective.errorType,
            willRetry,
            retryDelayMs: retryDirective.retryDelayMs,
            requestShorterOutput: retryDirective.requestShorterOutput,
            reduceInputs: retryDirective.reduceInputs,
            options: {
              enableReduceInputsRetry,
              enableRetryNoSummaryResponse,
              enableRetryUncategorizedErrors
            }
          }
        });
        if (!willRetry) {
          selfSummaryStatus.increment(ctx, 1, {
            outcome: "failed",
            errorKind: retryDirective.errorType,
            ...membershipTags,
            maxmode
          });
          throw error3;
        }
        selfSummaryRetries.increment(ctx, 1, {
          errorKind: retryDirective.errorType,
          ...membershipTags
        });
        if (retryDirective.requestShorterOutput && !requestShorterOutput) {
          currentInputMessages = appendShorterOutputRetryInstruction(currentInputMessages);
          requestShorterOutput = true;
          logger31.info(ctx, "[self-summary] retrying with shorter-output instruction", {
            summarization: {
              attempt,
              nextAttempt: attempt + 1
            }
          });
        }
        if (retryDirective.reduceInputs) {
          const nextInputMessages = reduceSelfSummaryInputMessages(currentInputMessages, options2.preservedPrefixMessageCount);
          logger31.info(ctx, "[self-summary] retrying with reduced inputs", {
            summarization: {
              attempt,
              previousInputMessageCount: currentInputMessages.length,
              nextInputMessageCount: nextInputMessages.length
            }
          });
          currentInputMessages = nextInputMessages;
        }
        if (retryDirective.retryDelayMs > 0) {
          logger31.info(ctx, "[self-summary] retrying after delay", {
            summarization: {
              attempt,
              retryDelayMs: retryDirective.retryDelayMs
            }
          });
          await delay(retryDirective.retryDelayMs);
        }
      }
    }
    logger31.error(ctx, "[self-summary] all retries exhausted", {
      summarization: {
        maxRetries: MAX_SELF_SUMMARY_RETRIES
      }
    });
    selfSummaryStatus.increment(ctx, 1, {
      outcome: "failed",
      errorKind: lastErrorKind ?? "EmptyContent",
      ...membershipTags,
      maxmode
    });
    throw new Error("[self-summary] all retries exhausted without valid content");
  } catch (e_2) {
    env_2.error = e_2;
    env_2.hasError = true;
  } finally {
    __disposeResources13(env_2);
  }
}
function selectSelfSummaryDeliveryTail(messages, options2, config2) {
  if (config2 === void 0 || !config2.triggerReasons.includes(options2.triggerReason)) {
    return [];
  }
  const lastUserIdx = findLastUserMessageIndex2(messages);
  return lastUserIdx === -1 ? [] : selectUserDeliveryTail(messages.slice(lastUserIdx + 1), config2);
}
var __addDisposableResource13, __disposeResources13, logger31, TRANSIENT_SELF_SUMMARY_RETRY_DELAY_MS, TOOL_MESSAGE_DROP_THRESHOLD, selfSummaryInputTokens, selfSummaryOutputTokens, selfSummaryCacheReadTokens, selfSummaryCacheWriteTokens, selfSummaryTimeTakenMs, selfSummaryStatus, selfSummaryTryAttempts, selfSummaryTrySuccess, selfSummaryTryFailures, selfSummaryRetries, selfSummaryUnexpectedToolCalls, SelfSummarizer;
var init_self_summary_handler = __esm({
  "../agent/dist/self-summary/self-summary-handler.js"() {
    "use strict";

    init_server();
    init_dist19();
    init_dist();
    init_dist4();
    init_dist12();
    init_dist3();
    init_interaction_handler();
    init_core2();
    init_invocation_id();
    init_request_id();
    init_constants4();
    init_self_summary();
    __addDisposableResource13 = function (env, value, async) {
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
    __disposeResources13 = (function (SuppressedError2) {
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
    logger31 = createLogger("@anysphere/agent");
    TRANSIENT_SELF_SUMMARY_RETRY_DELAY_MS = 2e3;
    TOOL_MESSAGE_DROP_THRESHOLD = .25;
    selfSummaryInputTokens = createHistogram("self_summary.input_token", {
      description: "Input tokens consumed during self-summarization",
      labelNames: ["membershiptype"]
    });
    selfSummaryOutputTokens = createHistogram("self_summary.output_token", {
      description: "Output tokens generated during self-summarization",
      labelNames: ["membershiptype"]
    });
    selfSummaryCacheReadTokens = createHistogram("self_summary.cache_read_token", {
      description: "Cache read tokens during self-summarization",
      labelNames: ["membershiptype"]
    });
    selfSummaryCacheWriteTokens = createHistogram("self_summary.cache_write_token", {
      description: "Cache write tokens during self-summarization",
      labelNames: ["membershiptype"]
    });
    selfSummaryTimeTakenMs = createHistogram("self_summary.time_taken_ms", {
      description: "Time taken for self-summarization in milliseconds",
      labelNames: ["membershiptype"]
    });
    selfSummaryStatus = createCounter("self_summary.status", {
      description: "Count of self-summary attempts and their outcomes",
      labelNames: ["outcome", "errorKind", "membershiptype", "maxmode"]
    });
    selfSummaryTryAttempts = createCounter("self_summary.try.attempts", {
      description: "Per-try self-summary attempts within the retry loop",
      labelNames: ["membershiptype"]
    });
    selfSummaryTrySuccess = createCounter("self_summary.try.success", {
      description: "Per-try successful self-summary attempts",
      labelNames: ["membershiptype"]
    });
    selfSummaryTryFailures = createCounter("self_summary.try.failures", {
      description: "Per-try failed self-summary attempts",
      labelNames: ["errorKind", "membershiptype"]
    });
    selfSummaryRetries = createCounter("self_summary.retries", {
      description: "Total retries (attempts beyond the first) that actually executed",
      labelNames: ["errorKind", "membershiptype"]
    });
    selfSummaryUnexpectedToolCalls = createCounter("self_summary.unexpected_tool_calls", {
      description: "Count of unexpected tool calls detected in self-summary response",
      labelNames: ["membershiptype"]
    });
    SelfSummarizer = class {
      constructor(promptSession, stateHandler, interactionListener, tools, extraT, modelId, retryOptions, enableTranscriptEnrichment, promptVariant, deliveryTail) {
        this.promptSession = promptSession;
        this.stateHandler = stateHandler;
        this.interactionListener = interactionListener;
        this.tools = tools;
        this.extraT = extraT;
        this.modelId = modelId;
        this.deliveryTail = deliveryTail;
        this.retryOptions = retryOptions ?? {};
        this.enableTranscriptEnrichment = enableTranscriptEnrichment ?? false;
        this.summarizationPrompt = selfSummarizationPromptForVariant(promptVariant);
      }
      getModelId() {
        return this.modelId;
      }
      getMetricsModelLabel() {
        return this.modelId;
      }
      partitionMessages(messages, options2) {
        if (messages.length < 3) {
          throw new Error(`Self-summary requires at least 3 messages, got ${messages.length}`);
        }
        const {
          systemMessage,
          userInfoMessage,
          messagesForSummarization
        } = prepareMessagesForCompaction(messages);
        if (!systemMessage || systemMessage.role !== "system") {
          throw new Error("Expected system message in conversation");
        }
        const lastUserQuery2 = messages[findLastUserMessageIndex2(messages)];
        const skillBlocks = collectAllSkillBlocks(messagesForSummarization);
        return {
          systemMessage,
          userInfoMessage,
          messagesToSummarize: messagesForSummarization,
          preservedTailMessages: lastUserQuery2 ? [lastUserQuery2] : [],
          trailingMessages: selectSelfSummaryDeliveryTail(messages, options2, this.deliveryTail),
          skillBlocks
        };
      }
      async generateSummary(ctx, partitioned, _options) {
        if (!partitioned.systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        const privacySource = partitioned.preservedTailMessages[0] ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        const summarizationInputMessages = [partitioned.systemMessage, ...(partitioned.userInfoMessage ? [partitioned.userInfoMessage] : []), ...partitioned.messagesToSummarize, {
          _privacyMode: privacySource._privacyMode,
          role: "user",
          content: safeString(this.summarizationPrompt),
          providerOptions: SUMMARIZATION_CURSOR_PROVIDER_OPTIONS
        }];
        const unredact = m2 => fromRedactedCoreMessage(m2, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        const {
          assistantMessage
        } = await executeSelfSummaryWithRetry(ctx, this.promptSession, this.stateHandler, this.interactionListener, summarizationInputMessages.map(unredact), this.tools, this.extraT, {
          preservedPrefixMessageCount: 1 + (partitioned.userInfoMessage !== void 0 ? 1 : 0),
          ...this.retryOptions
        });
        const summaryText = extractTextContent(toRedactedCoreMessage(assistantMessage, this.stateHandler.getPrivacyMode())).unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        return {
          text: summaryText
        };
      }
      buildSummaryMessage(rawSummary, partitioned, enrichments) {
        const totalSummariesAfter = this.stateHandler.selfSummaryCount + 1;
        const durableBlocks = renderDurableBlocks("self-summary", enrichments, {
          includeTranscript: this.enableTranscriptEnrichment
        });
        const wrappedContent = `${prependDurableBlocks("self-summary", durableBlocks)}

Your conversation was summarized due to context constraints. Here is the summary of the conversation so far:

<summary_content>
${rawSummary.text}
</summary_content>${appendDurableBlocks("self-summary", durableBlocks)}

Total summaries generated so far for this user query: ${totalSummariesAfter}

If the task is complete, respond to the user. Otherwise, continue working on the task.`;
        const lastUserQuery2 = partitioned.preservedTailMessages[0];
        const privacySource = lastUserQuery2 ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        const summaryPrivacyMode = privacySource._privacyMode ?? this.stateHandler.getPrivacyMode();
        return {
          message: toRedactedCoreMessage({
            role: "user",
            content: wrappedContent,
            providerOptions: {
              cursor: {
                isSummary: true
              }
            }
          }, summaryPrivacyMode),
          summaryTextLength: wrappedContent.length
        };
      }
      assembleFinalMessages(partitioned, summaryMessage) {
        if (!partitioned.systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        return [partitioned.systemMessage, ...(partitioned.userInfoMessage ? [partitioned.userInfoMessage] : []), ...partitioned.preservedTailMessages, summaryMessage];
      }
      async summarize(ctx, messages, options2) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource13(env_3, createSpan(ctx.withName("SelfSummarizer.summarize")), false);
          const innerCtx = spanCtxt.ctx;
          const startTime = performance.now();
          logger31.info(innerCtx, "[self-summary] SelfSummarizer.summarize starting", {
            summarization: {
              messageCount: messages.length,
              modelId: this.modelId
            }
          });
          try {
            const pipelineResult = await runSummarizationPipeline(this, innerCtx, messages, options2);
            const summaryCodeString = createRedactedString(pipelineResult.rawSummary.text, DataClassification.CODE, "summary", this.stateHandler.getPrivacyMode());
            logger31.info(innerCtx, "[self-summary] SelfSummarizer.summarize completed", {
              summarization: {
                summaryTextLength: pipelineResult.rawSummary.text.length,
                fullReplacementMessagesCount: pipelineResult.fullReplacementMessages.length,
                messagesActuallySummarizedCount: pipelineResult.messagesActuallySummarized.length
              }
            });
            return {
              ...pipelineResult,
              summary: {
                summary: summaryCodeString
              },
              onPersisted: () => {
                this.stateHandler.incrementSelfSummaryCount();
              }
            };
          } finally {
            selfSummaryTimeTakenMs.histogram(innerCtx, performance.now() - startTime, getMembershipTypeMetricTagsFromContext(innerCtx));
          }
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources13(env_3);
        }
      }
    };
  }
});
var __addDisposableResource14, __disposeResources14, logger32, MODE_LABELS, compactionInputTokens, compactionOutputTokens, compactionCacheReadTokens, compactionCacheWriteTokens, compactionTimeTakenMs, compactionStatus, AnthropicCompactionHandler;
var init_anthropic_compaction_handler = __esm({
  "../agent/dist/self-summary/anthropic-compaction-handler.js"() {
    "use strict";

    init_dist19();
    init_dist();
    init_dist4();
    init_dist12();
    init_constants4();
    init_self_summary();
    init_self_summary_handler();
    __addDisposableResource14 = function (env, value, async) {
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
    __disposeResources14 = (function (SuppressedError2) {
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
    logger32 = createLogger("@anysphere/agent");
    MODE_LABELS = {
      mode: "explicit"
    };
    compactionInputTokens = createHistogram("anthropic_compaction.input_token", {
      description: "Input tokens consumed during Anthropic compaction",
      labelNames: ["mode"]
    });
    compactionOutputTokens = createHistogram("anthropic_compaction.output_token", {
      description: "Output tokens generated during Anthropic compaction",
      labelNames: ["mode"]
    });
    compactionCacheReadTokens = createHistogram("anthropic_compaction.cache_read_token", {
      description: "Cache read tokens during Anthropic compaction",
      labelNames: ["mode"]
    });
    compactionCacheWriteTokens = createHistogram("anthropic_compaction.cache_write_token", {
      description: "Cache write tokens during Anthropic compaction",
      labelNames: ["mode"]
    });
    compactionTimeTakenMs = createHistogram("anthropic_compaction.time_taken_ms", {
      description: "Time taken for Anthropic compaction in milliseconds",
      labelNames: ["mode"]
    });
    compactionStatus = createCounter("anthropic_compaction.status", {
      description: "Count of Anthropic compaction attempts and their outcomes",
      labelNames: ["outcome", "errorKind", "mode"]
    });
    AnthropicCompactionHandler = class {
      constructor(promptSession, stateHandler, interactionListener, tools, extraT, modelId, options2 = {}) {
        this.promptSession = promptSession;
        this.stateHandler = stateHandler;
        this.interactionListener = interactionListener;
        this.tools = tools;
        this.extraT = extraT;
        this.modelId = modelId;
        const {
          deliveryTail,
          promptVariant,
          ...retryOptions
        } = options2;
        this.retryOptions = retryOptions;
        this.deliveryTail = deliveryTail;
        this.compactionPrompt = claudeCodeCompactionPromptForVariant(promptVariant);
      }
      getModelId() {
        return this.modelId;
      }
      getMetricsModelLabel() {
        return this.modelId;
      }
      partitionMessages(messages, options2) {
        const {
          systemMessage,
          userInfoMessage,
          messagesForSummarization
        } = prepareMessagesForCompaction(messages);
        const skillBlocks = collectAllSkillBlocks(messagesForSummarization);
        return {
          systemMessage,
          userInfoMessage,
          messagesToSummarize: messagesForSummarization,
          preservedTailMessages: [],
          trailingMessages: selectSelfSummaryDeliveryTail(messages, options2, this.deliveryTail),
          skillBlocks
        };
      }
      async generateSummary(ctx, partitioned, _options) {
        if (!partitioned.systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        const privacySource = partitioned.preservedTailMessages[0] ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        logger32.info(ctx, "[anthropic-compaction] generating summary via explicit user prompt");
        const compactInputMessages = [partitioned.systemMessage, ...(partitioned.userInfoMessage ? [partitioned.userInfoMessage] : []), ...partitioned.messagesToSummarize, {
          _privacyMode: privacySource._privacyMode,
          role: "user",
          content: safeString(this.compactionPrompt),
          providerOptions: SUMMARIZATION_CURSOR_PROVIDER_OPTIONS
        }];
        const unredact = m2 => fromRedactedCoreMessage(m2, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        const {
          assistantMessage,
          inputTokens,
          outputTokens,
          cacheReadTokens,
          cacheWriteTokens
        } = await executeSelfSummaryWithRetry(ctx, this.promptSession, this.stateHandler, this.interactionListener, compactInputMessages.map(unredact), this.tools, this.extraT, {
          preservedPrefixMessageCount: 1 + (partitioned.userInfoMessage !== void 0 ? 1 : 0),
          ...this.retryOptions
        });
        compactionInputTokens.histogram(ctx, inputTokens, MODE_LABELS);
        compactionOutputTokens.histogram(ctx, outputTokens, MODE_LABELS);
        compactionCacheReadTokens.histogram(ctx, cacheReadTokens, MODE_LABELS);
        compactionCacheWriteTokens.histogram(ctx, cacheWriteTokens, MODE_LABELS);
        const summaryText = extractTextContent(toRedactedCoreMessage(assistantMessage, this.stateHandler.getPrivacyMode())).unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        let candidate = summaryText.trim();
        if (candidate.startsWith("<analysis>")) {
          const leadingAnalysisClose = candidate.indexOf("</analysis>");
          if (leadingAnalysisClose !== -1) {
            candidate = candidate.slice(leadingAnalysisClose + "</analysis>".length);
          }
        }
        if (candidate.trimEnd().endsWith("</analysis>")) {
          const trailingAnalysisOpen = candidate.lastIndexOf("<analysis>");
          if (trailingAnalysisOpen !== -1 && candidate.lastIndexOf("</summary>", trailingAnalysisOpen) !== -1) {
            candidate = candidate.slice(0, trailingAnalysisOpen);
          }
        }
        const openTagIndex = candidate.indexOf("<summary>");
        const closeTagIndex = candidate.lastIndexOf("</summary>");
        const extractedSummaryBody = openTagIndex !== -1 && closeTagIndex > openTagIndex ? candidate.slice(openTagIndex + "<summary>".length, closeTagIndex).trim() : candidate.trim() || summaryText;
        return {
          text: extractedSummaryBody,
          inputTokens,
          outputTokens
        };
      }
      buildSummaryMessage(rawSummary, partitioned, enrichments) {
        const durableBlocks = renderDurableBlocks("anthropic-compaction", enrichments);
        const wrappedContent = `${prependDurableBlocks("anthropic-compaction", durableBlocks)}

<summary>
${rawSummary.text}
</summary>${appendDurableBlocks("anthropic-compaction", durableBlocks)}`;
        const lastUserQuery2 = partitioned.preservedTailMessages[0];
        const privacySource = lastUserQuery2 ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        const summaryPrivacyMode = privacySource._privacyMode ?? this.stateHandler.getPrivacyMode();
        return {
          message: toRedactedCoreMessage({
            role: "user",
            content: wrappedContent,
            providerOptions: {
              cursor: {
                isSummary: true
              }
            }
          }, summaryPrivacyMode),
          summaryTextLength: wrappedContent.length
        };
      }
      assembleFinalMessages(partitioned, summaryMessage) {
        if (!partitioned.systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        return [partitioned.systemMessage, ...(partitioned.userInfoMessage ? [partitioned.userInfoMessage] : []), summaryMessage];
      }
      async summarize(ctx, messages, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource14(env_1, createSpan(ctx.withName("AnthropicCompactionHandler.summarize")), false);
          const innerCtx = spanCtxt.ctx;
          const startTime = performance.now();
          logger32.info(innerCtx, "[anthropic-compaction] summarize starting", {
            messageCount: messages.length,
            modelId: this.modelId
          });
          try {
            const pipelineResult = await runSummarizationPipeline(this, innerCtx, messages, options2);
            const summaryCodeString = createRedactedString(pipelineResult.rawSummary.text, DataClassification.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
            logger32.info(innerCtx, "[anthropic-compaction] summarize completed", {
              summaryTextLength: pipelineResult.rawSummary.text.length,
              fullReplacementMessagesCount: pipelineResult.fullReplacementMessages.length,
              messagesActuallySummarizedCount: pipelineResult.messagesActuallySummarized.length
            });
            compactionStatus.increment(innerCtx, 1, {
              outcome: "success",
              errorKind: "Ok",
              ...MODE_LABELS
            });
            return {
              ...pipelineResult,
              summary: {
                summary: summaryCodeString
              },
              onPersisted: () => {
                this.stateHandler.incrementSelfSummaryCount();
              }
            };
          } catch (error3) {
            const errorKind = getRetryDirective(error3, {
              transientRetryDelayMs: 0
            }).errorType;
            compactionStatus.increment(innerCtx, 1, {
              outcome: "failed",
              errorKind,
              ...MODE_LABELS
            });
            throw error3;
          } finally {
            compactionTimeTakenMs.histogram(innerCtx, performance.now() - startTime, MODE_LABELS);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources14(env_1);
        }
      }
    };
  }
});
function jsx(type2, props, ...children) {
  const normalizedProps = props || {};
  const allChildren = normalizedProps.children ? Array.isArray(normalizedProps.children) ? normalizedProps.children : [normalizedProps.children] : children;
  const filteredChildren = allChildren.filter(child => child != null && typeof child !== "boolean" && child !== "");
  return {
    type: type2,
    props: {
      ...normalizedProps,
      children: filteredChildren.length > 0 ? filteredChildren : void 0
    },
    children: filteredChildren.length > 0 ? filteredChildren : void 0
  };
}
function Fragment(props) {
  return jsx("Fragment", props);
}
function jsxs(type2, props) {
  return jsx(type2, props);
}
var init_jsx_runtime = __esm({
  "../prompt-jsx/dist/jsx-runtime.js"() {
    "use strict";
  }
});
var System, User, Assistant, Tool, Conversation, builtinComponents;
var init_components = __esm({
  "../prompt-jsx/dist/components.js"() {
    "use strict";

    init_jsx_runtime();
    System = props => {
      return jsx("System", props);
    };
    User = props => {
      return jsx("User", props);
    };
    Assistant = props => {
      return jsx("Assistant", props);
    };
    Tool = props => {
      return jsx("Tool", props);
    };
    Conversation = props => {
      return jsx(Fragment, props);
    };
    builtinComponents = {
      System,
      User,
      Assistant,
      Tool,
      Conversation,
      Fragment
    };
  }
});
function renderContent(element, options2) {
  const context2 = new RenderContext(options2 || {});
  return context2.renderContent(element);
}
var RenderContext;