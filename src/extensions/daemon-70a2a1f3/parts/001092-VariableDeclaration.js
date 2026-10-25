var init_openai_compaction_handler = __esm({
  "../agent/dist/self-summary/openai-compaction-handler.js"() {
    "use strict";

    init_dist19();
    init_dist();
    init_dist4();
    init_dist12();
    init_background_task_completion_action_handler();
    init_user_turn_text();
    init_self_summary();
    init_self_summary_handler();
    __addDisposableResource64 = function (env, value, async) {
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
    __disposeResources64 = (function (SuppressedError2) {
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
    logger75 = createLogger("@anysphere/agent");
    compactionInputTokens2 = createHistogram("openai_compaction.input_token", {
      description: "Input tokens consumed during OpenAI compaction"
    });
    compactionOutputTokens2 = createHistogram("openai_compaction.output_token", {
      description: "Output tokens generated during OpenAI compaction"
    });
    compactionCacheReadTokens2 = createHistogram("openai_compaction.cache_read_token", {
      description: "Cache read tokens during OpenAI compaction"
    });
    compactionCacheWriteTokens2 = createHistogram("openai_compaction.cache_write_token", {
      description: "Cache write tokens during OpenAI compaction"
    });
    compactionTimeTakenMs2 = createHistogram("openai_compaction.time_taken_ms", {
      description: "Time taken for OpenAI compaction in milliseconds"
    });
    compactionStatus2 = createCounter("openai_compaction.status", {
      description: "Count of OpenAI compaction attempts and their outcomes",
      labelNames: ["outcome", "errorKind"]
    });
    OPENAI_COMPACTION_PROMPT = `You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.

Include:
- Current progress and key decisions made
- Important context, constraints, or user preferences
- What remains to be done (clear next steps)
- Any critical data, examples, or references needed to continue

Be concise, structured, and focused on helping the next LLM seamlessly continue the work.
Do not make any tool calls.`;
    GENERALIZED_OPENAI_COMPACTION_PROMPT = `You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.

Include:
- Current progress and key decisions made, and their reasons
- Important context, and especially the user's corrections, constraints and preferences
- Names of relevant skills that were followed
- What remains to be done (clear next steps)
- Any critical data, examples, or references needed to continue

Be concise, structured, and focused on helping the next LLM seamlessly continue the work.
Do not make any tool calls.`;
    SUMMARY_PREFIX = "Another language model started to solve this problem and produced a summary of its thinking process. The workspace and transcript reflects changes made by the previous model \u2014 use your tools to inspect the current state of files, terminals, and other resources. Build on the work that has already been done and avoid duplicating work. Here is the summary produced by the other language model, use the information in this summary to assist with your own analysis:";
    APPROX_CHARS_PER_TOKEN = 4;
    COMPACT_USER_MESSAGE_MAX_TOKENS = 1e4;
    OpenAICompactionHandler = class {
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
        this.compactionPrompt = openAiCompactionPromptForVariant(promptVariant);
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
        const preservedTailMessages = collectBudgetedUserMessages(messagesForSummarization, COMPACT_USER_MESSAGE_MAX_TOKENS);
        return {
          systemMessage,
          userInfoMessage,
          messagesToSummarize: messagesForSummarization,
          preservedTailMessages,
          trailingMessages: selectSelfSummaryDeliveryTail(messages, options2, this.deliveryTail),
          skillBlocks
        };
      }
      async generateSummary(ctx, partitioned, _options) {
        if (!partitioned.systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        const privacySource = partitioned.preservedTailMessages.at(-1) ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        logger75.info(ctx, "[openai-compaction] generating summary via compaction prompt", {
          preservedUserMessageCount: partitioned.preservedTailMessages.length
        });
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
        compactionInputTokens2.histogram(ctx, inputTokens);
        compactionOutputTokens2.histogram(ctx, outputTokens);
        compactionCacheReadTokens2.histogram(ctx, cacheReadTokens);
        compactionCacheWriteTokens2.histogram(ctx, cacheWriteTokens);
        const summaryText = extractTextContent(toRedactedCoreMessage(assistantMessage, this.stateHandler.getPrivacyMode())).unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        return {
          text: summaryText,
          inputTokens,
          outputTokens
        };
      }
      buildSummaryMessage(rawSummary, partitioned, enrichments) {
        const durableBlocks = renderDurableBlocks("openai-compaction", enrichments);
        const wrappedContent = `${prependDurableBlocks("openai-compaction", durableBlocks)}${appendDurableBlocks("openai-compaction", durableBlocks)}

${SUMMARY_PREFIX}
${rawSummary.text}`;
        const lastUserQuery2 = partitioned.preservedTailMessages.at(-1);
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
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource64(env_1, createSpan(ctx.withName("OpenAICompactionHandler.summarize")), false);
          const innerCtx = spanCtxt.ctx;
          const startTime = performance.now();
          logger75.info(innerCtx, "[openai-compaction] summarize starting", {
            messageCount: messages.length,
            modelId: this.modelId
          });
          try {
            const pipelineResult = await runSummarizationPipeline(this, innerCtx, messages, options2);
            const summaryCodeString = createRedactedString(pipelineResult.rawSummary.text, DataClassification.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
            logger75.info(innerCtx, "[openai-compaction] summarize completed", {
              summaryTextLength: pipelineResult.rawSummary.text.length,
              fullReplacementMessagesCount: pipelineResult.fullReplacementMessages.length,
              messagesActuallySummarizedCount: pipelineResult.messagesActuallySummarized.length
            });
            compactionStatus2.increment(innerCtx, 1, {
              outcome: "success",
              errorKind: "Ok"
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
            compactionStatus2.increment(innerCtx, 1, {
              outcome: "failed",
              errorKind
            });
            throw error3;
          } finally {
            compactionTimeTakenMs2.histogram(innerCtx, performance.now() - startTime);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources64(env_1);
        }
      }
    };
  }
});
function xaiCompactionPromptForVariant(variant) {
  const summarizePrompt = variant === "generalized" ? GENERALIZED_XAI_COMPACTION_SUMMARIZE_PROMPT : XAI_COMPACTION_SUMMARIZE_PROMPT;
  return `${XAI_COMPACTION_SYSTEM_PROMPT}

${summarizePrompt}`;
}
function extractUserQueryText(text4) {
  const start = text4.lastIndexOf("<user_query>");
  if (start === -1) {
    return void 0;
  }
  const contentStart = start + "<user_query>".length;
  const end = text4.indexOf("</user_query>", contentStart);
  return (end === -1 ? text4.slice(contentStart) : text4.slice(contentStart, end)).trim();
}
function isSyntheticUserQuery(queryText) {
  return SYNTHETIC_ACKNOWLEDGEMENT_USER_QUERY_PREFIXES.some(prefix => queryText.startsWith(prefix));
}
var XAI_COMPACTION_SYSTEM_PROMPT, XAI_COMPACTION_SUMMARIZE_PROMPT, GENERALIZED_XAI_COMPACTION_SUMMARIZE_PROMPT, buildContinuePrompt, XaiCompactionHandler;
var init_xai_compaction_handler = __esm({
  "../agent/dist/self-summary/xai-compaction-handler.js"() {
    "use strict";

    init_dist19();
    init_dist12();
    init_background_task_completion_action_handler();
    init_compaction_segment_writer();
    init_self_summary();
    init_self_summary_handler();
    XAI_COMPACTION_SYSTEM_PROMPT = "You are a conversation compactor. Your job is to read the full execution history of an AI coding agent and produce a detailed summary that captures everything needed to continue the work seamlessly. You have NO tools available \u2014 respond with text only.";
    XAI_COMPACTION_SUMMARIZE_PROMPT = `Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue \u2014 the user's explicit requests, your most recent actions, key technical details, file paths, commands, configuration, and architectural decisions \u2014 but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.

CRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a "This session is being continued" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.

Think through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write "None" in that case):

1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and any constraints, scope boundaries, or stated preferences.
2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.
3. Files and Code Sections: Every file examined, created, or modified. For each, give the full path, why it matters, and the relevant code \u2014 include full snippets of any code you wrote or changed (with the most recent edits in full), not just descriptions.
4. Errors and Fixes: Every error, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.
5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.
6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself \u2014 it is a system-generated compaction prompt, not a real user message.
7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.
8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent file names, code, commands, and state. Be specific enough that work can resume mid-stream.
9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal \u2014 otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.

IMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.

If the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only.`;
    GENERALIZED_XAI_COMPACTION_SUMMARIZE_PROMPT = `Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue \u2014 the user's explicit requests and especially corrections, constraints and preferences, your most recent actions, key decisions and their reasons, names of relevant skills that were followed, key technical details, files/artifacts and specifics, commands, and configuration \u2014 but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.

CRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a "This session is being continued" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.

Think through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write "None" in that case):

1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and especially any corrections, constraints, scope boundaries, or stated preferences.
2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.
3. Files and Artifacts: Every file or artifact examined, created, or modified. For each, give the full path, why it matters, and the relevant specifics \u2014 include full snippets of anything you wrote or changed (with the most recent edits in full), not just descriptions.
4. Issues and Fixes: Every issue, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.
5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.
6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself \u2014 it is a system-generated compaction prompt, not a real user message.
7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.
8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent files/artifacts, specifics, commands, and state. Be specific enough that work can resume mid-stream.
9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal \u2014 otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.

IMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.

If the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only.`;
    buildContinuePrompt = summary => `<conversation_summary>
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

${summary}
</conversation_summary>
Continue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.`;
    XaiCompactionHandler = class extends SelfSummarizer {
      constructor(promptSession, stateHandler, interactionListener, tools, extraT, modelId, options2 = {}) {
        const {
          enableTranscriptEnrichment = false,
          deliveryTail,
          promptVariant,
          ...retryOptions
        } = options2;
        super(promptSession, stateHandler, interactionListener, tools, extraT, modelId, retryOptions, enableTranscriptEnrichment, void 0, deliveryTail);
        this.carrierSegmentDirs = new WeakMap();
        this.compactionPrompt = xaiCompactionPromptForVariant(promptVariant);
      }
      async summarize(ctx, messages, options2) {
        const result = await super.summarize(ctx, messages, options2);
        const compactionSegmentsDir2 = this.carrierSegmentDirs.get(result.rawSummary);
        return compactionSegmentsDir2 === void 0 ? result : {
          ...result,
          compactionSegmentsDir: compactionSegmentsDir2
        };
      }
      partitionMessages(messages, options2) {
        const {
          systemMessage,
          userInfoMessage,
          messagesForSummarization
        } = prepareMessagesForCompaction(messages);
        if (!systemMessage) {
          throw new Error("Expected system message in conversation");
        }
        const nonSummaryUserMessages = messagesForSummarization.filter(message => message.role === "user" && message.providerOptions?.cursor?.isSummary !== true);
        const lastRealUserMessage = [...nonSummaryUserMessages].reverse().find(message => {
          if (isAgentMessageTurnMessage(message)) {
            return true;
          }
          const text4 = extractTextContent(message).unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
          if (isConsolidatedWakeText(text4)) {
            return false;
          }
          const queryText = extractUserQueryText(text4);
          return queryText !== void 0 && !isSyntheticUserQuery(queryText);
        });
        return {
          systemMessage,
          userInfoMessage,
          messagesToSummarize: messagesForSummarization,
          preservedTailMessages: lastRealUserMessage !== void 0 ? [lastRealUserMessage] : [],
          trailingMessages: selectSelfSummaryDeliveryTail(messages, options2, this.deliveryTail),
          skillBlocks: collectAllSkillBlocks(messagesForSummarization)
        };
      }
      async generateSummary(ctx, partitioned, _options) {
        const privacySource = partitioned.preservedTailMessages[0] ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        if (privacySource === void 0) {
          throw new Error("Expected compaction context");
        }
        if (partitioned.systemMessage === void 0) {
          throw new Error("Expected system message in conversation");
        }
        const inputMessages = [partitioned.systemMessage, ...(partitioned.userInfoMessage ? [partitioned.userInfoMessage] : []), ...partitioned.messagesToSummarize, {
          _privacyMode: privacySource._privacyMode,
          role: "user",
          content: safeString(this.compactionPrompt),
          providerOptions: SUMMARIZATION_CURSOR_PROVIDER_OPTIONS
        }];
        const unredact = message => fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        const {
          assistantMessage,
          inputTokens,
          outputTokens
        } = await executeSelfSummaryWithRetry(ctx, this.promptSession, this.stateHandler, this.interactionListener, inputMessages.map(unredact), this.tools, this.extraT, {
          preservedPrefixMessageCount: 1 + (partitioned.userInfoMessage !== void 0 ? 1 : 0),
          ...this.retryOptions
        });
        const text4 = extractTextContent(toRedactedCoreMessage(assistantMessage, this.stateHandler.getPrivacyMode())).unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        return {
          text: text4,
          inputTokens,
          outputTokens
        };
      }
      buildSummaryMessage(rawSummary, partitioned, enrichments) {
        const segmentsDir = enrichments.agentTranscriptsFolder && enrichments.conversationId ? compactionSegmentsDir({
          agentTranscriptsFolder: enrichments.agentTranscriptsFolder,
          conversationId: enrichments.conversationId,
          subagentId: enrichments.subagentId
        }) : void 0;
        if (segmentsDir !== void 0) {
          this.carrierSegmentDirs.set(rawSummary, segmentsDir);
        }
        const durableBlocks = renderDurableBlocks("xai-compaction", enrichments, {
          includeTranscript: segmentsDir === void 0 && this.enableTranscriptEnrichment
        });
        const summary = rawSummary.text + (segmentsDir === void 0 ? "" : formatCompactionSegmentsHint(segmentsDir)) + appendDurableBlocks("xai-compaction", durableBlocks);
        const content = buildContinuePrompt(summary);
        const privacySource = partitioned.preservedTailMessages[0] ?? partitioned.userInfoMessage ?? partitioned.systemMessage;
        if (privacySource === void 0) {
          throw new Error("Expected compaction context");
        }
        return {
          message: toRedactedCoreMessage({
            role: "user",
            content,
            providerOptions: {
              cursor: {
                isSummary: true
              }
            }
          }, privacySource._privacyMode),
          summaryTextLength: content.length
        };
      }
    };
  }
});
function createSideReadCache(read, failures) {
  const values = new WeakMap();
  const reading = new WeakSet();
  const failed = new WeakSet();
  const fail2 = (key, error3) => {
    const permanent = failures.isPermanent(error3);
    if (permanent) {
      failed.add(key);
    }
    failures.onFailed(error3, !permanent);
  };
  return key => {
    if (values.has(key)) {
      return values.get(key);
    }
    if (reading.has(key) || failed.has(key)) {
      return void 0;
    }
    let result;
    try {
      result = read(key);
    } catch (error3) {
      fail2(key, error3);
      return void 0;
    }
    if (!(result instanceof Promise)) {
      values.set(key, result);
      return result;
    }
    reading.add(key);
    result.then(value => {
      reading.delete(key);
      values.set(key, value);
    }, error3 => {
      reading.delete(key);
      fail2(key, error3);
    });
    return void 0;
  };
}
function createSummarizedMessageCountGetter(archives, countOf) {
  return () => {
    let total = 0;
    let resolved = true;
    for (const archive of archives()) {
      const count2 = countOf(archive);
      if (count2 === void 0) {
        resolved = false;
      } else {
        total += count2;
      }
    }
    return resolved ? total : void 0;
  };
}
var init_conversation_message_inputs = __esm({
  "../agent/dist/utils/conversation-message-inputs.js"() {
    "use strict";
  }
});
var import_node_crypto33, __addDisposableResource65, __disposeResources65, logger76, AsyncAskQuestionCompletionActionHandler;