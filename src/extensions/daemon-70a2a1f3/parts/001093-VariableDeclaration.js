var init_async_ask_question_completion_action_handler = __esm({
  "../agent/dist/actions/async-ask-question-completion-action-handler.js"() {
    "use strict";

    import_node_crypto33 = require("node:crypto");
    init_dist7();
    init_dist();
    init_agent_pb();
    init_agent_v1();
    init_dist12();
    init_state();
    init_request_context4();
    init_ask_question_completion();
    init_meta_agent_notes();
    init_abstract_user_message_action_handler();
    __addDisposableResource65 = function (env, value, async) {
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
    __disposeResources65 = (function (SuppressedError2) {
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
    logger76 = createLogger("@anysphere/agent");
    AsyncAskQuestionCompletionActionHandler = class extends AbstractUserMessageActionHandler {
      constructor() {
        super(...arguments);
        this.actionClass = "AsyncAskQuestionCompletionActionHandler";
      }
      async handle(parentCtx, action, rootPromptExecutor, stateHandler, mcpTools, onStateUpdate) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource65(env_1, createSpan(parentCtx.withName("handleAsyncAskQuestionCompletionAction")), false);
          const ctx = span.ctx;
          logger76.info(ctx, "Handling async ask-question completion", {
            originalToolCallId: action.originalToolCallId,
            resultCase: action.result?.result.case,
            questionsCount: action.originalArgs?.questions.length ?? 0
          });
          if (!isValidAskQuestionCompletion(action)) {
            logger76.warn(ctx, "Skipping invalid async ask-question completion", {
              originalToolCallId: action.originalToolCallId,
              resultCase: action.result?.result.case
            });
            return await stateHandler.computeNewStructure(ctx);
          }
          if (hasAppliedAskQuestionCompletion(stateHandler, action.originalToolCallId)) {
            logger76.info(ctx, "Skipping duplicate async ask-question completion (already applied)", {
              originalToolCallId: action.originalToolCallId
            });
            return await stateHandler.computeNewStructure(ctx);
          }
          const lastTurnRef = stateHandler.turns.at(-1);
          if (!lastTurnRef) {
            logger76.error(ctx, "No turns available");
            return await stateHandler.computeNewStructure(ctx);
          }
          const lastTurn = await lastTurnRef.get(ctx);
          if (!(lastTurn instanceof AgentConversationTurnHandle)) {
            logger76.error(ctx, "Last turn is not an agent turn");
            return await stateHandler.computeNewStructure(ctx);
          }
          const isTurnFinished = lastTurn.steps.length === 0 || (await (async () => {
            const lastStepRef = lastTurn.steps.at(-1);
            if (!lastStepRef) return true;
            const lastStep = await lastStepRef.get(ctx);
            return lastStep.message.case !== "toolCall";
          })());
          const requestContext = await getRequestContext(ctx, action.requestContext ? fromRedactedRequestContext(action.requestContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, buildRequestContextOptions(this.config));
          const mergedMcpTools = this.mergeRequestContextTools(mcpTools, requestContext.tools);
          if (isTurnFinished) {
            logger76.info(ctx, "Current turn is finished, creating new turn", {
              lastTurnSteps: lastTurn.steps.length
            });
            const lastUserMessage = await lastTurn.userMessage.get(ctx);
            const syntheticUserMessage = new UserMessage({
              text: "Continue with the questionnaire results.",
              messageId: (0, import_node_crypto33.randomUUID)(),
              selectedContext: lastUserMessage.selectedContext ? fromRedactedSelectedContext(lastUserMessage.selectedContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0,
              mode: lastUserMessage.mode,
              isSimulatedMsg: true,
              bestOfNGroupId: lastUserMessage.bestOfNGroupId,
              tryUseBestOfNPromotion: lastUserMessage.tryUseBestOfNPromotion
            });
            ensureUserMessageTiming(syntheticUserMessage);
            await this.interactionListener.sendUpdate(ctx, toRedactedInteractionUpdate(Updates.userMessageAppended(syntheticUserMessage), stateHandler.getPrivacyMode()));
            const newTurn = await stateHandler.createAgentTurn(ctx, syntheticUserMessage, requestContext, this.config, this.resourceAccessor);
            const application = await applyAskQuestionCompletion(ctx, {
              action,
              stateHandler,
              turn: newTurn,
              rootPromptExecutor,
              resultFormat: "formatted-string"
            });
            if (application.outcome !== "applied") {
              return await stateHandler.computeNewStructure(ctx);
            }
            logger76.info(ctx, "Created new turn with tool call and result", {
              messageId: syntheticUserMessage.messageId,
              toolCallId: application.recordedToolCallId
            });
            await this.runTurnLoop(ctx, rootPromptExecutor, stateHandler, newTurn, this.config.toolsGenerator, mergedMcpTools, requestContext.repositoryInfo, requestContext, onStateUpdate);
          } else {
            logger76.info(ctx, "Current turn is active, appending to existing turn");
            const application = await applyAskQuestionCompletion(ctx, {
              action,
              stateHandler,
              turn: lastTurn,
              rootPromptExecutor,
              resultFormat: "formatted-string"
            });
            if (application.outcome !== "applied") {
              return await stateHandler.computeNewStructure(ctx);
            }
            logger76.info(ctx, "Appended tool call and result to existing turn");
            await this.runTurnLoop(ctx, rootPromptExecutor, stateHandler, lastTurn, this.config.toolsGenerator, mergedMcpTools, requestContext.repositoryInfo, requestContext, onStateUpdate);
          }
          logger76.info(ctx, "Async ask-question completion action handled successfully");
          return await stateHandler.computeNewStructure(ctx);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources65(env_1);
        }
      }
    };
  }
});
var NoOpSideChannelActionHandler, BackgroundShellActionHandler;
var init_background_shell_action_handler = __esm({
  "../agent/dist/actions/background-shell-action-handler.js"() {
    "use strict";

    NoOpSideChannelActionHandler = class {
      async handle(ctx, _action, _rootPromptExecutor, stateHandler, _mcpTools, _onStateUpdate) {
        return stateHandler.computeNewStructure(ctx);
      }
      async handleSingleStep(ctx, _action, _rootPromptExecutor, stateHandler, _mcpTools, _onStateUpdate) {
        return {
          state: await stateHandler.computeNewStructure(ctx),
          hasToolCall: false
        };
      }
    };
    BackgroundShellActionHandler = class extends NoOpSideChannelActionHandler {};
  }
});
var BackgroundSubagentActionHandler;
var init_background_subagent_action_handler = __esm({
  "../agent/dist/actions/background-subagent-action-handler.js"() {
    "use strict";

    init_background_shell_action_handler();
    BackgroundSubagentActionHandler = class extends NoOpSideChannelActionHandler {};
  }
});
var CancelActionHandler;
var init_cancel_action_handler = __esm({
  "../agent/dist/actions/cancel-action-handler.js"() {
    "use strict";

    CancelActionHandler = class {
      constructor(config2, resourceAccessor, interactionListener, summarizationHandler, conversationActionReceiver) {
        this.config = config2;
        this.resourceAccessor = resourceAccessor;
        this.interactionListener = interactionListener;
        this.summarizationHandler = summarizationHandler;
        this.conversationActionReceiver = conversationActionReceiver;
      }
      async handle(_ctx, _action, _rootPromptExecutor, _stateHandler, _mcpTools, _onStateUpdate) {
        throw new Error("Cancel Conversation action should never be routed directly to runStream!");
      }
    };
  }
});
function modelLabels(modelInfo) {
  return {
    vendor: modelInfo?.vendor ?? "unknown",
    model: modelInfo?.modelName ?? "unknown"
  };
}
function recordUserInfoRerendered(ctx, reasons, modelInfo) {
  const labels = modelLabels(modelInfo);
  for (const reason of reasons) {
    userInfoRerenderedCounter.increment(ctx, 1, {
      reason,
      ...labels
    });
  }
}
function recordUserInfoCatalogUpdate(ctx, catalogs, modelInfo) {
  const labels = modelLabels(modelInfo);
  for (const catalog of catalogs) {
    userInfoCatalogUpdateCounter.increment(ctx, 1, {
      catalog,
      ...labels
    });
  }
}
function fingerprintString(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash.toString(36);
}
function buildSystemPromptFingerprint(params) {
  const {
    props
  } = params;
  return {
    content: fingerprintString(params.content),
    mode: String(props.mode),
    model: params.modelInfo?.modelName ?? "",
    agentType: String(params.agentType),
    toolNames: fingerprintString(params.toolSetHandle.getStaticTools().map(tool => tool.name).sort().join("\n")),
    mcp: fingerprintString(params.mcpTools.map(tool => tool.name).sort().join("\n")),
    rules: fingerprintString([...props.cursorRules.map(rule => `${rule.fullPath}
${rule.content}`), props.cloudRule ?? ""].join("\n\0")),
    featureFlags: fingerprintString(JSON.stringify(params.featureFlags ?? {})),
    promptOptions: [String(props.omitCloudWorkerProcedure), String(props.useProjectCoordinatorPrompting)].join("|")
  };
}
function parseSystemPromptFingerprintMetadata(value) {
  if (typeof value !== "object" || value === null) {
    return void 0;
  }
  const record3 = value;
  const parsed = {};
  for (const key of SYSTEM_PROMPT_FINGERPRINT_KEYS) {
    const item = record3[key];
    if (typeof item !== "string") {
      return void 0;
    }
    parsed[key] = item;
  }
  return parsed;
}
function getPreviousSystemPromptFingerprint(messages) {
  const systemMessage = messages.find(message => message.role === "system");
  return parseSystemPromptFingerprintMetadata(systemMessage?.providerOptions?.cursor?.systemPromptFingerprint);
}
function diffSystemPromptFingerprints(previous, current) {
  const contentChanged = previous.content !== current.content;
  const causes = [];
  for (const key of SYSTEM_PROMPT_FINGERPRINT_KEYS) {
    if (key !== "content" && previous[key] !== current[key]) {
      causes.push(key);
    }
  }
  if (contentChanged && causes.length === 0) {
    causes.push("unknown");
  }
  return {
    contentChanged,
    causes
  };
}
function recordSystemPromptRebuild(ctx, params) {
  const labels = modelLabels(params.modelInfo);
  const previous = getPreviousSystemPromptFingerprint(params.previousMessages);
  if (previous === void 0) {
    for (const component of ["system_prompt", "tool_names"]) {
      prefixRebuiltCounter.increment(ctx, 1, {
        component,
        changed: "first",
        ...labels
      });
    }
    return;
  }
  const {
    contentChanged,
    causes
  } = diffSystemPromptFingerprints(previous, params.current);
  prefixRebuiltCounter.increment(ctx, 1, {
    component: "system_prompt",
    changed: String(contentChanged),
    ...labels
  });
  prefixRebuiltCounter.increment(ctx, 1, {
    component: "tool_names",
    changed: String(previous.toolNames !== params.current.toolNames),
    ...labels
  });
  if (contentChanged) {
    for (const cause of causes) {
      systemPromptChangeCauseCounter.increment(ctx, 1, {
        cause,
        ...labels
      });
    }
  }
}
var userInfoRerenderedCounter, prefixRebuiltCounter, systemPromptChangeCauseCounter, userInfoCatalogUpdateCounter, SYSTEM_PROMPT_FINGERPRINT_KEYS;
var init_prompt_prefix_telemetry = __esm({
  "../agent/dist/utils/prompt-prefix-telemetry.js"() {
    "use strict";

    init_dist4();
    userInfoRerenderedCounter = createCounter("agent.prompt_prefix.user_info_rerendered", {
      description: "Cached first-turn <user_info> replaced on a later turn, by reason (one increment per contributing reason)",
      labelNames: ["reason", "vendor", "model"]
    });
    prefixRebuiltCounter = createCounter("agent.prompt_prefix.rebuilt", {
      description: "Per-turn rebuild of a prompt-prefix component; `changed` is whether it differs from the previous turn (`first` = no fingerprinted previous turn). `tool_names` tracks the static tool name set only, not descriptions or schemas.",
      labelNames: ["component", "changed", "vendor", "model"]
    });
    systemPromptChangeCauseCounter = createCounter("agent.prompt_prefix.system_prompt_change_cause", {
      description: "Which fingerprinted input differed when the rebuilt system prompt changed (one increment per differing input; `unknown` = content changed but no fingerprinted input did)",
      labelNames: ["cause", "vendor", "model"]
    });
    userInfoCatalogUpdateCounter = createCounter("agent.prompt_prefix.user_info_catalog_update", {
      description: "Stale <user_info> catalog carried on the new user turn instead of re-rendering the cached first message, by catalog (one increment per stale catalog)",
      labelNames: ["catalog", "vendor", "model"]
    });
    SYSTEM_PROMPT_FINGERPRINT_KEYS = ["content", "mode", "model", "agentType", "toolNames", "mcp", "rules", "featureFlags", "promptOptions"];
  }
});
function fingerprintTeamRules(rules) {
  const entries = rules.filter(rule => rule.source === CursorRuleSource.TEAM).map(rule => {
    const type2 = rule.type?.type;
    const globs = type2?.case === "fileGlobbed" ? type2.value.globs.join("") : "";
    return `${rule.fullPath}\0${rule.isRequired}\0${rule.content}\0${globs}`;
  }).sort();
  return entries.length === 0 ? void 0 : fingerprintString(entries.join(""));
}
function fingerprintBotSkillsCatalog(skills) {
  const paths = skills.map(skill => skill.fullPath).filter(fullPath => fullPath !== void 0 && fullPath.length > 0 && BOT_SKILLS_PLUGIN_PATH.test(fullPath)).sort();
  return paths.length === 0 ? void 0 : fingerprintString(paths.join(""));
}
function statementMatchesUserInfoCatalog(statement, kind, inputs) {
  switch (kind) {
    case "subagent_models":
      return userInfoMatchesAvailableSubagentModels(statement, inputs.availableSubagentModelsDescription);
    case "subagent_types":
      return userInfoMatchesAvailableSubagentTypes(statement, inputs.availableSubagentTypesDescription);
    case "dynamic_tool_snapshot":
      return inputs.skipDynamicToolSnapshotCheck === true || userInfoMatchesDynamicToolSnapshot(statement, inputs.mcpMetaToolOptions);
    case "secrets":
      return userInfoMatchesAvailableSecrets(statement, inputs.availableSecretsDescription);
    default:
      {
        const _exhaustive = kind;
        return _exhaustive;
      }
  }
}
function getStaleUserInfoCatalogs(userInfoContent, inputs) {
  return USER_INFO_CATALOG_KINDS.filter(kind => !statementMatchesUserInfoCatalog(userInfoContent, kind, inputs));
}
function getUserInfoRerenderReason(params) {
  const firstMsg = params.priorMessages[0];
  if (firstMsg === void 0 || firstMsg.role !== "user") {
    return void 0;
  }
  const contentStr = userMessagePlainText(fromRedactedCoreMessage(firstMsg, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
  if (contentStr === void 0 || !contentStr.includes("<user_info>")) {
    return void 0;
  }
  if (params.agentTypeChanged) {
    return "agent_type_change";
  }
  if (params.deferCatalogRerender !== true) {
    const staleCatalog = getStaleUserInfoCatalogs(contentStr, params)[0];
    if (staleCatalog !== void 0) {
      return CATALOG_RERENDER_REASON[staleCatalog];
    }
  }
  if (params.teamRules !== void 0 && params.teamRules.currentFingerprint !== params.teamRules.previousFingerprint) {
    return "team_rules_change";
  }
  if (params.agentSkills !== void 0 && params.agentSkills.currentFingerprint !== void 0 && params.agentSkills.currentFingerprint !== params.agentSkills.previousFingerprint) {
    return "agent_skills_change";
  }
  const customUserRules = params.customUserRules;
  if (customUserRules === void 0) {
    return void 0;
  }
  if (customUserRules.expectedRules.length > 0) {
    return userInfoHasExpectedCustomUserRules(contentStr, customUserRules.modelInfo, customUserRules.featureFlags, customUserRules.toolNames) ? void 0 : "custom_user_rules_missing";
  }
  return userInfoHasAnyGeneratedCustomUserRules(contentStr) ? "custom_user_rules_stale" : void 0;
}
var USER_INFO_CATALOG_KINDS, CATALOG_RERENDER_REASON;
var init_user_info_rerender = __esm({
  "../agent/dist/actions/user-info-rerender.js"() {
    "use strict";

    init_cursor_rules_pb();
    init_dist12();
    init_constants5();
    init_user_info();
    init_mcp_meta_tool();
    init_prompt_prefix_telemetry();
    init_common12();
    USER_INFO_CATALOG_KINDS = ["subagent_models", "subagent_types", "dynamic_tool_snapshot", "secrets"];
    CATALOG_RERENDER_REASON = {
      subagent_models: "subagent_models_change",
      subagent_types: "subagent_types_change",
      dynamic_tool_snapshot: "dynamic_tool_snapshot_change",
      secrets: "secrets_change"
    };
  }
});
function parseUpdateSections(text4) {
  const match2 = SECTIONS_ATTRIBUTE_PATTERN.exec(text4);
  if (match2 === null) {
    return void 0;
  }
  const listed = new Set(match2[1].split(",").filter(Boolean));
  return new Set(USER_INFO_CATALOG_KINDS.filter(kind => listed.has(kind)));
}
function getUserInfoCatalogUpdateKinds(params) {
  const {
    priorMessages,
    userInfoContent,
    inputs
  } = params;
  const unresolved = new Set(USER_INFO_CATALOG_KINDS);
  const stale = new Set();
  for (let i = priorMessages.length - 1; i >= 1 && unresolved.size > 0; i--) {
    const message = priorMessages[i];
    if (message.role !== "user") {
      continue;
    }
    const text4 = userMessagePlainText(fromRedactedCoreMessage(message, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
    if (text4 === void 0 || !text4.includes(`<${USER_INFO_CATALOG_UPDATE_TAG} `)) {
      continue;
    }
    const sections = parseUpdateSections(text4);
    if (sections === void 0) {
      continue;
    }
    for (const kind of sections) {
      if (!unresolved.delete(kind)) {
        continue;
      }
      if (!statementMatchesUserInfoCatalog(text4, kind, inputs)) {
        stale.add(kind);
      }
    }
  }
  if (unresolved.size > 0 && userInfoContent !== void 0) {
    for (const kind of getStaleUserInfoCatalogs(userInfoContent, inputs)) {
      if (unresolved.has(kind)) {
        stale.add(kind);
      }
    }
  }
  return USER_INFO_CATALOG_KINDS.filter(kind => stale.has(kind));
}
function renderCatalogSection(kind, inputs) {
  switch (kind) {
    case "subagent_models":
      return inputs.availableSubagentModelsDescription === void 0 ? "The subagent models catalog no longer applies." : renderAvailableSubagentModelsSection(inputs.availableSubagentModelsDescription);
    case "subagent_types":
      return inputs.availableSubagentTypesDescription === void 0 ? "The subagent types catalog no longer applies." : renderAvailableSubagentTypesSection(inputs.availableSubagentTypesDescription);
    case "dynamic_tool_snapshot":
      return renderDynamicToolSnapshotStatement(inputs.mcpMetaToolOptions) ?? "Dynamic tool namespaces are no longer available in this conversation.";
    case "secrets":
      return inputs.availableSecretsDescription === void 0 ? "No secrets are available to your Shell commands anymore." : renderAvailableSecretsSection(inputs.availableSecretsDescription);
    default:
      {
        const _exhaustive = kind;
        return _exhaustive;
      }
  }
}
function renderUserInfoCatalogUpdateReminder(kinds, inputs) {
  const ordered = USER_INFO_CATALOG_KINDS.filter(kind => kinds.includes(kind));
  const sections = ordered.map(kind => renderCatalogSection(kind, inputs));
  return ["<system_reminder>", `<${USER_INFO_CATALOG_UPDATE_TAG} sections="${ordered.join(",")}">`, "The catalogs below have changed since the user_info message at the start of this conversation was written. They replace the same-named sections there; a later update of this kind replaces this one.", ...sections, `</${USER_INFO_CATALOG_UPDATE_TAG}>`, "</system_reminder>"].join("\n");
}
function resolveUserInfoCatalogUpdateReminder(ctx, params) {
  const {
    deferUserInfoCatalogRerender,
    firstUserInfoContent,
    inputs
  } = params;
  if (deferUserInfoCatalogRerender === void 0 || firstUserInfoContent === void 0) {
    return void 0;
  }
  const staleCatalogs = getUserInfoCatalogUpdateKinds({
    priorMessages: params.priorMessages,
    userInfoContent: params.shouldRenderUserInfo || !deferUserInfoCatalogRerender ? void 0 : firstUserInfoContent,
    inputs
  });
  if (staleCatalogs.length === 0) {
    return void 0;
  }
  logger77.info(ctx, "agent.user_info.catalog_update_appended", {
    catalogs: staleCatalogs
  });
  recordUserInfoCatalogUpdate(ctx, staleCatalogs, params.modelInfo);
  return renderUserInfoCatalogUpdateReminder(staleCatalogs, inputs);
}
var USER_INFO_CATALOG_UPDATE_TAG, logger77, SECTIONS_ATTRIBUTE_PATTERN;
var init_user_info_catalog_update = __esm({
  "../agent/dist/actions/user-info-catalog-update.js"() {
    "use strict";

    init_dist12();
    init_user_info();
    init_dist();
    init_mcp_meta_tool();
    init_prompt_prefix_telemetry();
    init_common12();
    init_user_info_rerender();
    USER_INFO_CATALOG_UPDATE_TAG = "user_info_catalog_update";
    logger77 = createLogger("@anysphere/agent:user-info-catalog-update");
    SECTIONS_ATTRIBUTE_PATTERN = new RegExp(`<${USER_INFO_CATALOG_UPDATE_TAG} sections="([a-z_,]*)"`);
  }
});
function sanitizePlanFileName(candidate) {
  const lastSegment = candidate.split(/[/\\]/).pop() ?? "";
  const sanitized = lastSegment.replace(/[^A-Za-z0-9._-]/g, "_");
  if (sanitized.length === 0 || sanitized === "." || sanitized === "..") {
    return void 0;
  }
  return sanitized;
}
var __addDisposableResource66, __disposeResources66, logger78, ExecutePlanActionHandler;