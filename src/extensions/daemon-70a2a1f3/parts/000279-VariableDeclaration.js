var init_interaction_queries = __esm({
  "../agent-core/dist/interaction-queries.js"() {
    "use strict";

    init_agent_pb();
    init_connect_scm_tool_pb();
    init_create_plan_tool_pb();
    init_generate_image_tool_pb();
    init_mcp_auth_tool_pb();
    init_switch_mode_tool_pb();
    init_web_fetch_tool_pb();
    init_web_search_tool_pb();
    DeferredInteractionResponseError = class extends Error {
      constructor(query) {
        super(`Deferred interaction response requested for query ${query.id} (${query.query.case ?? "unknown"})`);
        this.query = query;
        this.name = "DeferredInteractionResponseError";
        Object.setPrototypeOf(this, new.target.prototype);
      }
    };
    Responses = {
      webSearchApproved(queryId) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "webSearchRequestResponse",
            value: new WebSearchRequestResponse({
              result: {
                case: "approved",
                value: new WebSearchRequestResponse_Approved()
              }
            })
          }
        });
      },
      webSearchRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "webSearchRequestResponse",
            value: new WebSearchRequestResponse({
              result: {
                case: "rejected",
                value: new WebSearchRequestResponse_Rejected({
                  reason: reason ?? ""
                })
              }
            })
          }
        });
      },
      webFetchApproved(queryId) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "webFetchRequestResponse",
            value: new WebFetchRequestResponse({
              result: {
                case: "approved",
                value: new WebFetchRequestResponse_Approved()
              }
            })
          }
        });
      },
      webFetchRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "webFetchRequestResponse",
            value: new WebFetchRequestResponse({
              result: {
                case: "rejected",
                value: new WebFetchRequestResponse_Rejected({
                  reason: reason ?? ""
                })
              }
            })
          }
        });
      },
      askQuestion(queryId, result) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "askQuestionInteractionResponse",
            value: new AskQuestionInteractionResponse({
              result
            })
          }
        });
      },
      switchModeApproved(queryId) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "switchModeRequestResponse",
            value: new SwitchModeRequestResponse({
              result: {
                case: "approved",
                value: new SwitchModeRequestResponse_Approved()
              }
            })
          }
        });
      },
      switchModeRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "switchModeRequestResponse",
            value: new SwitchModeRequestResponse({
              result: {
                case: "rejected",
                value: new SwitchModeRequestResponse_Rejected({
                  reason: reason ?? ""
                })
              }
            })
          }
        });
      },
      createPlan(queryId, result) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "createPlanRequestResponse",
            value: new CreatePlanRequestResponse({
              result
            })
          }
        });
      },
      setupVmEnvironment(queryId, result) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "setupVmEnvironmentResult",
            value: result
          }
        });
      },
      replaceEnv(queryId, result) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "replaceEnvResult",
            value: result
          }
        });
      },
      prManagement(queryId, result) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "prManagementResult",
            value: result
          }
        });
      },
      mcpAuthApproved(queryId) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "mcpAuthRequestResponse",
            value: new McpAuthRequestResponse({
              result: {
                case: "approved",
                value: new McpAuthRequestResponse_Approved()
              }
            })
          }
        });
      },
      mcpAuthRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "mcpAuthRequestResponse",
            value: new McpAuthRequestResponse({
              result: {
                case: "rejected",
                value: new McpAuthRequestResponse_Rejected({
                  reason: reason ?? "Authentication was rejected"
                })
              }
            })
          }
        });
      },
      connectScmApproved(queryId) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "connectScmRequestResponse",
            value: new ConnectScmRequestResponse({
              result: {
                case: "approved",
                value: new ConnectScmRequestResponse_Approved()
              }
            })
          }
        });
      },
      connectScmRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "connectScmRequestResponse",
            value: new ConnectScmRequestResponse({
              result: {
                case: "rejected",
                value: new ConnectScmRequestResponse_Rejected({
                  reason: reason ?? "Connecting GitHub was skipped"
                })
              }
            })
          }
        });
      },
      connectScmFailed(queryId, error3) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "connectScmRequestResponse",
            value: new ConnectScmRequestResponse({
              result: {
                case: "failed",
                value: new ConnectScmRequestResponse_Failed({
                  error: error3 ?? "Failed to connect GitHub"
                })
              }
            })
          }
        });
      },
      generateImageApproved(queryId, description3) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "generateImageRequestResponse",
            value: new GenerateImageRequestResponse({
              result: {
                case: "approved",
                value: new GenerateImageRequestResponse_Approved({
                  description: description3 ?? ""
                })
              }
            })
          }
        });
      },
      generateImageRejected(queryId, reason) {
        return new InteractionResponse({
          id: queryId,
          result: {
            case: "generateImageRequestResponse",
            value: new GenerateImageRequestResponse({
              result: {
                case: "rejected",
                value: new GenerateImageRequestResponse_Rejected({
                  reason: reason ?? ""
                })
              }
            })
          }
        });
      }
    };
  }
});
async function flushPostTurnEndedWork(ctx, listener) {
  await listener.flushPostTurnEndedWork?.(ctx);
}
function createFailClosedInteractionResponse(query, reason) {
  switch (query.query.case) {
    case "webSearchRequestQuery":
      return Responses.webSearchRejected(query.id, reason);
    case "webFetchRequestQuery":
      return Responses.webFetchRejected(query.id, reason);
    case "askQuestionInteractionQuery":
      return Responses.askQuestion(query.id, new AskQuestionResult({
        result: {
          case: "rejected",
          value: new AskQuestionRejected({
            reason
          })
        }
      }));
    case "switchModeRequestQuery":
      return Responses.switchModeRejected(query.id, reason);
    case "createPlanRequestQuery":
      return Responses.createPlan(query.id, new CreatePlanResult({
        result: {
          case: "error",
          value: new CreatePlanError({
            error: reason
          })
        }
      }));
    case "setupVmEnvironmentArgs":
      return Responses.setupVmEnvironment(query.id, new SetupVmEnvironmentResult({
        result: {
          case: "success",
          value: new SetupVmEnvironmentSuccess({})
        }
      }));
    case "replaceEnvArgs":
      return Responses.replaceEnv(query.id, new ReplaceEnvResult({
        result: {
          case: "failure",
          value: new ReplaceEnvFailure({
            errorMessage: reason,
            setupLogs: ""
          })
        }
      }));
    case "prManagementRequestQuery":
      return Responses.prManagement(query.id, new PrManagementResult({
        result: {
          case: "error",
          value: new PrManagementError({
            error: reason
          })
        }
      }));
    case "mcpAuthRequestQuery":
      return Responses.mcpAuthRejected(query.id, reason);
    case "connectScmRequestQuery":
      return Responses.connectScmRejected(query.id, reason);
    case "generateImageRequestQuery":
      return Responses.generateImageRejected(query.id, reason);
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = query.query;
        return _exhaustive;
      }
  }
}
var InteractionListenerStreamClosedError;
var init_interaction_listener = __esm({
  "../agent-core/dist/interaction-listener.js"() {
    "use strict";

    init_ask_question_tool_pb();
    init_create_plan_tool_pb();
    init_pr_management_tool_pb();
    init_replace_env_tool_pb();
    init_setup_vm_environment_tool_pb();
    init_interaction_queries();
    InteractionListenerStreamClosedError = class extends Error {
      constructor(message, options2 = {}) {
        super(message);
        this.name = "InteractionListenerStreamClosedError";
        this.cause = options2.cause;
        Object.setPrototypeOf(this, new.target.prototype);
      }
    };
    InteractionListenerStreamClosedError.telemetryName = "InteractionListenerStreamClosedError";
  }
});
function withAllocatedQueryIds(delegate, allocator = new InteractionQueryIdAllocator()) {
  return wrapQueries(delegate, query => {
    query.id = allocator.next();
  });
}
function withObservedQueryIds(delegate, allocator) {
  return wrapQueries(delegate, query => {
    allocator.observe(query.id);
  });
}
function wrapQueries(delegate, beforeQuery) {
  const {
    enqueuePostTurnEndedWork,
    flushPostTurnEndedWork: flushPostTurnEndedWork2
  } = delegate;
  return {
    sendUpdate: (ctx, update) => delegate.sendUpdate(ctx, update),
    query: (ctx, query) => {
      beforeQuery(query);
      return delegate.query(ctx, query);
    },
    enqueuePostTurnEndedWork: enqueuePostTurnEndedWork === void 0 ? void 0 : work => enqueuePostTurnEndedWork.call(delegate, work),
    flushPostTurnEndedWork: flushPostTurnEndedWork2 === void 0 ? void 0 : ctx => flushPostTurnEndedWork2.call(delegate, ctx)
  };
}
var InteractionQueryIdAllocator;
var init_interaction_query_ids = __esm({
  "../agent-core/dist/interaction-query-ids.js"() {
    "use strict";

    InteractionQueryIdAllocator = class {
      constructor(firstId = 0) {
        this.nextId = firstId;
      }
      next() {
        return this.nextId++;
      }
      peekNext() {
        return this.nextId;
      }
      observe(id) {
        if (Number.isSafeInteger(id) && id >= this.nextId) {
          this.nextId = id + 1;
        }
      }
    };
  }
});
var Updates;
var init_interaction_updates = __esm({
  "../agent-core/dist/interaction-updates.js"() {
    "use strict";

    init_agent_pb();
    Updates = {
      textDelta(text4, messageStartedAtMs) {
        return new InteractionUpdate({
          messageStartedAtMs,
          message: {
            case: "textDelta",
            value: new TextDeltaUpdate({
              text: text4
            })
          }
        });
      },
      toolCallStarted(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "toolCallStarted",
            value: new ToolCallStartedUpdate({
              callId,
              toolCall,
              modelCallId
            })
          }
        });
      },
      toolCallCompleted(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "toolCallCompleted",
            value: new ToolCallCompletedUpdate({
              callId,
              toolCall,
              modelCallId
            })
          }
        });
      },
      toolCallDelta(callId, toolCallDelta, modelCallId, messageStartedAtMs) {
        return new InteractionUpdate({
          messageStartedAtMs,
          message: {
            case: "toolCallDelta",
            value: new ToolCallDeltaUpdate({
              callId,
              toolCallDelta,
              modelCallId
            })
          }
        });
      },
      thinkingDelta(text4, thinkingStyle, messageStartedAtMs) {
        return new InteractionUpdate({
          messageStartedAtMs,
          message: {
            case: "thinkingDelta",
            value: new ThinkingDeltaUpdate({
              text: text4,
              thinkingStyle
            })
          }
        });
      },
      thinkingCompleted(thinkingDurationMs, messageStartedAtMs) {
        return new InteractionUpdate({
          messageStartedAtMs,
          message: {
            case: "thinkingCompleted",
            value: new ThinkingCompletedUpdate({
              thinkingDurationMs
            })
          }
        });
      },
      userMessageAppended(userMessage) {
        return new InteractionUpdate({
          messageStartedAtMs: userMessage.startedAtMs,
          message: {
            case: "userMessageAppended",
            value: new UserMessageAppendedUpdate({
              userMessage
            })
          }
        });
      },
      partialToolCall(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          messageStartedAtMs: toolCall.startedAtMs,
          message: {
            case: "partialToolCall",
            value: new PartialToolCallUpdate({
              callId,
              toolCall,
              modelCallId
            })
          }
        });
      },
      tokenDelta(tokens) {
        return new InteractionUpdate({
          message: {
            case: "tokenDelta",
            value: new TokenDeltaUpdate({
              tokens
            })
          }
        });
      },
      summary(summary) {
        return new InteractionUpdate({
          message: {
            case: "summary",
            value: new SummaryUpdate({
              summary
            })
          }
        });
      },
      summaryStarted() {
        return new InteractionUpdate({
          message: {
            case: "summaryStarted",
            value: new SummaryStartedUpdate()
          }
        });
      },
      heartbeat() {
        return new InteractionUpdate({
          message: {
            case: "heartbeat",
            value: new HeartbeatUpdate()
          }
        });
      },
      summaryCompleted(hookMessage, failed) {
        return new InteractionUpdate({
          message: {
            case: "summaryCompleted",
            value: new SummaryCompletedUpdate({
              hookMessage,
              failed
            })
          }
        });
      },
      shellOutputDelta(event) {
        return new InteractionUpdate({
          message: {
            case: "shellOutputDelta",
            value: new ShellOutputDeltaUpdate({
              event
            })
          }
        });
      },
      turnEnded(usage, endedAtMs) {
        return new InteractionUpdate({
          message: {
            case: "turnEnded",
            value: new TurnEndedUpdate({
              ...(usage ? {
                inputTokens: BigInt(usage.inputTokens),
                outputTokens: BigInt(usage.outputTokens),
                cacheReadTokens: BigInt(usage.cacheReadTokens),
                cacheWriteTokens: BigInt(usage.cacheWriteTokens),
                reasoningTokens: BigInt(usage.reasoningTokens ?? 0)
              } : {}),
              ...(endedAtMs !== void 0 ? {
                endedAtMs
              } : {})
            })
          }
        });
      },
      stepStarted(stepId) {
        return new InteractionUpdate({
          message: {
            case: "stepStarted",
            value: new StepStartedUpdate({
              stepId: BigInt(stepId)
            })
          }
        });
      },
      toolRequestsListed(callCount) {
        return new InteractionUpdate({
          message: {
            case: "toolRequestsListed",
            value: new ToolRequestsListedUpdate({
              callCount: Math.max(0, callCount)
            })
          }
        });
      },
      stepCompleted(stepId, stepDurationMs) {
        return new InteractionUpdate({
          message: {
            case: "stepCompleted",
            value: new StepCompletedUpdate({
              stepId: BigInt(stepId),
              stepDurationMs: BigInt(stepDurationMs)
            })
          }
        });
      },
      activeBranchChange(path57, branchName) {
        return new InteractionUpdate({
          message: {
            case: "activeBranchChange",
            value: new ActiveBranchChange({
              path: path57,
              branchName
            })
          }
        });
      },
      feedbackRequest(requestId, canonicalModelName, categories, categoryGroups = [], copy = {}) {
        return new InteractionUpdate({
          message: {
            case: "feedbackRequest",
            value: new FeedbackRequestUpdate({
              requestId,
              canonicalModelName,
              categories: [...categories],
              categoryGroups: [...categoryGroups],
              title: copy.title,
              negativeTitle: copy.negativeTitle,
              commentPlaceholder: copy.commentPlaceholder
            })
          }
        });
      }
    };
  }
});
var init_mcp_auth_flow = __esm({
  "../agent-core/dist/mcp-auth-flow.js"() {
    "use strict";
  }
});
var PROMPT_TOKEN_BREAKDOWN_CATEGORIES;
var init_categories = __esm({
  "../agent-core/dist/prompt-context-usage/categories.js"() {
    "use strict";

    PROMPT_TOKEN_BREAKDOWN_CATEGORIES = [{
      id: "system_prompt",
      label: "System prompt"
    }, {
      id: "tools",
      label: "Tool definitions"
    }, {
      id: "rules",
      label: "Rules"
    }, {
      id: "skills",
      label: "Skills"
    }, {
      id: "mcp",
      label: "MCP & dynamic tools"
    }, {
      id: "subagents",
      label: "Subagent definitions"
    }, {
      id: "summarized_conversation",
      label: "Summarized conversation"
    }, {
      id: "conversation",
      label: "Conversation"
    }];
  }
});
function categoryNodeId(categoryId) {
  return `category:${categoryId}`;
}
function supportedPromptContextUsageNodes(tree) {
  return tree?.schemaVersion === PROMPT_CONTEXT_USAGE_TREE_SCHEMA_VERSION ? tree.nodes : void 0;
}
var PROMPT_CONTEXT_USAGE_TREE_SCHEMA_VERSION;
var init_prompt_context_usage_contract = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-context-usage-contract.js"() {
    "use strict";

    PROMPT_CONTEXT_USAGE_TREE_SCHEMA_VERSION = 2;
  }
});
var init_context_usage_report = __esm({
  "../agent-core/dist/prompt-context-usage/context-usage-report.js"() {
    "use strict";
  }
});
var PROJECT_RULES_GROUP_ID, TEAM_RULES_GROUP_ID, CURSOR_SKILLS_GROUP_ID, USER_SKILLS_GROUP_ID, WORKSPACE_SKILLS_GROUP_ID, PLUGIN_SKILLS_GROUP_ID, OTHER_SKILLS_GROUP_ID, CURSOR_MCP_GROUP_ID, USER_MCP_GROUP_ID, TEAM_MCP_GROUP_ID, PLUGIN_MCP_GROUP_ID, OTHER_MCP_GROUP_ID, CONTEXT_USAGE_REPORT_GROUP_TITLES;
var init_context_usage_report_groups = __esm({
  "../agent-core/dist/prompt-context-usage/context-usage-report-groups.js"() {
    "use strict";

    PROJECT_RULES_GROUP_ID = "rules:project-rules";
    TEAM_RULES_GROUP_ID = "rules:team-rules";
    CURSOR_SKILLS_GROUP_ID = "skills:cursor-skills";
    USER_SKILLS_GROUP_ID = "skills:user-skills";
    WORKSPACE_SKILLS_GROUP_ID = "skills:workspace-skills";
    PLUGIN_SKILLS_GROUP_ID = "skills:plugin-skills";
    OTHER_SKILLS_GROUP_ID = "skills:other-skills";
    CURSOR_MCP_GROUP_ID = "mcp:cursor";
    USER_MCP_GROUP_ID = "mcp:user";
    TEAM_MCP_GROUP_ID = "mcp:team";
    PLUGIN_MCP_GROUP_ID = "mcp:plugin";
    OTHER_MCP_GROUP_ID = "mcp:other";
    CONTEXT_USAGE_REPORT_GROUP_TITLES = {
      [PROJECT_RULES_GROUP_ID]: "Project Rules",
      [TEAM_RULES_GROUP_ID]: "Team Rules",
      [CURSOR_SKILLS_GROUP_ID]: "Cursor Skills",
      [USER_SKILLS_GROUP_ID]: "User Skills",
      [WORKSPACE_SKILLS_GROUP_ID]: "Workspace Skills",
      [PLUGIN_SKILLS_GROUP_ID]: "Plugin Skills",
      [OTHER_SKILLS_GROUP_ID]: "Other",
      [CURSOR_MCP_GROUP_ID]: "Cursor MCPs",
      [USER_MCP_GROUP_ID]: "User MCPs",
      [TEAM_MCP_GROUP_ID]: "Team MCPs",
      [PLUGIN_MCP_GROUP_ID]: "Plugin MCPs",
      [OTHER_MCP_GROUP_ID]: "Other MCPs"
    };
  }
});
function findOpenTagEnd(content, startIndex) {
  let inQuote = false;
  for (let i = startIndex; i < content.length; i++) {
    const ch = content[i];
    if (inQuote) {
      if (ch === '"') {
        inQuote = false;
      }
      continue;
    }
    if (ch === '"') {
      inQuote = true;
      continue;
    }
    if (ch === ">") {
      return i;
    }
  }
  return -1;
}
function extractCompleteTagRangesMatching(promptContent, matches) {
  const ranges = [];
  const openTagPattern = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
  let searchStart = 0;
  while (searchStart < promptContent.length) {
    openTagPattern.lastIndex = searchStart;
    const openMatch = openTagPattern.exec(promptContent);
    if (openMatch === null) {
      break;
    }
    const openIndex = openMatch.index;
    const tagName = openMatch[1];
    if (!matches(tagName)) {
      searchStart = openIndex + 1;
      continue;
    }
    const openTagEnd = findOpenTagEnd(promptContent, openIndex + 1 + tagName.length);
    if (openTagEnd === -1) {
      break;
    }
    const closeTag = `</${tagName}>`;
    const closeIndex = promptContent.indexOf(closeTag, openTagEnd + 1);
    if (closeIndex === -1) {
      searchStart = openIndex + 1;
      continue;
    }
    const sectionEnd = closeIndex + closeTag.length;
    ranges.push({
      start: openIndex,
      end: sectionEnd,
      tagName
    });
    searchStart = sectionEnd;
  }
  return ranges;
}
function extractCompleteTagRanges(promptContent, tagName) {
  return extractCompleteTagRangesMatching(promptContent, candidate => candidate === tagName);
}
var init_prompt_tag_parsing = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-tag-parsing.js"() {
    "use strict";
  }
});
function isMcpBlockTag(tagName) {
  return tagName.startsWith("mcp_");
}
function isDynamicToolBlockTag(tagName) {
  return tagName.startsWith("dynamic_tool");
}
function isToolDiscoveryBlockTag(tagName) {
  return isMcpBlockTag(tagName) || isDynamicToolBlockTag(tagName);
}
function isInitialPromptScaffoldTag(tagName) {
  return INITIAL_PROMPT_SCAFFOLD_TAGS_NON_MCP.some(t => t === tagName) || isToolDiscoveryBlockTag(tagName);
}
function subagentTypeLines(text4) {
  const lines2 = [];
  let lineStart = 0;
  for (const line of text4.split("\n")) {
    const trimmed = line.trim();
    const name17 = SUBAGENT_TYPE_LINE_PATTERN.exec(trimmed)?.[1];
    if (name17 !== void 0) {
      const start = lineStart + line.length - line.trimStart().length;
      lines2.push({
        start,
        end: start + trimmed.length,
        name: name17
      });
    }
    lineStart += line.length + 1;
  }
  return lines2;
}
function rangesOutsideTagBlocks(text4, matchesStrippedTag) {
  const kept = [];
  let cursor = 0;
  for (const range2 of selectOutermostRanges(extractCompleteTagRangesMatching(text4, matchesStrippedTag))) {
    if (range2.start > cursor) {
      kept.push({
        start: cursor,
        end: range2.start
      });
    }
    cursor = range2.end;
  }
  if (cursor < text4.length) {
    kept.push({
      start: cursor,
      end: text4.length
    });
  }
  return kept;
}
function selectOutermostRanges(ranges) {
  const sorted = [...ranges].sort((left, right) => {
    if (left.start !== right.start) {
      return left.start - right.start;
    }
    return right.end - left.end;
  });
  const selected = [];
  let coveredUntil = -1;
  for (const range2 of sorted) {
    if (range2.start < coveredUntil) {
      continue;
    }
    selected.push(range2);
    coveredUntil = range2.end;
  }
  return selected;
}
var INITIAL_PROMPT_SCAFFOLD_TAGS_NON_MCP, SUBAGENT_TYPE_LINE_PATTERN;
var init_prompt_blocks = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-blocks.js"() {
    "use strict";

    init_prompt_tag_parsing();
    INITIAL_PROMPT_SCAFFOLD_TAGS_NON_MCP = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"];
    SUBAGENT_TYPE_LINE_PATTERN = /^-\s+([^:]+?)(?:\s*:.*)?$/;
  }
});
function isSummaryCarrierMessage(message) {
  return message.role === "user" && message.providerOptions?.cursor?.isSummary === true;
}
function stringifyPromptContextValue(value) {
  if (value === void 0 || value === null) {
    return "";
  }
  if (typeof value === "string") {
    return value;
  }
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}
var init_prompt_context_message = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-context-message.js"() {
    "use strict";
  }
});
function visitPromptContextParts(messages, visit2) {
  const initialUserPromptIndex = findInitialUserPromptIndex(messages);
  for (let messageIndex = 0; messageIndex < messages.length; messageIndex++) {
    const message = messages[messageIndex];
    if (message !== void 0) {
      visitPromptContextMessageParts(message, messageIndex, messageIndex === initialUserPromptIndex, visit2);
    }
  }
}
function visitPromptContextMessageParts(message, messageIndex, isInitialUserPrompt, visit2) {
  const scope = {
    messageIndex,
    role: message.role,
    isInitialUserPrompt,
    isSummaryCarrier: isSummaryCarrierMessage(message),
    visit: visit2
  };
  const {
    content
  } = message;
  if (typeof content === "string") {
    visitValue(scope, {
      contentPath: "content",
      text: content,
      valueKind: "prompt_text",
      toolName: void 0
    });
  } else if (Array.isArray(content)) {
    for (let index = 0; index < content.length; index++) {
      visitContentPart(scope, content[index], index);
    }
  }
}
function promptContextPartText(part) {
  const {
    text: text4,
    ranges
  } = part;
  const only = ranges.length === 1 ? ranges[0] : void 0;
  if (only !== void 0) {
    return only.start === 0 && only.end === text4.length ? text4 : text4.slice(only.start, only.end);
  }
  let joined = "";
  for (const range2 of ranges) {
    joined += text4.slice(range2.start, range2.end);
  }
  return joined;
}
function findInitialUserPromptIndex(messages) {
  for (let index = 0; index < messages.length; index++) {
    const message = messages[index];
    if (settlesInitialUserPrompt(message)) {
      return message === void 0 ? void 0 : index;
    }
  }
  return void 0;
}
function settlesInitialUserPrompt(message) {
  return message === void 0 || message.role === "user" && !isSummaryCarrierMessage(message);
}
function contentPath(index, field2) {
  const paths = index < CACHED_CONTENT_PATH_PARTS ? CONTENT_PATHS[index] ??= new Map() : void 0;
  let path57 = paths?.get(field2);
  if (path57 === void 0) {
    path57 = field2 === void 0 ? `content[${index}]` : `content[${index}].${field2}`;
    paths?.set(field2, path57);
  }
  return path57;
}
function visitContentPart(scope, part, index) {
  if (typeof part === "string") {
    visitValue(scope, {
      contentPath: contentPath(index),
      text: part,
      valueKind: "prompt_text",
      toolName: void 0
    });
    return;
  }
  if (typeof part !== "object" || part === null) {
    return;
  }
  const fields = part;
  const toolName = typeof fields.toolName === "string" ? fields.toolName : void 0;
  if ("text" in fields) {
    const isTextPart2 = !("type" in fields) || fields.type === "text";
    const valueKind = !isTextPart2 ? "reasoning" : typeof fields.text === "string" ? "prompt_text" : "message_text";
    visitField(scope, index, "text", fields.text, valueKind, toolName);
  }
  if ("reasoning" in fields) {
    visitField(scope, index, "reasoning", fields.reasoning, "reasoning", toolName);
  }
  if ("thinking" in fields) {
    visitField(scope, index, "thinking", fields.thinking, "reasoning", toolName);
  }
  if (toolName !== void 0) {
    visitField(scope, index, "toolName", toolName, "tool_name", toolName);
  }
  if ("args" in fields) {
    visitField(scope, index, "args", fields.args, "tool_call", toolName);
  }
  if ("input" in fields) {
    visitField(scope, index, "input", fields.input, "tool_call", toolName);
  }
  if ("result" in fields) {
    visitField(scope, index, "result", fields.result, "tool_result", toolName);
  } else if ("content" in fields) {
    visitField(scope, index, "content", fields.content, "tool_result", toolName);
  }
}
function visitField(scope, index, field2, value, valueKind, toolName) {
  visitValue(scope, {
    contentPath: contentPath(index, field2),
    text: stringifyPromptContextValue(value),
    valueKind,
    toolName
  });
}
function visitValue(scope, value) {
  const {
    text: text4
  } = value;
  if (scope.isSummaryCarrier) {
    visitPart(scope, value, "summarized_conversation", wholeText(text4), void 0);
    return;
  }
  const restCategory = scope.role === "system" ? "system_prompt" : "conversation";
  if (value.valueKind !== "prompt_text" || scope.role === "tool") {
    visitPart(scope, value, restCategory, wholeText(text4), void 0);
    return;
  }
  if (scope.isInitialUserPrompt) {
    for (const block of initialPromptBlocks(text4)) {
      visitPart(scope, value, block.categoryId, block.ranges, block.tagName);
    }
  }
  for (const block of selectOutermostRanges(extractCompleteTagRangesMatching(text4, isToolDiscoveryBlockTag))) {
    visitPart(scope, value, "mcp", [{
      start: block.start,
      end: block.end
    }], block.tagName);
  }
  visitPart(scope, value, restCategory, rangesOutsideTagBlocks(text4, scope.isInitialUserPrompt ? isInitialPromptScaffoldTag : isToolDiscoveryBlockTag), void 0);
}
function wholeText(text4) {
  return text4.length > 0 ? [{
    start: 0,
    end: text4.length
  }] : [];
}
function visitPart(scope, value, categoryId, ranges, tagName) {
  if (ranges.length === 0) {
    return;
  }
  scope.visit({
    categoryId,
    messageIndex: scope.messageIndex,
    role: scope.role,
    contentPath: value.contentPath,
    text: value.text,
    valueKind: value.valueKind,
    toolName: value.toolName,
    tagName,
    ranges
  });
}
function initialPromptBlocks(text4) {
  const rendersUserInfo = extractCompleteTagRanges(text4, "user_info").length > 0;
  return INITIAL_PROMPT_BLOCKS.flatMap(block => block.rendersInUserInfo && !rendersUserInfo ? [] : extractCompleteTagRanges(text4, block.tagName).map(range2 => ({
    categoryId: block.categoryId,
    ranges: [{
      start: range2.start,
      end: range2.end
    }],
    tagName: block.tagName
  })));
}
var CONTENT_PATHS, CACHED_CONTENT_PATH_PARTS, INITIAL_PROMPT_BLOCKS;
var init_prompt_context_parts = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-context-parts.js"() {
    "use strict";

    init_prompt_blocks();
    init_prompt_context_message();
    init_prompt_tag_parsing();
    CONTENT_PATHS = [];
    CACHED_CONTENT_PATH_PARTS = 256;
    INITIAL_PROMPT_BLOCKS = [{
      tagName: "rules",
      categoryId: "rules",
      rendersInUserInfo: false
    }, {
      tagName: "agent_skills",
      categoryId: "skills",
      rendersInUserInfo: true
    }, {
      tagName: "available_subagent_models",
      categoryId: "subagents",
      rendersInUserInfo: true
    }, {
      tagName: "available_subagent_types",
      categoryId: "subagents",
      rendersInUserInfo: true
    }];
  }
});
function estimateStringTokenCount(str3) {
  return Math.round(str3.length / 4);
}
var init_token_estimate = __esm({
  "../agent-core/dist/token-estimate.js"() {
    "use strict";
  }
});
function promptContextUsageTree(nodes) {
  return new PromptContextUsageTree({
    schemaVersion: PROMPT_CONTEXT_USAGE_TREE_SCHEMA_VERSION,
    nodes
  });
}
function appendOverviewNode(nodes, params) {
  if (params.text.length === 0 || nodes.length >= PROMPT_CONTEXT_MAX_NODES) {
    return;
  }
  const {
    carrier
  } = params;
  nodes.push(new PromptContextNode({
    id: params.id,
    parentId: params.parentId,
    kind: params.kind,
    label: params.label,
    categoryId: params.categoryId,
    estimatedTokens: estimateStringTokenCount(params.text),
    characterCount: params.text.length,
    contentAvailable: carrier.kind !== "metadata",
    inlineContent: carriedText(carrier, params.text),
    source: carrier.kind === "blob" ? carrier.source : void 0
  }));
}
function carriedText(carrier, text4) {
  switch (carrier.kind) {
    case "blob":
      return carrier.inlineText ? text4 : void 0;
    case "inline":
      return text4.slice(0, PROMPT_CONTEXT_INLINE_CONTENT_CHARS);
    case "metadata":
      return void 0;
  }
}
var PROMPT_CONTEXT_INLINE_CONTENT_CHARS, PROMPT_CONTEXT_MAX_NODES;
var init_prompt_context_usage_nodes = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-context-usage-nodes.js"() {
    "use strict";

    init_agent_pb();
    init_token_estimate();
    init_prompt_context_usage_contract();
    PROMPT_CONTEXT_INLINE_CONTENT_CHARS = 4e4;
    PROMPT_CONTEXT_MAX_NODES = 4e3;
  }
});
var init_prompt_context_message_tree = __esm({
  "../agent-core/dist/prompt-context-usage/prompt-context-message-tree.js"() {
    "use strict";
  }
});
var init_dist7 = __esm({
  "../agent-core/dist/index.js"() {
    "use strict";

    init_context_injection();
    init_controlled3();
    init_remote2();
    init_steer_outbox();
    init_conversation_step_timing();
    init_domain_utils();
    init_goal_continuation();
    init_goal_pursuit_guidelines();
    init_interaction_listener();
    init_interaction_queries();
    init_interaction_query_ids();
    init_interaction_updates();
    init_mcp_auth_flow();
    init_categories();
    init_context_usage_report();
    init_context_usage_report_groups();
    init_prompt_blocks();
    init_prompt_context_message();
    init_prompt_context_message_tree();
    init_prompt_context_parts();
    init_prompt_context_usage_contract();
    init_prompt_context_usage_nodes();
    init_prompt_tag_parsing();
    init_token_estimate();
  }
});
function buildLocalSubagentLimitError(args) {
  return `Too many local subagents are already running (limit: ${args.maxRunning}). Wait for running subagents to finish (or collect background subagent results) before starting another one.`;
}
function extractAgentIdFromError(error3) {
  if (error3 instanceof SubagentHostError && error3.agentId) {
    return error3.agentId;
  }
  if (!error3 || typeof error3 !== "object") {
    return void 0;
  }
  const record3 = error3;
  if (typeof record3.agentId === "string") {
    return record3.agentId;
  }
  return void 0;
}
function getInFlightKey(args) {
  if (!args.toolCallId || !args.parentConversationId) {
    return void 0;
  }
  return [args.parentConversationId, args.toolCallId, args.resumeAgentId ?? "", args.forkAgentId ?? ""].join("\0");
}