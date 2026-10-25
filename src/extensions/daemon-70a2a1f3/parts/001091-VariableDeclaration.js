var init_background_task_completion_action_handler = __esm({
  "../agent/dist/actions/background-task-completion-action-handler.js"() {
    "use strict";

    init_jsx_runtime();
    import_node_crypto32 = require("node:crypto");
    init_dist7();
    init_dist2();
    init_dist();
    init_dist22();
    init_agent_pb();
    init_selected_context_pb();
    init_subagents_pb();
    init_dist23();
    init_dist12();
    init_state();
    init_file_operation_lock_manager();
    init_background_shell_lifecycle();
    init_agent_config();
    init_mcp_meta_tool();
    init_meta_parent_completion_protocol();
    init_project_conversation2();
    init_prompt_xml_escape();
    init_request_context4();
    init_meta_agent_notes();
    init_reactivate_paused_goal();
    init_abstract_user_message_action_handler();
    __addDisposableResource63 = function (env, value, async) {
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
    __disposeResources63 = (function (SuppressedError2) {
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
    logger74 = createLogger("@anysphere/agent");
    SUBAGENT_NOTIFICATION_VISIBLE_SUMMARY_LEAD = "The beginning of the above subagent result is already visible to the user.";
    HISTORICAL_VISIBLE_FINISHED_TURN_LEADS = ["A worker finished its turn, and the beginning of its result is already visible to the user, so don't repeat it unless asked.", "Workers finished their turns, and the beginning of each result is already visible to the user, so don't repeat them unless asked."];
    SUBAGENT_NOTIFICATION_HIDDEN_SUMMARY_LEAD = "Perform any necessary follow-up actions in response to the subagent completion above.";
    SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_HIDDEN_SUMMARY_BASE = SUBAGENT_NOTIFICATION_HIDDEN_SUMMARY_LEAD + " If no follow-up work is needed, no further action is required.";
    SUBAGENT_NOTIFICATION_ABORTED_INSTRUCTION = " A status of `aborted` means the subagent's turn was deliberately stopped (for example, the user pressed stop); treat the stop as intentional, not as a failure or accidental interruption, and do not resume, restart, re-dispatch, or send new instructions to it unless the user explicitly asks you to.";
    SUBAGENT_NOTIFICATION_NAMED_LINK_INSTRUCTION = " If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`.";
    SUBAGENT_NOTIFICATION_CLOUD_VIEW_LINK_INSTRUCTION = " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A \u2212D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.";
    SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX = " Don't repeat the same confirmation every time.";
    MIXED_WORKER_MESSAGE_INSTRUCTION = " Entries marked `reason: worker_message` are mid-turn messages from workers whose turns may still be running \u2014 they are NOT completions; do not treat those workers as finished, and take any coordination action their messages call for.";
    WORKER_MESSAGE_LEAD = "A worker agent sent you a message mid-turn.";
    WORKER_MESSAGE_ACKNOWLEDGEMENT_USER_QUERY_BASE = WORKER_MESSAGE_LEAD + " The worker's turn may still be running \u2014 do NOT treat this as the worker finishing. Take any coordination action the message calls for (reply via SendToAgent if the worker needs input). If no action is needed, no further response is required.";
    MIXED_WORKER_NEEDS_ATTENTION_INSTRUCTION = " Entries marked `reason: worker_needs_attention` are workers paused waiting for the user to respond \u2014 they are NOT completions; tell the user which worker is blocked and what it is waiting on, and do not answer on the user's behalf.";
    WORKER_NEEDS_ATTENTION_LEAD = "A worker agent is paused waiting for the user to respond.";
    WORKER_NEEDS_ATTENTION_ACKNOWLEDGEMENT_USER_QUERY_BASE = WORKER_NEEDS_ATTENTION_LEAD + " Its turn is paused, not finished \u2014 do NOT treat this as the worker completing. Tell the user which worker is blocked and what it is waiting on (the notification detail has the question or authentication request), so they can respond to the worker directly. Do NOT answer the question or approve the authentication yourself, do NOT reply via SendToAgent on the user's behalf, and do NOT start polling the worker. The user may have already responded \u2014 the worker resumes on its own once they do, so simply inform the user and end your turn if nothing else is pending.";
    USER_DRIVEN_INTERACTIVE_CHILD_LEAD = "The user is actively driving this Project child.";
    USER_DRIVEN_INTERACTIVE_CHILD_ACKNOWLEDGEMENT_USER_QUERY_BASE = USER_DRIVEN_INTERACTIVE_CHILD_LEAD + " Record the completion for coordination, but do not message the user or take over the child thread. If no coordinator bookkeeping is required, end without further action.";
    SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_BASE = "Briefly inform the user about the task result and perform any follow-up actions (if needed).";
    SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY = `<user_query>${SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_BASE}</user_query>`;
    COMPOSER_SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY = `<user_query>${SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_BASE} If there's no follow-ups needed, don't explicitly say that.</user_query>`;
    CONSOLIDATED_WAKE_KINDS = ["worker_message", "user_driven_message", "user_driven_completion", "needs_attention", "reparented", "shell_finished", "shell_progress", "aborted", "error", "completion"];
    LINK_REPORTED_FILES = ", linking each file outside the Agent Store that it reports on its machine as `[file name](<agent_id>#file=<path>)` instead of writing out its path";
    SYNTHETIC_ACKNOWLEDGEMENT_USER_QUERY_PREFIXES = [SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_BASE, SUBAGENT_NOTIFICATION_VISIBLE_SUMMARY_LEAD, ...HISTORICAL_VISIBLE_FINISHED_TURN_LEADS, SUBAGENT_NOTIFICATION_HIDDEN_SUMMARY_LEAD, USER_DRIVEN_INTERACTIVE_CHILD_LEAD, WORKER_MESSAGE_LEAD, WORKER_NEEDS_ATTENTION_LEAD, ...consolidatedWakeLeads()];
    BackgroundTaskCompletionActionHandler = class extends AbstractUserMessageActionHandler {
      constructor() {
        super(...arguments);
        this.actionClass = "BackgroundTaskCompletionActionHandler";
        this.emptyResponseRetryAction = "ok_background_task_completion_action";
      }
      async prepareFollowupTurn(ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const completionAction = fromRedactedBackgroundTaskCompletionAction(action, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        await stateHandler.ensureSubagentStatesLoaded(ctx);
        for (const completion of completionAction.completions) {
          stateHandler.recordSubagentRunCompletion(completion);
          recordShellCompletionExit(ctx, completion);
        }
        const isMetaParentAgent = this.config.featureFlags?.glassMetaParentAgent === true;
        if (this.config.featureFlags?.disableBackgroundTaskFollowUp && !isMetaParentAgent) {
          logBackgroundTaskCompletionOutcome(ctx, "skipped_disabled", summarizeBackgroundTaskCompletions(completionAction.completions), {
            is_meta_parent: isMetaParentAgent,
            task_ids: collectBackgroundTaskCompletionIds(completionAction.completions)
          });
          return {
            kind: "skip",
            ctx,
            state: await stateHandler.computeNewStructure(ctx)
          };
        }
        const modelVisibleCompletions = completionAction.completions.filter(completion => !completion.recordOnly);
        if (modelVisibleCompletions.length === 0 && completionAction.completions.length > 0) {
          logBackgroundTaskCompletionOutcome(ctx, "skipped_record_only", summarizeBackgroundTaskCompletions(completionAction.completions), {
            is_meta_parent: isMetaParentAgent,
            task_ids: collectBackgroundTaskCompletionIds(completionAction.completions)
          });
          return {
            kind: "record_only",
            ctx,
            state: await stateHandler.computeNewStructure(ctx)
          };
        }
        const completions = this.config.featureFlags?.enableBackgroundTaskProgress ? modelVisibleCompletions : modelVisibleCompletions.filter(completion => !isShellOutputCompletion(completion));
        const summary = summarizeBackgroundTaskCompletions(completions);
        if (completions.length === 0) {
          logBackgroundTaskCompletionOutcome(ctx, "skipped_empty", summary, {
            is_meta_parent: isMetaParentAgent,
            task_ids: collectBackgroundTaskCompletionIds(completionAction.completions)
          });
          return {
            kind: "skip",
            ctx,
            state: await stateHandler.computeNewStructure(ctx)
          };
        }
        await reactivatePausedGoalForTurn(ctx, stateHandler, onStateUpdate);
        const lastTurnRef = stateHandler.turns.at(-1);
        let sourceUserMessage;
        if (lastTurnRef) {
          const lastTurn = await lastTurnRef.get(ctx);
          if (lastTurn instanceof AgentConversationTurnHandle) {
            sourceUserMessage = await lastTurn.userMessage.get(ctx);
          }
        }
        const {
          requestContext: unredactedRequestContext,
          provenance: requestContextProvenance
        } = await resolveRequestContext({
          parentCtx: ctx,
          maybeRequestContext: action.requestContext ? fromRedactedRequestContext(action.requestContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0,
          resources: this.resourceAccessor,
          options: buildRequestContextOptions(this.config)
        });
        const mergedMcpTools = this.mergeRequestContextTools(mcpTools, unredactedRequestContext.tools);
        const repositoryInfos = unredactedRequestContext.repositoryInfo;
        const followUpMode = stateHandler.mode ?? sourceUserMessage?.mode ?? AgentMode.AGENT;
        const enableAgentChatLinks = this.config.featureFlags?.enableAgentChatLinks !== false;
        const includeCloudSubagentViewLinks = this.config.agentType === AgentType.IDE || this.config.useLocalAgentPrompting === true;
        const formatOpts = {
          timeZone: unredactedRequestContext.env?.timeZone,
          mockNow: unredactedRequestContext.env?.devMockPromptTime?.toDate(),
          includeTimestamp: this.config.featureFlags?.userMessageTimestamps === true && !stateHandler.isDsv3(),
          parentModelInfo: this.config.modelInfo,
          enableAgentChatLinks,
          includeCloudSubagentViewLinks,
          workerFileLinks: enableAgentChatLinks && this.config.featureFlags?.projectCoordinatorWorkerFileLinks === true
        };
        if (!stateHandler.isRootProjectConversation) {
          stateHandler.isRootProjectConversation = (await resolveProjectConversationContext(ctx, stateHandler)).isRootProject;
        }
        const sendMessageEnabled = isProjectSendMessageEnabled(stateHandler);
        const consolidatedWake = !isMetaParentAgent && stateHandler.isRootProjectConversation;
        const acknowledgementQuery = consolidatedWake ? void 0 : getNotificationAcknowledgementUserQuery(completions, formatOpts);
        const batchSystemReminder = completionAction.systemReminder?.trim();
        const perCompletionMessages = completions.map((completion, index) => {
          const isLast = index === completions.length - 1;
          const body = isMetaParentAgent ? formatMetaParentBackgroundCompletionsBody([completion], formatOpts) : consolidatedWake ? formatConsolidatedWakeBody(completion, isLast ? completions : void 0, formatOpts) : formatBackgroundCompletionsBody([completion], formatOpts);
          const completionMessage = isLast && acknowledgementQuery !== void 0 ? `${body}
${acknowledgementQuery}` : body;
          const systemReminder = isLast && batchSystemReminder !== void 0 && batchSystemReminder !== "" ? batchSystemReminder : void 0;
          const messageId = (0, import_node_crypto32.randomUUID)();
          const incomingMessageIdTag = sendMessageEnabled ? renderIncomingMessageIdTag(messageId) : void 0;
          return {
            completionMessage,
            promptBody: incomingMessageIdTag === void 0 ? body : `${incomingMessageIdTag}
${body}`,
            promptAcknowledgementQuery: isLast ? acknowledgementQuery : void 0,
            systemReminder,
            completionMetadata: getBackgroundTaskCompletionMetadata([completion]),
            completionThreadId: getBackgroundTaskCompletionThreadId([completion], stateHandler),
            messageId
          };
        });
        logBackgroundTaskCompletionOutcome(ctx, "ran_followup", summary, {
          is_meta_parent: isMetaParentAgent,
          has_source_user_message: sourceUserMessage !== void 0,
          task_ids: collectBackgroundTaskCompletionIds(completions)
        });
        const notificationToolSet = this.config.toolsGenerator({
          resourceAccessor: this.resourceAccessor,
          stateHandler,
          agentSessionId: this.config.agentSessionId,
          mcpTools: mergedMcpTools,
          repositoryInfos,
          blobStore: stateHandler.getBlobStore(),
          mode: stateHandler.resolveStepMode({
            mode: followUpMode
          }),
          loggingContext: ctx,
          requestContext: unredactedRequestContext,
          fileOperationLockManager: new FileOperationLockManager(),
          smartModeClassifierMode: this.config.smartModeClassifierMode,
          smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
          autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
        });
        const prCodeTourToolName = notificationToolSet.getTool("GET_PR_CODE_TOUR")?.name;
        const dynamicToolTurnOptions = {
          ...getDynamicToolTurnSnapshot(notificationToolSet),
          ...(prCodeTourToolName !== void 0 ? {
            prCodeTourToolName
          } : {})
        };
        let latestTurn;
        for (const {
          completionMessage,
          promptBody,
          promptAcknowledgementQuery,
          systemReminder,
          completionMetadata,
          completionThreadId,
          messageId
        } of perCompletionMessages) {
          const syntheticUserMessage = new UserMessage({
            text: completionMessage,
            messageId,
            selectedContext: sourceUserMessage?.selectedContext ? fromRedactedSelectedContext(sourceUserMessage.selectedContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : new SelectedContext(),
            mode: followUpMode,
            isSimulatedMsg: true,
            simulatedMsgReason: SimulatedMsgReason.BACKGROUND_TASK_COMPLETION,
            ...(completionMetadata !== void 0 && {
              simulatedMessageMetadata: completionMetadata
            }),
            ...(systemReminder !== void 0 && {
              subagentSystemReminder: systemReminder
            })
          });
          ensureUserMessageTiming(syntheticUserMessage);
          if (completionThreadId !== void 0 && completionThreadId.length > 0) {
            syntheticUserMessage.threadId = completionThreadId;
          }
          await this.interactionListener.sendUpdate(ctx, toRedactedInteractionUpdate(Updates.userMessageAppended(syntheticUserMessage), stateHandler.getPrivacyMode()));
          const {
            turn,
            systemReminder: offloadReminder
          } = await stateHandler.createBackgroundTaskCompletionTurn(ctx, syntheticUserMessage, unredactedRequestContext, this.config, this.resourceAccessor, dynamicToolTurnOptions);
          latestTurn = turn;
          rootPromptExecutor.appendMessages(toRedactedCoreMessages([{
            role: "user",
            content: composeCompletionPromptMessage({
              promptBody,
              systemReminderBlocks: [...(systemReminder !== void 0 ? [`<system_reminder>
${systemReminder}
</system_reminder>`] : []), ...(offloadReminder !== void 0 ? [offloadReminder] : [])],
              acknowledgementQuery: promptAcknowledgementQuery
            })
          }], stateHandler.getPrivacyMode()));
        }
        if (latestTurn === void 0) {
          return {
            kind: "skip",
            ctx,
            state: await stateHandler.computeNewStructure(ctx)
          };
        }
        return {
          kind: "ready",
          ctx,
          latestTurn,
          mergedMcpTools,
          repositoryInfos,
          requestContext: unredactedRequestContext,
          requestContextProvenance
        };
      }
      async handle(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource63(env_1, createSpan(parentCtx.withName("handleBackgroundTaskCompletionAction")), false);
          const followup = await this.prepareFollowupTurn(span.ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate);
          if (followup.kind === "ready") {
            await this.runTurnLoop(followup.ctx, rootPromptExecutor, stateHandler, followup.latestTurn, this.config.toolsGenerator, followup.mergedMcpTools, followup.repositoryInfos, followup.requestContext, onStateUpdate);
          }
          return await stateHandler.computeNewStructure(followup.ctx);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources63(env_1);
        }
      }
      async handleSingleStep(ctx, action, _rootPromptExecutor, stateHandler, _mcpTools, _onStateUpdate) {
        const completionAction = fromRedactedBackgroundTaskCompletionAction(action, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
        await stateHandler.ensureSubagentStatesLoaded(ctx);
        for (const completion of completionAction.completions) {
          stateHandler.recordSubagentRunCompletion(completion);
          recordShellCompletionExit(ctx, completion);
        }
        return {
          state: await stateHandler.computeNewStructure(ctx),
          hasToolCall: false
        };
      }
      async handleModelStep(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource63(env_2, createSpan(parentCtx.withName("handleBackgroundTaskCompletionModelStep")), false);
          const followup = await this.prepareFollowupTurn(span.ctx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate);
          if (followup.kind === "record_only") {
            return {
              state: followup.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: [],
                stateOnlyStep: true
              }
            };
          }
          if (followup.kind === "skip") {
            return {
              state: followup.state,
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
          }
          const {
            toolCallDescriptors,
            splitStepData
          } = await this.runModelStep(followup.ctx, rootPromptExecutor, stateHandler, followup.latestTurn, this.config.toolsGenerator, followup.mergedMcpTools, followup.repositoryInfos, followup.requestContext, onStateUpdate);
          return {
            state: await stateHandler.computeNewStructure(followup.ctx),
            toolCallDescriptors,
            splitStepData: {
              ...splitStepData,
              requestContextProvenance: followup.requestContextProvenance
            }
          };
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources63(env_2);
        }
      }
    };
  }
});
function openAiCompactionPromptForVariant(variant) {
  return variant === "generalized" ? GENERALIZED_OPENAI_COMPACTION_PROMPT : OPENAI_COMPACTION_PROMPT;
}
function getMessageTextLength(message) {
  const content = message.content;
  if (isRedactedString(content)) {
    return content.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED).length;
  }
  if (Array.isArray(content)) {
    return content.reduce((acc, part) => {
      if (part.type === "text") {
        return acc + part.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED).length;
      }
      return acc;
    }, 0);
  }
  return 0;
}
function isSummaryMessage3(message) {
  return message.providerOptions?.cursor?.isSummary === true;
}
function isNonSummaryUserMessage(message) {
  return message.role === "user" && !isSummaryMessage3(message);
}
function extractTextContentForCompaction(message) {
  const content = message.content;
  if (isRedactedString(content)) {
    return content.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  }
  if (Array.isArray(content)) {
    return content.map(part => part.type === "text" ? part.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : "").join("");
  }
  return "";
}
function extractUserQuerySegments(messageText) {
  const userQueryMatches = messageText.match(/<user_query>[\s\S]*?<\/user_query>/g);
  if (userQueryMatches === null) {
    return void 0;
  }
  const retained = userQueryMatches.join("\n\n").trim();
  return retained.length > 0 ? retained : void 0;
}
function toCompactionUserMessage(message) {
  const text4 = extractTextContentForCompaction(message);
  if (isAgentMessageTurnMessage(message)) {
    return {
      ...message,
      content: safeString(agentMessageBlockOf(text4) ?? text4)
    };
  }
  if (isConsolidatedWakeText(text4)) {
    return void 0;
  }
  const retainedUserQueryText = extractUserQuerySegments(text4);
  if (retainedUserQueryText === void 0) {
    return void 0;
  }
  return {
    ...message,
    content: safeString(retainedUserQueryText)
  };
}
function collectBudgetedUserMessages(messages, maxTokens) {
  const userMessages = messages.filter(isNonSummaryUserMessage).map(toCompactionUserMessage).filter(message => message !== void 0);
  const selected = [];
  let remainingTokens = maxTokens;
  for (let i = userMessages.length - 1; i >= 0 && remainingTokens > 0; i--) {
    const msg = userMessages[i];
    const approxTokens = Math.ceil(getMessageTextLength(msg) / APPROX_CHARS_PER_TOKEN);
    if (approxTokens <= remainingTokens) {
      selected.push(msg);
      remainingTokens -= approxTokens;
    } else {
      break;
    }
  }
  selected.reverse();
  return selected;
}
var __addDisposableResource64, __disposeResources64, logger75, compactionInputTokens2, compactionOutputTokens2, compactionCacheReadTokens2, compactionCacheWriteTokens2, compactionTimeTakenMs2, compactionStatus2, OPENAI_COMPACTION_PROMPT, GENERALIZED_OPENAI_COMPACTION_PROMPT, SUMMARY_PREFIX, APPROX_CHARS_PER_TOKEN, COMPACT_USER_MESSAGE_MAX_TOKENS, OpenAICompactionHandler;