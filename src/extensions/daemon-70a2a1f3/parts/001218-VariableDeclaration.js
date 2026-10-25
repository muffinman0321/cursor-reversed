var init_web_fetch = __esm({
  "../agent/dist/tools/core/web-fetch/web-fetch.js"() {
    "use strict";

    init_dist7();
    init_dist8();
    init_node2();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_web_fetch_tool_pb();
    init_zod();
    init_ip();
    init_common4();
    init_remote_hooks();
    init_web_fetch_review_gate();
    __addDisposableResource103 = function (env, value, async) {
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
    __disposeResources103 = (function (SuppressedError2) {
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
    MAX_CONTENT_SIZE = 1e5;
    baseParametersSchema = external_exports.object({
      url: external_exports.string().describe("The URL to fetch. The content will be converted to a readable markdown format.")
    });
    createWebFetchTool = (webFetchService, promptVersion, options2) => {
      promptVersion = promptVersion ?? "latest";
      const projectFolder = options2?.projectFolder;
      const osPlatform = options2?.osPlatform;
      const resourceAccessor = options2?.resourceAccessor;
      const reviewGate = options2?.createReviewGate?.(options2) ?? NO_WEB_FETCH_REVIEW;
      const parametersSchema30 = reviewGate.addParameters(baseParametersSchema);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource103(env_1, createSpan(parentCtx.withName("webFetchExecute")), false);
          const executeCore = async (ctx, args) => {
            let parsed;
            try {
              parsed = new URL(args.url);
            } catch {
              throw new ToolCallArgParseError("Invalid URL: must include http:// or https://");
            }
            if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
              throw new ToolCallArgParseError(`Invalid URL protocol: ${parsed.protocol} (must be http or https)`);
            }
            if (options2?.stripCredentialedUrls === true && (parsed.username !== "" || parsed.password !== "")) {
              parsed.username = "";
              parsed.password = "";
              args.url = parsed.toString();
            }
            const localRejection = getLocalNetworkRejectionMessage(parsed);
            if (localRejection) {
              throw new ToolCallArgParseError(localRejection);
            }
            const fetchArgs = new WebFetchArgs({
              url: args.url,
              toolCallId: meta.toolCallId
            });
            let smartModeClassifierAllowed = false;
            const enforceSmartModePreflight = async preflightCtx => {
              const outcome = await reviewGate.review(preflightCtx, {
                meta,
                args,
                parsedUrl: parsed
              });
              smartModeClassifierAllowed = outcome.classifierAllowed;
              return outcome.approval;
            };
            const runPreflightAndQuery = async preflightCtx => {
              const smartModeApproval = await enforceSmartModePreflight(preflightCtx);
              const skipApproval = smartModeApproval === void 0 && (smartModeClassifierAllowed || shouldSkipApproval(parsed));
              const response = await queryWebFetch(interactionHandler.listener, preflightCtx, fetchArgs, {
                skipApproval,
                smartModeApproval
              });
              if (response.result.case === "rejected") {
                throw new ToolCallRejectedError(response.result.value.reason || "User rejected the web fetch");
              }
            };
            const baseToolCall = new WebFetchToolCall({
              args: fetchArgs,
              result: void 0
            });
            return await interactionHandler.executeToolCall(ctx, createWebFetchToolCall(baseToolCall), meta.toolCallId, async innerCtx => {
              await runPreflightAndQuery(innerCtx);
              const fetchResult = await webFetchService(innerCtx, args.url, {
                toolCallId: meta.toolCallId
              });
              if (isWebFetchError(fetchResult)) {
                if (fetchResult.isTimeout) {
                  throw new ToolTimeoutError({
                    clientVisibleErrorMessage: fetchResult.error,
                    modelVisibleErrorMessage: fetchResult.error,
                    error: fetchResult.error
                  });
                }
                return new WebFetchResult({
                  result: {
                    case: "error",
                    value: new WebFetchError({
                      url: args.url,
                      error: fetchResult.error
                    })
                  }
                });
              }
              const contentBytes = Buffer.byteLength(fetchResult.content, "utf8");
              if (projectFolder && resourceAccessor && contentBytes > AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES) {
                const outputLocation = await writeToAgentToolsFile(ctx, resourceAccessor.get(writeExecutorResource), {
                  content: fetchResult.content,
                  projectDir: projectFolder,
                  osPlatform,
                  toolCallId: meta.toolCallId
                });
                if (outputLocation) {
                  return new WebFetchResult({
                    result: {
                      case: "success",
                      value: new WebFetchSuccess({
                        url: args.url,
                        markdown: fetchResult.content,
                        outputLocation
                      })
                    }
                  });
                }
              }
              const markdown = truncateContent(fetchResult.content, MAX_CONTENT_SIZE);
              return new WebFetchResult({
                result: {
                  case: "success",
                  value: new WebFetchSuccess({
                    url: args.url,
                    markdown
                  })
                }
              });
            }, result => createWebFetchToolCall(new WebFetchToolCall({
              ...baseToolCall,
              result
            })), meta.hookContextCollector);
          };
          const enableHookExec = Boolean(options2?.enableExecuteHookExec);
          if (options2?.resourceAccessor && enableHookExec) {
            const hookOptions = {
              resourceAccessor: options2.resourceAccessor,
              enableExecuteHookExec: options2.enableExecuteHookExec,
              configuredSteps: options2.configuredSteps,
              model: options2.model,
              hookContextCollector: meta.hookContextCollector
            };
            const wrappedExecute = withRemoteHooks({
              executeFn: executeCore,
              config: {
                toolName: "WebFetch",
                createToolInput: args => ({
                  url: args.url
                }),
                applyUpdatedInput: (args, input) => {
                  if (typeof input.url === "string") {
                    args.url = input.url;
                  }
                },
                createRejectedResult: (_args, reason) => new WebFetchResult({
                  result: {
                    case: "rejected",
                    value: new WebFetchRejected({
                      reason
                    })
                  }
                }),
                createSuccessOutput: (args, result) => {
                  const markdown = result.result.case === "success" ? result.result.value.markdown : "";
                  const truncatedContent = truncateContent(markdown, MAX_CONTENT_SIZE);
                  return {
                    status: "success",
                    url: args.url,
                    content_length: markdown.length,
                    content: truncatedContent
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
                        errorMessage: result.result.value.reason ?? "Web fetch rejected",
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
              options: hookOptions
            });
            return wrappedExecute(spanCtxt.ctx, stripCredentialsFromArgs(rawArgs, options2?.stripCredentialedUrls));
          }
          return executeCore(spanCtxt.ctx, stripCredentialsFromArgs(rawArgs, options2?.stripCredentialedUrls));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources103(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "success":
            {
              const successValue = result.result.value;
              if (successValue.outputLocation) {
                return createStringResult(`# Content from ${successValue.url}

` + describeOutputLocation(successValue.outputLocation));
              }
              const truncatedMarkdown = truncateContent(successValue.markdown, MAX_CONTENT_SIZE);
              return createStringResult(`# Content from ${successValue.url}

${truncatedMarkdown}`);
            }
          case "error":
            {
              const errorUrl = result.result.value.url;
              const errorMsg = result.result.value.error;
              if (errorUrl) {
                return createStringResult(`Error fetching URL ${errorUrl}: ${errorMsg}`);
              }
              return createStringResult(`Error: ${errorMsg}`);
            }
          case "rejected":
            return createStringResult(result.result.value.reason ? `Web fetch rejected: ${result.result.value.reason}` : "The web fetch was rejected by the user.");
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const _exhaustive = result.result;
              throw new Error(`Unhandled result case: ${_exhaustive}`);
            }
        }
      };
      const name17 = getToolName7(promptVersion);
      return createZodAgentTool("WEB_FETCH", {
        name: name17,
        descriptionGenerator: props => {
          const base = getDescription5(promptVersion, props.allTools, options2?.useMinimalHarness ?? false);
          return options2?.descriptionSuffix !== void 0 ? `${base}

${options2.descriptionSuffix}` : base;
        },
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createWebFetchToolCall(new WebFetchToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createWebFetchToolCall(new WebFetchToolCall({
              result: new WebFetchResult({
                result: {
                  case: "rejected",
                  value: new WebFetchRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          const errorMessage4 = (() => {
            if (error3 instanceof ToolCallError) {
              return error3.clientVisibleErrorMessage;
            }
            if (error3 instanceof Error) {
              const msg = error3.message ?? "";
              const m2 = /http_(\d{3})/i.exec(msg) ?? /\bstatus(?:\s*code)?\s*[:=]?\s*(\d{3})\b/i.exec(msg) ?? /\bHTTP\/\d(?:\.\d)?\s+(\d{3})\b/i.exec(msg);
              if (m2?.[1]) {
                return `Error fetching URL, status code: ${Number(m2[1])}`;
              }
            }
            return "An error occurred while fetching the URL";
          })();
          return createWebFetchToolCall(new WebFetchToolCall({
            result: new WebFetchResult({
              result: {
                case: "error",
                value: new WebFetchError({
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
var init_web_fetch2 = __esm({
  "../agent/dist/tools/core/web-fetch/index.js"() {
    "use strict";

    init_web_fetch();
  }
});
function createWebSearchToolCall(webSearchTool) {
  return new ToolCall({
    tool: {
      case: "webSearchToolCall",
      value: webSearchTool
    }
  });
}
function normalizeArgs(args) {
  return {
    searchTerm: args.search_term,
    explanation: args.explanation
  };
}
function getErrorMessage4(error3) {
  if (error3 instanceof Error) {
    return error3.message;
  }
  if (typeof error3 === "object" && error3 !== null && "message" in error3 && typeof error3.message === "string") {
    return error3.message;
  }
  return void 0;
}
function parseProviderStatusFromMessage(message) {
  const match2 = API_REQUEST_FAILED_STATUS_REGEX.exec(message);
  if (!match2) {
    return void 0;
  }
  const parsed = Number(match2[1]);
  return Number.isFinite(parsed) ? parsed : void 0;
}
function classifyWebSearchProviderError(error3) {
  const candidateMessages = [];
  const directMessage = getErrorMessage4(error3);
  if (directMessage !== void 0) {
    candidateMessages.push(directMessage);
  }
  const cause = typeof error3 === "object" && error3 !== null && "cause" in error3 ? error3.cause : void 0;
  const causeMessage = getErrorMessage4(cause);
  if (causeMessage !== void 0) {
    candidateMessages.push(causeMessage);
  }
  for (const message of candidateMessages) {
    const status = parseProviderStatusFromMessage(message);
    if (status === void 0) {
      continue;
    }
    if (status !== 429 && status < 500) {
      continue;
    }
    return new CustomToolCallError(ToolErrorClassification.PROVIDER_ERROR, {
      clientVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
      modelVisibleErrorMessage: "The web search provider returned an error; this may be temporary. Please try again.",
      error: `${message}. provider_status=${status}`
    });
  }
  return void 0;
}
function getParametersSchema6(variant) {
  switch (variant) {
    case "exa":
      return exaParametersSchema;
    default:
      {
        const _exhaustive = variant;
        throw new Error(`Unhandled web search tool variant: ${_exhaustive}`);
      }
  }
}
function createHookInput(args) {
  return {
    search_term: args.search_term,
    explanation: args.explanation
  };
}
function applyUpdatedHookInput(args, input) {
  if (typeof input.search_term === "string") {
    args.search_term = input.search_term;
  }
  if (typeof input.explanation === "string") {
    args.explanation = input.explanation;
  }
}
function resultToString11(result) {
  switch (result.result.case) {
    case "success":
      return result.result.value.references.map(ref => {
        const maybeUrl = ref.url !== void 0 && ref.url !== "" ? `
URL: ${ref.url}` : "";
        return `Title: ${ref.title}${maybeUrl}
Content: ${ref.chunk}
---
`;
      }).join("\n");
    case "error":
      return `Error: ${result.result.value.error}`;
    case "rejected":
      return result.result.value.reason ? `Web search rejected: ${result.result.value.reason}` : "The web search was rejected by the user.";
    case void 0:
      return "Unknown error";
    default:
      {
        const _exhaustive = result.result;
        throw new Error(`Unhandled result case: ${_exhaustive}`);
      }
  }
}
async function buildReferencesFromServiceResult(ctx, serviceResult, toolCallId, diskWriteCtx) {
  const references = [];
  const answer = serviceResult.answer !== void 0 && serviceResult.answer !== "" ? serviceResult.answer : void 0;
  if (answer !== void 0) {
    references.push({
      title: "Web search results",
      url: "",
      chunk: await capAnswer(ctx, answer, toolCallId, diskWriteCtx)
    });
  }
  for (const doc of serviceResult.documents) {
    let chunk;
    if (diskWriteCtx !== void 0) {
      const docBytes = Buffer.byteLength(doc.text, "utf8");
      if (docBytes > AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES) {
        const outputLocation = await writeToAgentToolsFile(ctx, diskWriteCtx.resourceAccessor.get(writeExecutorResource), {
          content: doc.text,
          projectDir: diskWriteCtx.projectFolder,
          osPlatform: diskWriteCtx.osPlatform,
          toolCallId,
          maxSize: WEB_SEARCH_MAX_FILE_SIZE
        });
        if (outputLocation) {
          chunk = describeOutputLocation(outputLocation, {
            leadText: "Full page text"
          }) + `
Use shell / grep / read_file on this path to inspect the page; no follow-up fetch is needed.`;
        }
      }
    }
    if (chunk === void 0) {
      if (answer !== void 0) {
        continue;
      }
      chunk = doc.text.slice(0, NO_DISK_INLINE_CAP_CHARS);
    }
    references.push({
      title: doc.title,
      url: doc.url,
      chunk
    });
  }
  return references;
}
async function capAnswer(ctx, answer, toolCallId, diskWriteCtx) {
  if (answer.length <= ANSWER_INLINE_CAP_CHARS) {
    return answer;
  }
  const outputLocation = diskWriteCtx !== void 0 ? await writeToAgentToolsFile(ctx, diskWriteCtx.resourceAccessor.get(writeExecutorResource), {
    content: answer,
    projectDir: diskWriteCtx.projectFolder,
    osPlatform: diskWriteCtx.osPlatform,
    toolCallId,
    maxSize: WEB_SEARCH_MAX_FILE_SIZE
  }) : void 0;
  const inline = answer.slice(0, ANSWER_INLINE_CAP_CHARS);
  if (outputLocation === void 0) {
    return `${inline}

[Answer truncated to ${ANSWER_INLINE_CAP_CHARS} characters; the full answer was ${answer.length} characters.]`;
  }
  const leadText = Buffer.byteLength(answer, "utf8") > WEB_SEARCH_MAX_FILE_SIZE ? `First ${WEB_SEARCH_MAX_FILE_SIZE} bytes of the answer` : "Full answer";
  return `${inline}

${describeOutputLocation(outputLocation, {
    leadText
  })}`;
}
function getToolName8(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "web_search";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "WebSearch";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function getRequiredConversationStartedDate(conversationStartedDate) {
  if (conversationStartedDate === void 0) {
    throw new Error("conversationStartedDate is required for WebSearch prompts with year guidance");
  }
  return conversationStartedDate;
}
function getBaseDescription(version4, useMinimalHarness, conversationStartedDate) {
  if (useMinimalHarness) {
    return "Search the web for up-to-date information and return snippets and URLs. Prefer this over shell for web searches because shell egress is more restricted.";
  }
  switch (version4) {
    case "gpt5-codex":
    case "codex-cloud":
      return "Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.";
    case "cursor-0226":
      return "Search web for real-time info on any topic; use for up-to-date facts not in training data, like current events or tech updates. Results include snippets and URLs.";
    case "dsv3-1205":
    case "dsv3-1018":
      return "Search the web for real-time information about any topic. Use this tool when you need up-to-date information that might not be available in your training data, or when you need to verify current facts. The search results will include relevant snippets and URLs from web pages. This is particularly useful for questions about current events, technology updates, or any topic that requires recent information.";
    case "latest":
    case "haiku":
      {
        const yearGuidance = buildWebSearchYearGuidance(getRequiredConversationStartedDate(conversationStartedDate));
        return `Search the web for real-time information about any topic. Returns summarized information from search results and relevant URLs.

Use this tool when you need up-to-date information that might not be available or correct in your training data, or when you need to verify current facts.
This includes queries about:
- Libraries, frameworks, and tools whose APIs, best practices, or usage instructions are frequently updated. ("How do I run Postgres in a container?")
- Current events or technology news. ("Which AI model is best for coding?")
- Informational queries similar to what you might Google ("kubernetes operator for mysql")

${yearGuidance}`;
      }
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
var __addDisposableResource104, __disposeResources104, API_REQUEST_FAILED_STATUS_REGEX, searchTermAlias, exaParametersSchema, NO_DISK_INLINE_CAP_CHARS, WEB_SEARCH_MAX_FILE_SIZE, ANSWER_INLINE_CAP_CHARS, createWebSearchTool;
var init_web_search = __esm({
  "../agent/dist/tools/core/web-search.js"() {
    "use strict";

    init_dist7();
    init_dist8();
    init_node2();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_web_search_tool_pb();
    init_dist3();
    init_zod();
    init_shim();
    init_common4();
    init_core2();
    init_remote_hooks();
    __addDisposableResource104 = function (env, value, async) {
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
    __disposeResources104 = (function (SuppressedError2) {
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
    API_REQUEST_FAILED_STATUS_REGEX = /\bAPI request failed:\s*(\d{3})\b/i;
    searchTermAlias = defineShim({
      name: "web_search_term_alias"
    });
    exaParametersSchema = external_exports.preprocess(raw => {
      if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
        return raw;
      }
      const input = raw;
      if (input.search_term === void 0) {
        const alias = typeof input.query === "string" ? input.query : typeof input.searchTerm === "string" ? input.searchTerm : void 0;
        if (alias !== void 0) {
          const {
            query,
            searchTerm,
            ...rest
          } = input;
          return reportShim(searchTermAlias.applied({
            ...rest,
            search_term: alias
          }, {
            log: {
              alias: typeof query === "string" ? "query" : "searchTerm"
            }
          })).value;
        }
      }
      return input;
    }, external_exports.object({
      search_term: external_exports.string().describe("The search term to look up on the web. Be specific and include relevant keywords for better results. For technical queries, include version numbers or dates if relevant."),
      explanation: external_exports.string().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
    }).transform(data => ({
      variant: "exa",
      search_term: data.search_term,
      explanation: data.explanation
    })));
    NO_DISK_INLINE_CAP_CHARS = 3e4;
    WEB_SEARCH_MAX_FILE_SIZE = 1024 * 1024 * 5;
    ANSWER_INLINE_CAP_CHARS = CHAR_HARD_LIMIT;
    createWebSearchTool = (webSearchService, promptVersion, options2) => {
      promptVersion = promptVersion ?? "latest";
      const variant = options2?.variant ?? "exa";
      const parametersSchema30 = getParametersSchema6(variant);
      const diskWriteCtx = options2?.projectFolder !== void 0 && options2?.resourceAccessor !== void 0 ? {
        projectFolder: options2.projectFolder,
        osPlatform: options2.osPlatform,
        resourceAccessor: options2.resourceAccessor
      } : void 0;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource104(env_1, createSpan(parentCtx.withName("webSearchExecute")), false);
          const executeCore = async (ctx, args) => {
            const normalized = normalizeArgs(args);
            const searchArgs = new WebSearchArgs({
              searchTerm: normalized.searchTerm,
              toolCallId: meta.toolCallId
            });
            const baseToolCall = new WebSearchToolCall({
              args: searchArgs,
              result: void 0
            });
            return await interactionHandler.executeToolCall(ctx, createWebSearchToolCall(baseToolCall), meta.toolCallId, async innerCtx => {
              const response = await queryWebSearch(interactionHandler.listener, innerCtx, searchArgs);
              if (response.result.case === "rejected") {
                throw new ToolCallRejectedError(response.result.value.reason || "User rejected the web search");
              }
              let serviceResult;
              try {
                serviceResult = await webSearchService(innerCtx, normalized, {
                  toolCallId: meta.toolCallId
                });
              } catch (error3) {
                throw classifyWebSearchProviderError(error3) ?? error3;
              }
              const references = await buildReferencesFromServiceResult(innerCtx, serviceResult, meta.toolCallId, diskWriteCtx);
              return new WebSearchResult({
                result: {
                  case: "success",
                  value: new WebSearchSuccess({
                    references
                  })
                }
              });
            }, result => createWebSearchToolCall(new WebSearchToolCall({
              ...baseToolCall,
              result
            })), meta.hookContextCollector);
          };
          const enableHookExec = Boolean(options2?.enableExecuteHookExec);
          if (options2?.resourceAccessor && enableHookExec) {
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
                toolName: "WebSearch",
                createToolInput: createHookInput,
                applyUpdatedInput: applyUpdatedHookInput,
                createRejectedResult: (_args, reason) => new WebSearchResult({
                  result: {
                    case: "rejected",
                    value: new WebSearchRejected({
                      reason
                    })
                  }
                }),
                createSuccessOutput: (_args, result) => {
                  const references = result.result.case === "success" ? result.result.value.references.map(ref => ({
                    title: ref.title,
                    url: ref.url,
                    chunk: ref.chunk
                  })) : [];
                  return {
                    status: "success",
                    references_count: references.length,
                    content: references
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
                        errorMessage: result.result.value.reason ?? "Web search rejected",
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
          __disposeResources104(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(resultToString11(result));
      };
      const name17 = getToolName8(promptVersion);
      return createZodAgentTool("WEB_SEARCH", {
        name: name17,
        descriptionGenerator: () => {
          const base = getBaseDescription(promptVersion, options2?.useMinimalHarness ?? false, options2?.conversationStartedDate);
          return options2?.descriptionSuffix !== void 0 ? `${base}

${options2.descriptionSuffix}` : base;
        },
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createWebSearchToolCall(new WebSearchToolCall())),
        render: render2,
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createWebSearchToolCall(new WebSearchToolCall({
              result: new WebSearchResult({
                result: {
                  case: "rejected",
                  value: new WebSearchRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof ToolCallError ? error3.clientVisibleErrorMessage : "An error occurred while searching the web";
          return createWebSearchToolCall(new WebSearchToolCall({
            result: new WebSearchResult({
              result: {
                case: "error",
                value: new WebSearchError({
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
function createXSearchToolCall(xSearchTool) {
  return new ToolCall({
    tool: {
      case: "xSearchToolCall",
      value: xSearchTool
    }
  });
}
function classifyXSearchServiceError(error3) {
  if (!(error3 instanceof XSearchServiceError)) {
    return void 0;
  }
  const status = error3.providerStatusCode;
  const classification = status === void 0 ? ToolErrorClassification.OTHER_ERROR : status === 400 ? ToolErrorClassification.INVALID_ARGS : ToolErrorClassification.PROVIDER_ERROR;
  return new CustomToolCallError(classification, {
    clientVisibleErrorMessage: error3.message,
    modelVisibleErrorMessage: error3.message,
    error: status === void 0 ? error3.message : `${error3.message}. provider_status=${status}`
  });
}
function normalizeHandles(handles) {
  return (handles ?? []).map(handle => handle.trim().replace(/^@/, "")).filter(Boolean);
}
function normalizeArgs2(args) {
  return {
    query: args.query.trim(),
    fromDate: args.from_date,
    toDate: args.to_date,
    allowedXHandles: normalizeHandles(args.allowed_x_handles),
    excludedXHandles: normalizeHandles(args.excluded_x_handles)
  };
}
function createHookInput2(args) {
  return {
    query: args.query,
    from_date: args.from_date,
    to_date: args.to_date,
    allowed_x_handles: args.allowed_x_handles,
    excluded_x_handles: args.excluded_x_handles
  };
}
function isStringArray(value) {
  return Array.isArray(value) && value.every(item => typeof item === "string");
}