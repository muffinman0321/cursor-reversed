function applyUpdatedHookInput2(args, input) {
  if (typeof input.query === "string") {
    args.query = input.query;
  }
  if (typeof input.from_date === "string") {
    args.from_date = input.from_date;
  }
  if (typeof input.to_date === "string") {
    args.to_date = input.to_date;
  }
  if (isStringArray(input.allowed_x_handles)) {
    args.allowed_x_handles = input.allowed_x_handles;
  }
  if (isStringArray(input.excluded_x_handles)) {
    args.excluded_x_handles = input.excluded_x_handles;
  }
}
function successToString(success) {
  const answer = success.answer.trim();
  const lines2 = [answer === "" ? "X search found no answer for this query." : answer];
  if (success.citations.length > 0) {
    lines2.push("", "Sources:");
    for (const citation of success.citations) {
      lines2.push(citation.title === "" ? `- ${citation.url}` : `- ${citation.title} (${citation.url})`);
    }
  }
  return lines2.join("\n");
}
function resultToString12(result) {
  switch (result.result.case) {
    case "success":
      return successToString(result.result.value);
    case "error":
      return `X search failed: ${result.result.value.error}`;
    case "rejected":
      return result.result.value.reason ? `X search rejected: ${result.result.value.reason}` : "The X search was rejected.";
    case void 0:
      return "Unknown error";
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
function getToolName9(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "x_search";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "XSearch";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
var __addDisposableResource105, __disposeResources105, X_SEARCH_MAX_HANDLES, ISO_DATE_PATTERN, XSearchServiceError, handleListSchema, dateSchema, parametersSchema26, DESCRIPTION2, createXSearchTool;
var init_x_search = __esm({
  "../agent/dist/tools/core/x-search.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_web_search_tool_pb();
    init_x_search_tool_pb();
    init_zod();
    init_common4();
    init_core2();
    init_remote_hooks();
    __addDisposableResource105 = function (env, value, async) {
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
    __disposeResources105 = (function (SuppressedError2) {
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
    X_SEARCH_MAX_HANDLES = 10;
    ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
    XSearchServiceError = class extends Error {
      constructor(message, providerStatusCode) {
        super(message);
        this.providerStatusCode = providerStatusCode;
        this.name = "XSearchServiceError";
      }
    };
    handleListSchema = description3 => external_exports.array(external_exports.string()).max(X_SEARCH_MAX_HANDLES).optional().describe(description3);
    dateSchema = description3 => external_exports.string().regex(ISO_DATE_PATTERN, "Use the YYYY-MM-DD format.").optional().describe(description3);
    parametersSchema26 = external_exports.object({
      query: external_exports.string().trim().min(1, "The query must not be empty.").describe("What to find on X, as a natural-language question or keywords. Include the names, handles, and topics that matter."),
      from_date: dateSchema("Optional start of the date range (YYYY-MM-DD, inclusive). Only posts on or after this date are searched."),
      to_date: dateSchema("Optional end of the date range (YYYY-MM-DD, inclusive). Only posts on or before this date are searched."),
      allowed_x_handles: handleListSchema(`Optional X handles to search exclusively, without the @ (at most ${X_SEARCH_MAX_HANDLES}). Cannot be combined with excluded_x_handles.`),
      excluded_x_handles: handleListSchema(`Optional X handles to leave out of the search, without the @ (at most ${X_SEARCH_MAX_HANDLES}). Cannot be combined with allowed_x_handles.`)
    }).refine(args => (args.allowed_x_handles?.length ?? 0) === 0 || (args.excluded_x_handles?.length ?? 0) === 0, {
      message: "Use allowed_x_handles or excluded_x_handles, not both.",
      path: ["excluded_x_handles"]
    });
    DESCRIPTION2 = `Search X (formerly Twitter) for posts, accounts, and threads. Returns a summarized answer with links to the posts it is based on.

Use this tool when the user asks what people are saying on X, what a specific account posted, how people reacted to news or a release, or for real-time discussion that web search is unlikely to cover. Prefer web search for documentation and general web pages.

Guidelines:
- Write \`query\` as a natural-language question or keywords, including the names, handles, and topics that matter.
- To search only certain accounts, list them in \`allowed_x_handles\`; to skip accounts, list them in \`excluded_x_handles\`. Use at most ${X_SEARCH_MAX_HANDLES} handles and only one of the two lists.
- To limit the time range, set \`from_date\` and/or \`to_date\` (YYYY-MM-DD).
- Cite the returned post links when you use them in your answer.`;
    createXSearchTool = (xSearchService, promptVersion, options2) => {
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource105(env_1, createSpan(parentCtx.withName("xSearchExecute")), false);
          const executeCore = async (ctx, args) => {
            const serviceArgs = normalizeArgs2(args);
            const baseToolCall = new XSearchToolCall({
              args: new XSearchArgs({
                query: serviceArgs.query,
                fromDate: serviceArgs.fromDate,
                toDate: serviceArgs.toDate,
                allowedXHandles: serviceArgs.allowedXHandles,
                excludedXHandles: serviceArgs.excludedXHandles
              }),
              result: void 0
            });
            return await interactionHandler.executeToolCall(ctx, createXSearchToolCall(baseToolCall), meta.toolCallId, async innerCtx => {
              const approval = await queryWebSearch(interactionHandler.listener, innerCtx, new WebSearchArgs({
                searchTerm: serviceArgs.query,
                toolCallId: meta.toolCallId
              }));
              if (approval.result.case === "rejected") {
                throw new ToolCallRejectedError(approval.result.value.reason || "User rejected the X search");
              }
              let serviceResult;
              try {
                serviceResult = await xSearchService(innerCtx, serviceArgs);
              } catch (error3) {
                throw classifyXSearchServiceError(error3) ?? error3;
              }
              return new XSearchResult({
                result: {
                  case: "success",
                  value: new XSearchSuccess({
                    answer: serviceResult.answer,
                    citations: serviceResult.citations.map(citation => new XSearchCitation({
                      url: citation.url,
                      title: citation.title
                    }))
                  })
                }
              });
            }, result => createXSearchToolCall(new XSearchToolCall({
              ...baseToolCall,
              result
            })), meta.hookContextCollector);
          };
          if (options2?.resourceAccessor && options2.enableExecuteHookExec) {
            const remoteHookOptions = {
              resourceAccessor: options2.resourceAccessor,
              enableExecuteHookExec: options2.enableExecuteHookExec,
              configuredSteps: options2.configuredSteps,
              model: options2.model,
              hookContextCollector: meta.hookContextCollector
            };
            const wrappedExecute = withRemoteHooks({
              executeFn: executeCore,
              config: {
                toolName: "XSearch",
                createToolInput: createHookInput2,
                applyUpdatedInput: applyUpdatedHookInput2,
                createRejectedResult: (_args, reason) => new XSearchResult({
                  result: {
                    case: "rejected",
                    value: new XSearchRejected({
                      reason
                    })
                  }
                }),
                createSuccessOutput: (_args, result) => {
                  const success = result.result.case === "success" ? result.result.value : void 0;
                  return {
                    status: "success",
                    answer: success?.answer ?? "",
                    citations: (success?.citations ?? []).map(citation => ({
                      url: citation.url,
                      title: citation.title
                    }))
                  };
                },
                getFailureInfo: result => {
                  switch (result.result.case) {
                    case "error":
                      return {
                        errorMessage: result.result.value.error,
                        failureType: "error"
                      };
                    case "rejected":
                      return {
                        errorMessage: result.result.value.reason || "X search rejected",
                        failureType: "permission_denied"
                      };
                    case "success":
                    case void 0:
                      return void 0;
                    default:
                      {
                        const _exhaustive = result.result;
                        throw new Error(`Unhandled result case: ${_exhaustive}`);
                      }
                  }
                }
              },
              requestContext: {
                toolCallId: meta.toolCallId
              },
              options: remoteHookOptions
            });
            return wrappedExecute(spanCtxt.ctx, rawArgs);
          }
          return executeCore(spanCtxt.ctx, rawArgs);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources105(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => createStringResult(resultToString12(result));
      return createZodAgentTool("X_SEARCH", {
        name: getToolName9(promptVersion),
        contextType: {
          type: "dynamic",
          conciseStaticContext: "Search X (Twitter) posts and accounts for real-time discussion and news."
        },
        descriptionGenerator: () => DESCRIPTION2,
        parameters: parametersSchema26,
        execute: withSafeParsedArgs(parametersSchema26, execute, createXSearchToolCall(new XSearchToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createXSearchToolCall(new XSearchToolCall({
              result: new XSearchResult({
                result: {
                  case: "rejected",
                  value: new XSearchRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof ToolCallError ? error3.clientVisibleErrorMessage : "An error occurred while searching X";
          return createXSearchToolCall(new XSearchToolCall({
            result: new XSearchResult({
              result: {
                case: "error",
                value: new XSearchError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
function isDroppableAdvertisedMcpTool(tool) {
  if (tool.dynamicToolMetaRole !== void 0) {
    return false;
  }
  if (isMcpInvocationToolName(tool.name)) {
    return false;
  }
  if (tool.mcpToolSource !== void 0) {
    return true;
  }
  return tool.toolIdentifier === "MCP";
}
function clampAdvertisedTools(tools, maxAdvertisedTools, loggingContext) {
  const total = tools.length;
  if (maxAdvertisedTools === void 0 || !Number.isFinite(maxAdvertisedTools) || maxAdvertisedTools < 0) {
    return {
      tools,
      total,
      limit: maxAdvertisedTools,
      dropped: 0,
      stillOverLimit: false
    };
  }
  const limit = Math.floor(maxAdvertisedTools);
  if (total <= limit) {
    return {
      tools,
      total,
      limit,
      dropped: 0,
      stillOverLimit: false
    };
  }
  const overflow = total - limit;
  const dropIndexes = new Set();
  for (let index = tools.length - 1; index >= 0; index--) {
    if (dropIndexes.size >= overflow) {
      break;
    }
    const tool = tools[index];
    if (tool !== void 0 && isDroppableAdvertisedMcpTool(tool)) {
      dropIndexes.add(index);
    }
  }
  const stillOverLimit = dropIndexes.size < overflow;
  if (dropIndexes.size === 0) {
    if (loggingContext !== void 0) {
      logger104.error(loggingContext, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
        total,
        limit,
        dropped: 0,
        stillOverLimit: true
      });
      if (loggingContext.get(metricsKey) !== void 0) {
        advertisedToolsClamped.increment(loggingContext, 1);
      }
    }
    return {
      tools,
      total,
      limit,
      dropped: 0,
      stillOverLimit: true
    };
  }
  const clamped = tools.filter((_2, index) => !dropIndexes.has(index));
  if (loggingContext !== void 0) {
    if (stillOverLimit) {
      logger104.error(loggingContext, "Advertised tool list still exceeds the limit after dropping every direct MCP tool", {
        total,
        limit,
        dropped: dropIndexes.size,
        stillOverLimit: true
      });
    } else {
      logger104.warn(loggingContext, "Advertised tool list clamped", {
        total,
        limit,
        dropped: dropIndexes.size
      });
    }
    if (loggingContext.get(metricsKey) !== void 0) {
      advertisedToolsClamped.increment(loggingContext, 1);
    }
  }
  return {
    tools: clamped,
    total,
    limit,
    dropped: dropIndexes.size,
    stillOverLimit
  };
}
var logger104, advertisedToolsClamped;
var init_clamp_advertised_tools = __esm({
  "../agent/dist/tools/mcp/clamp-advertised-tools.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_mcp_auth_invocation();
    logger104 = createLogger("@anysphere/agent:advertised-tools-clamp");
    advertisedToolsClamped = createCounter("agent.tools.total_clamped", {
      description: "Advertised tool lists sliced to maxAdvertisedTools by dropping trailing direct MCP tools"
    });
  }
});
function providerRank(tool) {
  if (prioritizedDirectMcpProviders.has(tool.providerIdentifier) || prioritizedDirectMcpProviders.has(tool.clientKey)) {
    return 0;
  }
  if (secondaryDirectMcpProviders.has(tool.providerIdentifier) || secondaryDirectMcpProviders.has(tool.clientKey)) {
    return 1;
  }
  return 2;
}
function countDroppedByProvider(droppedTools) {
  const droppedByProvider = {};
  for (const tool of droppedTools) {
    droppedByProvider[tool.providerIdentifier] = (droppedByProvider[tool.providerIdentifier] ?? 0) + 1;
  }
  return droppedByProvider;
}
function clampDirectMcpTools(tools, maxDirectMcpTools, loggingContext) {
  const original = tools.length;
  if (maxDirectMcpTools === void 0 || !Number.isFinite(maxDirectMcpTools) || maxDirectMcpTools < 0) {
    return {
      tools,
      original,
      retained: original,
      dropped: 0,
      droppedByProvider: {}
    };
  }
  const limit = Math.floor(maxDirectMcpTools);
  if (original <= limit) {
    return {
      tools,
      original,
      retained: original,
      dropped: 0,
      droppedByProvider: {}
    };
  }
  const sorted = [...tools].sort((left, right) => providerRank(left) - providerRank(right));
  const retainedTools = sorted.slice(0, limit);
  const droppedTools = sorted.slice(limit);
  const droppedByProvider = countDroppedByProvider(droppedTools);
  const result = {
    tools: retainedTools,
    original,
    retained: retainedTools.length,
    dropped: droppedTools.length,
    droppedByProvider
  };
  if (loggingContext !== void 0) {
    logger105.warn(loggingContext, "MCP direct-mode tool list clamped", {
      original: result.original,
      retained: result.retained,
      dropped: result.dropped,
      droppedByProvider,
      droppedToolNames: droppedTools.slice(0, MAX_LOGGED_DROPPED_TOOL_NAMES).map(tool => tool.name)
    });
    if (loggingContext.get(metricsKey) !== void 0) {
      mcpDirectModeClamped.increment(loggingContext, 1);
    }
  }
  return result;
}
var logger105, mcpDirectModeClamped, MAX_LOGGED_DROPPED_TOOL_NAMES, PRIORITIZED_DIRECT_MCP_PROVIDERS, SECONDARY_DIRECT_MCP_PROVIDERS, prioritizedDirectMcpProviders, secondaryDirectMcpProviders;
var init_clamp_direct_mcp_tools = __esm({
  "../agent/dist/tools/mcp/clamp-direct-mcp-tools.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist4();
    init_constants5();
    logger105 = createLogger("@anysphere/agent:mcp-direct-mode-clamp");
    mcpDirectModeClamped = createCounter("agent.mcp.direct_mode_clamped", {
      description: "Direct-mode MCP tool lists sliced down to maxDirectMcpTools before advertisement"
    });
    MAX_LOGGED_DROPPED_TOOL_NAMES = 50;
    PRIORITIZED_DIRECT_MCP_PROVIDERS = [...BROWSER_MCP_PROVIDER_IDS, CUSTOM_USER_TOOLS_PROVIDER_ID];
    SECONDARY_DIRECT_MCP_PROVIDERS = [CURSOR_SUBSCRIPTIONS_MCP_SERVER_NAME];
    prioritizedDirectMcpProviders = new Set(PRIORITIZED_DIRECT_MCP_PROVIDERS);
    secondaryDirectMcpProviders = new Set(SECONDARY_DIRECT_MCP_PROVIDERS);
  }
});
var NO_FETCH_MCP_RESOURCE_REVIEW;
var init_fetch_mcp_resource_review_gate = __esm({
  "../agent/dist/tools/mcp/fetch-mcp-resource-review-gate.js"() {
    "use strict";

    NO_FETCH_MCP_RESOURCE_REVIEW = {
      addParameters: schema2 => schema2,
      jsonSchemaProperties: {},
      review: async () => void 0
    };
  }
});
function createReadMcpResourceToolCall(args, result) {
  return new ToolCall({
    tool: {
      case: "readMcpResourceToolCall",
      value: new ReadMcpResourceToolCall({
        args,
        result
      })
    }
  });
}
function getFailureReasonForClassification(classification) {
  switch (classification) {
    case ToolErrorClassification.INVALID_ARGS:
      return FETCH_MCP_RESOURCE_FAILURE_REASONS.INVALID_ARGS;
    case ToolErrorClassification.TIMEOUT:
      return FETCH_MCP_RESOURCE_FAILURE_REASONS.TIMEOUT;
    case ToolErrorClassification.UNEXPECTED_ENVIRONMENT:
      return FETCH_MCP_RESOURCE_FAILURE_REASONS.UNEXPECTED_ENVIRONMENT;
    default:
      return FETCH_MCP_RESOURCE_FAILURE_REASONS.OTHER;
  }
}
var __addDisposableResource106, __disposeResources106, baseParametersSchema2, createFetchMcpResourceTool;