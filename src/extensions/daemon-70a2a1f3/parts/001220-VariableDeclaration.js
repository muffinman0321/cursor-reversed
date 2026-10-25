var init_fetch_mcp_resource = __esm({
  "../agent/dist/tools/mcp/fetch-mcp-resource.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_mcp_exec_pb();
    init_mcp_resource_tool_pb();
    init_dist16();
    init_zod();
    init_mcp_metrics();
    init_common4();
    init_core2();
    init_fetch_mcp_resource_review_gate();
    init_mcp_error_classification();
    init_mcp_output_spill();
    __addDisposableResource106 = function (env, value, async) {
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
    __disposeResources106 = (function (SuppressedError2) {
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
    baseParametersSchema2 = external_exports.object({
      server: external_exports.string(),
      uri: external_exports.string(),
      downloadPath: external_exports.string().optional()
    });
    createFetchMcpResourceTool = (resourceAccessor, options2 = {}) => {
      const name17 = options2.name ?? "FetchMcpResource";
      const mcpMode = options2.mcpMode ?? "legacy";
      const executor = resourceAccessor.get(readMcpResourceExecutorResource);
      const reviewGate = options2.createReviewGate?.(resourceAccessor, options2) ?? NO_FETCH_MCP_RESOURCE_REVIEW;
      const parametersSchema30 = reviewGate.addParameters(baseParametersSchema2);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource106(env_1, createSpan(parentCtx.withName("fetchMcpResourceExecute")), false);
          const startTime = Date.now();
          const args = rawArgs;
          const emitSuccessMetrics = (ctx, result) => {
            const durationMs2 = Date.now() - startTime;
            let responseBytes = 0;
            if (result.result.case === "success") {
              const successValue = result.result.value;
              const content = successValue.content;
              if (successValue.outputLocation !== void 0) {
                responseBytes = Number(successValue.outputLocation.sizeBytes);
              } else if (content?.case === "text") {
                responseBytes = Buffer.byteLength(content.value, "utf8");
              } else if (content?.case === "blob") {
                responseBytes = content.value.length;
              }
            }
            emitFetchMcpResourceMetrics(ctx, {
              mcpMode,
              durationMs: durationMs2,
              success: true,
              responseBytes
            });
          };
          const emitErrorMetrics = (ctx, failureReason, error3) => {
            const durationMs2 = Date.now() - startTime;
            emitFetchMcpResourceMetrics(ctx, {
              mcpMode,
              durationMs: durationMs2,
              success: false,
              failureReason
            });
            if (error3 !== void 0) {
              reportMcpMetaToolFailure(ctx, error3, {
                tool: "FetchMcpResource",
                failureReason,
                retryable: false,
                server: args.server,
                durationMs: durationMs2
              });
            }
          };
          const smartModeApproval = await reviewGate.review(spanCtxt.ctx, {
            meta,
            args,
            mcpMode
          });
          const baseToolCallArgs = new ReadMcpResourceExecArgs({
            server: args.server,
            uri: args.uri,
            downloadPath: args.downloadPath,
            toolCallId: meta.toolCallId,
            smartModeApproval
          });
          const toolCall = createReadMcpResourceToolCall(baseToolCallArgs);
          const execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, toolCall, meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            const result = await executor.execute(ctx, baseToolCallArgs, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            const resultCase = result.result.case;
            switch (resultCase) {
              case "success":
                {
                  const spilledResult = await spillLargeMcpResourceText({
                    ctx,
                    result,
                    resourceAccessor,
                    projectDir: options2.requestContext?.mcpFileSystemOptions?.workspaceProjectDir ?? options2.requestContext?.env?.projectFolder,
                    osPlatform: options2.requestContext?.env?.osVersion?.split(" ")[0],
                    toolCallId: meta.toolCallId
                  });
                  if (spilledResult.result.case === "error") {
                    const err = new Error(spilledResult.result.value.error);
                    emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.OTHER, err);
                    throw err;
                  }
                  emitSuccessMetrics(ctx, spilledResult);
                  return spilledResult;
                }
              case "error":
                {
                  const errorMsg = result.result.value.error;
                  const classification = classifyMcpErrorMessage(errorMsg);
                  if (classification !== void 0 && classification !== ToolErrorClassification.OTHER_ERROR) {
                    const err2 = new CustomToolCallError(classification, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                    emitErrorMetrics(ctx, getFailureReasonForClassification(classification), err2);
                    throw err2;
                  }
                  if (isMcpServerNotFoundError(errorMsg)) {
                    const err2 = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                    emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.SERVER_NOT_FOUND, err2);
                    throw err2;
                  }
                  if (/Server ".*" is not ready/i.test(errorMsg) || /Unknown resource/i.test(errorMsg) || /Resource not found/i.test(errorMsg)) {
                    const err2 = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                    emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.RESOURCE_NOT_FOUND, err2);
                    throw err2;
                  }
                  if (/Invalid URL/i.test(errorMsg)) {
                    const err2 = new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                    emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.INVALID_URL, err2);
                    throw err2;
                  }
                  const err = new Error(errorMsg);
                  emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.OTHER, err);
                  throw err;
                }
              case "rejected":
                {
                  const err = new ToolCallRejectedError(result.result.value.reason || "Read MCP resource rejected");
                  emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.REJECTED, err);
                  throw err;
                }
              case "notFound":
                {
                  const err = new ToolCallUnexpectedEnvironmentError(`MCP resource not found: ${result.result.value.uri}`);
                  emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.RESOURCE_NOT_FOUND, err);
                  throw err;
                }
              case void 0:
                {
                  const errorMsg = "Read MCP resource executor returned result without case";
                  const err = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                    error: errorMsg,
                    clientVisibleErrorMessage: errorMsg,
                    modelVisibleErrorMessage: "The MCP resource executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                  });
                  emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.UNEXPECTED_RESULT_CASE, err);
                  throw err;
                }
              default:
                {
                  const _exhaustive = resultCase;
                  const errorMsg = `Unexpected result case: ${_exhaustive}`;
                  const err = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                    error: errorMsg,
                    clientVisibleErrorMessage: errorMsg,
                    modelVisibleErrorMessage: errorMsg
                  });
                  emitErrorMetrics(ctx, FETCH_MCP_RESOURCE_FAILURE_REASONS.UNEXPECTED_RESULT_CASE, err);
                  throw err;
                }
            }
          }, result => createReadMcpResourceToolCall(baseToolCallArgs, result), meta.hookContextCollector);
          return execResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources106(env_1);
        }
      };
      const render2 = async (_ctx, execResult, _props) => {
        if (!execResult) {
          return createStringResult("Unknown error");
        }
        if (execResult.result.case === "error") {
          return createStringResult(`Error reading MCP resource: ${execResult.result.value.error}`);
        }
        if (execResult.result.case === "rejected") {
          return createStringResult(`Read MCP resource rejected: ${execResult.result.value.reason}`);
        }
        if (execResult.result.case === "notFound") {
          return createStringResult(`MCP resource not found: ${execResult.result.value.uri}`);
        }
        if (execResult.result.case !== "success") {
          return createStringResult("Unknown error");
        }
        const successResult3 = execResult.result.value;
        if (successResult3.downloadPath) {
          return createStringResult(`Resource downloaded to ${successResult3.downloadPath}`);
        }
        const name18 = successResult3.name || successResult3.uri;
        const description3 = successResult3.description ? ` - ${successResult3.description}` : "";
        const mimeType = successResult3.mimeType ? ` (${successResult3.mimeType})` : "";
        if (successResult3.outputLocation !== void 0) {
          const totalSize = Number(successResult3.outputLocation.sizeBytes);
          const lineCount = Number(successResult3.outputLocation.lineCount);
          const sizeStr = totalSize >= 1024 ? `${(totalSize / 1024).toFixed(1)} KB` : `${totalSize} bytes`;
          return createStringResult(`Resource: ${name18}${description3}${mimeType}

Large output has been written to: ${successResult3.outputLocation.filePath} (${sizeStr}, ${lineCount} lines)`);
        }
        let content = "";
        if (successResult3.content?.case === "text") {
          content = successResult3.content.value;
        } else if (successResult3.content?.case === "blob") {
          content = `[Binary content: ${successResult3.content.value.length} bytes]`;
        } else {
          content = "[No content available]";
        }
        return createStringResult(`Resource: ${name18}${description3}${mimeType}

${content}`);
      };
      return {
        toolIdentifier: "FETCH_MCP_RESOURCE",
        name: name17,
        descriptionGenerator: _props => "Reads a specific resource from an MCP server, identified by server name and resource URI. Optionally, set downloadPath (relative to the workspace) to save the resource to disk; when set, the resource will be downloaded and not returned to the model.",
        parameters: jsonSchema({
          type: "object",
          properties: {
            server: {
              type: "string",
              description: "The MCP server identifier"
            },
            uri: {
              type: "string",
              description: "The resource URI to read"
            },
            downloadPath: {
              type: "string",
              description: "Optional relative path in the workspace to save the resource to. When set, the resource is written to disk and is not returned to the model."
            },
            ...reviewGate.jsonSchemaProperties
          },
          required: ["server", "uri"]
        }),
        render: render2,
        execute: withSafeParsedArgs(parametersSchema30, execute, createReadMcpResourceToolCall(new ReadMcpResourceExecArgs())),
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createReadMcpResourceToolCall(new ReadMcpResourceExecArgs(), new ReadMcpResourceExecResult({
              result: {
                case: "rejected",
                value: new ReadMcpResourceRejected({
                  reason: error3.message
                })
              }
            }));
          }
          const errorMessage4 = error3 instanceof CustomToolCallError ? error3.modelVisibleErrorMessage : error3 instanceof Error ? error3.message : String(error3);
          return createReadMcpResourceToolCall(new ReadMcpResourceExecArgs(), new ReadMcpResourceExecResult({
            result: {
              case: "error",
              value: new ReadMcpResourceError({
                error: errorMessage4
              })
            }
          }));
        }
      };
    };
  }
});
function createListMcpResourcesToolCall(args, result) {
  return new ToolCall({
    tool: {
      case: "listMcpResourcesToolCall",
      value: new ListMcpResourcesToolCall({
        args,
        result
      })
    }
  });
}
var __addDisposableResource107, __disposeResources107, createListMcpResourcesTool;
var init_list_mcp_resources = __esm({
  "../agent/dist/tools/mcp/list-mcp-resources.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_mcp_exec_pb();
    init_mcp_resource_tool_pb();
    init_dist16();
    init_zod();
    init_common4();
    init_core2();
    init_mcp_error_classification();
    __addDisposableResource107 = function (env, value, async) {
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
    __disposeResources107 = (function (SuppressedError2) {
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
    createListMcpResourcesTool = (resourceAccessor, name17 = "ListMcpResources") => {
      const executor = resourceAccessor.get(listMcpResourcesExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource107(env_1, createSpan(parentCtx.withName("listMcpResourcesExecute")), false);
          const args = rawArgs;
          const baseArgs = new ListMcpResourcesExecArgs({
            server: args.server
          });
          const toolCall = createListMcpResourcesToolCall(baseArgs);
          const execResult = await interactionHandler.executeToolCall(spanCtxt.ctx, toolCall, meta.toolCallId, async ctx => {
            const execId = generateSeededUuid(meta.toolCallId);
            const result = await executor.execute(ctx, baseArgs, {
              execId,
              hookContextCollector: meta.hookContextCollector
            });
            const resultCase = result.result.case;
            switch (resultCase) {
              case "success":
                return result;
              case "error":
                {
                  const errorMsg = result.result.value.error;
                  const classification = classifyMcpErrorMessage(errorMsg);
                  if (classification !== void 0 && classification !== ToolErrorClassification.OTHER_ERROR) {
                    throw new CustomToolCallError(classification, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                  }
                  if (isMcpServerNotFoundError(errorMsg)) {
                    throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                      error: errorMsg,
                      clientVisibleErrorMessage: errorMsg,
                      modelVisibleErrorMessage: errorMsg
                    });
                  }
                  throw new Error(errorMsg);
                }
              case "rejected":
                throw new ToolCallRejectedError(result.result.value.reason || "List MCP resources rejected");
              case void 0:
                {
                  const errorMsg = "List MCP resources executor returned result without case";
                  throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                    error: errorMsg,
                    clientVisibleErrorMessage: errorMsg,
                    modelVisibleErrorMessage: "The MCP resources executor returned an empty result. This usually means the client is outdated or incompatible; update the client and retry."
                  });
                }
              default:
                {
                  const _exhaustive = resultCase;
                  const errorMsg = `Unexpected result case: ${_exhaustive}`;
                  throw new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                    error: errorMsg,
                    clientVisibleErrorMessage: errorMsg,
                    modelVisibleErrorMessage: errorMsg
                  });
                }
            }
          }, result => createListMcpResourcesToolCall(baseArgs, result), meta.hookContextCollector);
          return execResult;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources107(env_1);
        }
      };
      const render2 = async (_ctx, execResult, _props) => {
        if (!execResult) {
          return createStringResult("Unknown error");
        }
        if (execResult.result.case === "error") {
          return createStringResult(`Error listing MCP resources: ${execResult.result.value.error}`);
        }
        if (execResult.result.case === "rejected") {
          return createStringResult(`List MCP resources rejected: ${execResult.result.value.reason}`);
        }
        if (execResult.result.case !== "success") {
          return createStringResult("Unknown error");
        }
        const resources = execResult.result.value.resources;
        if (resources.length === 0) {
          return createStringResult("No MCP resources found.");
        }
        const resourceList = resources.map(resource => {
          const parts = [`\u2022 ${resource.name || resource.uri}`, resource.description ? ` - ${resource.description}` : "", ` (${resource.server})`, resource.mimeType ? ` [${resource.mimeType}]` : "", `
  URI: ${resource.uri}`];
          return parts.join("");
        }).join("\n");
        return createStringResult(`Found ${resources.length} MCP resource(s):
${resourceList}`);
      };
      return {
        toolIdentifier: "LIST_MCP_RESOURCES",
        name: name17,
        descriptionGenerator: _props => "List available resources from configured MCP servers. Each returned resource will include all standard MCP resource fields plus a 'server' field indicating which server the resource belongs to. MCP resources are _not_ the same as tools, so don't call this function to discover MCP tools.",
        parameters: jsonSchema({
          type: "object",
          properties: {
            server: {
              type: "string",
              description: "Optional server identifier to filter resources by. If not provided, resources from all servers will be returned."
            }
          },
          required: []
        }),
        render: render2,
        execute: withSafeParsedArgs(external_exports.object({
          server: external_exports.string().optional()
        }), execute, createListMcpResourcesToolCall(new ListMcpResourcesExecArgs())),
        serializeError: error3 => {
          if (error3 instanceof ToolCallRejectedError) {
            return createListMcpResourcesToolCall(new ListMcpResourcesExecArgs(), new ListMcpResourcesExecResult({
              result: {
                case: "rejected",
                value: new ListMcpResourcesRejected({
                  reason: error3.message
                })
              }
            }));
          }
          const errorMessage4 = error3 instanceof CustomToolCallError ? error3.modelVisibleErrorMessage : error3 instanceof Error ? error3.message : String(error3);
          return createListMcpResourcesToolCall(new ListMcpResourcesExecArgs(), new ListMcpResourcesExecResult({
            result: {
              case: "error",
              value: new ListMcpResourcesError({
                error: errorMessage4
              })
            }
          }));
        }
      };
    };
  }
});
function sliceLines(text4, startStr, endStr) {
  if ((startStr === void 0 || startStr === "") && (endStr === void 0 || endStr === "")) {
    return text4;
  }
  const lines2 = text4.split("\n");
  const start = startStr !== void 0 && startStr !== "" ? Math.max(0, parseInt(startStr, 10) - 1) : 0;
  const end = endStr !== void 0 && endStr !== "" ? Math.max(0, parseInt(endStr, 10) - 1) : lines2.length;
  return lines2.slice(start, end).join("\n");
}
function containsReferences(text4) {
  return REFERENCE_CHECK_PATTERN.test(text4);
}
function resolveReferences(text4, context2) {
  const withDeprecatedPromptErrors = text4.replace(/(?<!\\)\$PROMPT(?!_)(?:\s*\[\s*\d*\s*:\s*\d*\s*\])?(?![A-Za-z0-9_-])/g, "[Reference error: deprecated syntax, use $PROMPT_<user_message_id>]");
  REFERENCE_PATTERN.lastIndex = 0;
  const resolved = withDeprecatedPromptErrors.replace(REFERENCE_PATTERN, (_match, _variableName, promptId, subagentId, startStr, endStr) => {
    if (promptId !== void 0) {
      const promptText = context2.userPromptsById.get(promptId);
      if (promptText === void 0) {
        return `[Reference error: no prompt found for user message id ${promptId}]`;
      }
      return sliceLines(promptText, startStr, endStr);
    }
    if (subagentId !== void 0) {
      const responseText = context2.lastSeenSubagentResponses.get(subagentId);
      if (responseText === void 0) {
        return `[Reference error: no response found for subagent ${subagentId}]`;
      }
      return sliceLines(responseText, startStr, endStr);
    }
    return "[Reference error: invalid reference syntax]";
  });
  return resolved;
}
var REFERENCE_PATTERN, REFERENCE_CHECK_PATTERN;
var init_reference_resolver = __esm({
  "../agent/dist/tools/reference-resolver.js"() {
    "use strict";

    init_prompt_reference_contract();
    REFERENCE_PATTERN = new RegExp(String.raw`(?<!\\)\$(PROMPT_(${PROMPT_REFERENCE_ID_REGEX_SOURCE})|RESPONSE_([a-zA-Z0-9_-]+))(?![A-Za-z0-9_-])(?:\s*\[\s*(\d*)\s*:\s*(\d*)\s*\])?`, "g");
    REFERENCE_CHECK_PATTERN = new RegExp(String.raw`(?<!\\)\$(PROMPT(?!_)|PROMPT_${PROMPT_REFERENCE_ID_REGEX_SOURCE}|RESPONSE_[a-zA-Z0-9_-]+)(?![A-Za-z0-9_-])`);
  }
});
function createAttachmentsField(target) {
  return external_exports.array(external_exports.string()).optional().describe(`Optional array of file paths to image/video files to attach to your prompt to the ${target}. ` + ATTACHMENTS_FIELD_DESCRIPTION_SUFFIX);
}
function createTaskToolCall2(taskTool) {
  return new ToolCall({
    tool: {
      case: "taskToolCall",
      value: taskTool
    }
  });
}
function createGeneralPurposeTaskArgs(args) {
  return new TaskArgs({
    description: args.description,
    prompt: args.prompt,
    subagentType: new SubagentType({
      type: {
        case: "unspecified",
        value: new SubagentTypeUnspecified()
      }
    }),
    model: args.model,
    resume: args.resumeTaskId,
    agentId: args.agentId,
    respondingToMessageIds: args.respondingToMessageIds ?? [],
    mode: args.mode,
    attachments: args.attachments ?? []
  });
}
function getMetaParentResolvedModelId(parentModelInfo, options2) {
  return options2.parentRequestedModelName ?? parentModelInfo.modelName;
}
function createMetaParentTaskResult(params) {
  return new TaskResult({
    result: {
      case: "success",
      value: new TaskSuccess({
        conversationSteps: [],
        agentId: params.success.agentId,
        backgroundReason: params.success.backgroundReason,
        transcriptPath: params.success.transcriptPath,
        resultSuffix: params.resultSuffix
      })
    }
  });
}
function renderMetaParentTaskToolResult(params) {
  const {
    taskResult,
    action
  } = params;
  const result = taskResult.result;
  switch (result.case) {
    case "error":
      {
        const prefix = action === "create" ? "Failed to create agent" : "Failed to send prompt to agent";
        return createStringResult(`${prefix}: ${result.value.error}`);
      }
    case "success":
      {
        const taskId = result.value.agentId ?? "unknown";
        if (result.value.backgroundReason === SubagentBackgroundReason.QUEUED_FOLLOW_UP) {
          return createStringResult(`Failed to send prompt to agent: ${RUNNING_SUBAGENT_FOLLOWUP_ERROR}`);
        }
        const suffix = result.value.resultSuffix ? ` ${result.value.resultSuffix}` : "";
        if (action === "create") {
          return createStringResult(`Created agent with agent_id: ${taskId}. It is running in the background.${suffix}`);
        }
        return createStringResult(`Sent the prompt to agent_id: ${taskId}. It is running in the background.${suffix}`);
      }
    case void 0:
      return createStringResult("Agent response was empty.");
    default:
      return createStringResult("Unknown agent response.");
  }
}
function parseMetaParentCompletionBlocks(text4) {
  const matches = [];
  for (const match2 of text4.matchAll(META_PARENT_COMPLETION_BLOCK_PATTERN)) {
    const block = match2[1];
    if (block === void 0) {
      continue;
    }
    const responseSeparatorIndex = block.indexOf(RESPONSE_SEPARATOR);
    const resultSeparatorIndex = block.indexOf(RESULT_SEPARATOR);
    const separatorIndex = responseSeparatorIndex !== -1 ? responseSeparatorIndex : resultSeparatorIndex;
    const separator = responseSeparatorIndex !== -1 ? RESPONSE_SEPARATOR : RESULT_SEPARATOR;
    if (separatorIndex === -1) {
      continue;
    }
    const header = block.slice(0, separatorIndex);
    const resultText = block.slice(separatorIndex + separator.length);
    const taskId = header.split("\n").find(line => line.startsWith("agent_id: "))?.slice("agent_id: ".length).trim();
    if (taskId === void 0 || taskId.length === 0) {
      continue;
    }
    matches.push({
      taskId,
      resultText: resultText.trimEnd()
    });
  }
  return matches;
}
async function collectLastSeenSubagentResponses(ctx, stateHandler) {
  const lastSeenResponses = new Map();
  for (let i = stateHandler.turns.length - 1; i >= 0; i--) {
    const turn = await stateHandler.turns[i].get(ctx);
    if (!(turn instanceof AgentConversationTurnHandle)) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    if (userMessage.isSimulatedMsg !== true || userMessage.simulatedMsgReason !== SimulatedMsgReason.BACKGROUND_TASK_COMPLETION) {
      continue;
    }
    const messageText = userMessage.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    const completionBlocks = parseMetaParentCompletionBlocks(messageText);
    for (const completion of completionBlocks) {
      if (!lastSeenResponses.has(completion.taskId)) {
        lastSeenResponses.set(completion.taskId, completion.resultText);
      }
    }
  }
  return lastSeenResponses;
}
async function resolveMetaParentPrompt(args) {
  const {
    parentCtx,
    prompt,
    stateHandler
  } = args;
  if (stateHandler === void 0 || !containsReferences(prompt)) {
    return prompt;
  }
  const refContext = {
    userPromptsById: await stateHandler.getUserPromptTextsByReferenceId(parentCtx),
    lastSeenSubagentResponses: await collectLastSeenSubagentResponses(parentCtx, stateHandler)
  };
  return resolveReferences(prompt, refContext);
}
async function resolveMetaParentThreading(args) {
  const {
    parentCtx,
    stateHandler,
    respondingToMessageIds,
    preferredThreadId
  } = args;
  if (stateHandler === void 0) {
    return {
      matches: [],
      threadId: preferredThreadId
    };
  }
  const matches = await stateHandler.resolvePromptReferenceUserMessageMatches(parentCtx, respondingToMessageIds);
  const threadId = await stateHandler.resolveCanonicalThreadIdForPromptReferenceMatches(parentCtx, matches, preferredThreadId !== void 0 ? [preferredThreadId] : []);
  return {
    matches,
    threadId
  };
}
function getTaskResultAgentId(taskResult) {
  return taskResult.result.case === "success" ? taskResult.result.value.agentId : void 0;
}