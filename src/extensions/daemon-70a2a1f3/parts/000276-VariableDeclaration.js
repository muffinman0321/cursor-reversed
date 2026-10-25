var init_hook_executor = __esm({
  "../agent-exec/dist/hook-executor.js"() {
    "use strict";

    init_dist6();
    init_exec_pb();
    init_hooks_pb();
    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    hookExecutorResource = createResource(RESOURCE_NAMES.hookExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("executeHookArgs"), createClientDeserializer("executeHookResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("executeHookArgs"), createClientSerializer("executeHookResult")));
    });
    LocalHookExecutorImpl = class {
      constructor(hookExecutor) {
        this.hookExecutor = hookExecutor;
      }
      hasFailClosedHooksForStep(step, toolName) {
        return this.hookExecutor.hasFailClosedHooksForStep?.(step, toolName) ?? false;
      }
      async execute(_ctx, args) {
        const request3 = args.request;
        if (!request3) {
          return new ExecuteHookResult({
            response: void 0
          });
        }
        switch (request3.request.case) {
          case "preCompact":
            {
              const preCompactQuery = request3.request.value;
              const hookRequest = {
                conversation_id: preCompactQuery.conversationId ?? "",
                generation_id: preCompactQuery.generationId ?? "",
                model: preCompactQuery.model ?? "",
                ...toBaseHookModelFields(preCompactQuery),
                trigger: preCompactQuery.trigger === "manual" ? "manual" : "auto",
                context_usage_percent: preCompactQuery.contextUsagePercent,
                context_tokens: Number(preCompactQuery.contextTokens),
                context_window_size: Number(preCompactQuery.contextWindowSize),
                message_count: preCompactQuery.messageCount,
                messages_to_compact: preCompactQuery.messagesToCompact,
                is_first_compaction: preCompactQuery.isFirstCompaction
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.preCompact, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "preCompact",
                    value: new PreCompactRequestResponse({
                      userMessage: response?.user_message
                    })
                  }
                })
              });
            }
          case "subagentStart":
            {
              const subagentStartQuery = request3.request.value;
              const hookRequest = {
                conversation_id: subagentStartQuery.conversationId ?? "",
                generation_id: subagentStartQuery.generationId ?? "",
                model: subagentStartQuery.model ?? "",
                ...toBaseHookModelFields(subagentStartQuery),
                subagent_id: subagentStartQuery.subagentId,
                subagent_type: subagentStartQuery.subagentType,
                task: subagentStartQuery.task,
                parent_conversation_id: subagentStartQuery.parentConversationId,
                tool_call_id: subagentStartQuery.toolCallId,
                subagent_model: subagentStartQuery.subagentModel,
                is_parallel_worker: subagentStartQuery.isParallelWorker,
                git_branch: subagentStartQuery.gitBranch
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.subagentStart, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "subagentStart",
                    value: new SubagentStartRequestResponse({
                      permission: response?.permission,
                      userMessage: response?.user_message,
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          case "subagentStop":
            {
              const subagentStopQuery = request3.request.value;
              const hookRequest = {
                conversation_id: subagentStopQuery.conversationId ?? "",
                generation_id: subagentStopQuery.generationId ?? "",
                model: subagentStopQuery.model ?? "",
                ...toBaseHookModelFields(subagentStopQuery),
                subagent_id: subagentStopQuery.subagentId,
                subagent_type: subagentStopQuery.subagentType,
                status: subagentStopQuery.status,
                duration_ms: Number(subagentStopQuery.durationMs),
                summary: subagentStopQuery.summary,
                parent_conversation_id: subagentStopQuery.parentConversationId,
                message_count: subagentStopQuery.messageCount,
                tool_call_count: subagentStopQuery.toolCallCount,
                error_message: subagentStopQuery.errorMessage,
                modified_files: subagentStopQuery.modifiedFiles,
                git_branch: subagentStopQuery.gitBranch,
                loop_count: subagentStopQuery.loopCount ?? 0,
                task: subagentStopQuery.task,
                description: subagentStopQuery.description,
                ...(subagentStopQuery.childConversationId ? {
                  child_conversation_id: subagentStopQuery.childConversationId
                } : {})
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.subagentStop, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "subagentStop",
                    value: new SubagentStopRequestResponse({
                      followupMessage: response?.followup_message,
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          case "beforeSubmitPrompt":
            {
              const beforeSubmitPromptQuery = request3.request.value;
              const response = await this.hookExecutor.executeHookForStep(HookStep.beforeSubmitPrompt, {
                conversation_id: beforeSubmitPromptQuery.conversationId ?? "",
                generation_id: beforeSubmitPromptQuery.generationId ?? "",
                model: beforeSubmitPromptQuery.model ?? "",
                ...toBaseHookModelFields(beforeSubmitPromptQuery),
                prompt: beforeSubmitPromptQuery.prompt,
                attachments: protoAttachmentsToPromptAttachments(beforeSubmitPromptQuery.attachments),
                composer_mode: beforeSubmitPromptQuery.composerMode
              });
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "beforeSubmitPrompt",
                    value: new BeforeSubmitPromptRequestResponse({
                      continue: response?.continue,
                      userMessage: response?.user_message,
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          case "afterAgentResponse":
            {
              const afterAgentResponseQuery = request3.request.value;
              await this.hookExecutor.executeHookForStep(HookStep.afterAgentResponse, {
                conversation_id: afterAgentResponseQuery.conversationId ?? "",
                generation_id: afterAgentResponseQuery.generationId ?? "",
                model: afterAgentResponseQuery.model ?? "",
                ...toBaseHookModelFields(afterAgentResponseQuery),
                text: afterAgentResponseQuery.text,
                input_tokens: afterAgentResponseQuery.inputTokens !== void 0 ? Number(afterAgentResponseQuery.inputTokens) : void 0,
                output_tokens: afterAgentResponseQuery.outputTokens !== void 0 ? Number(afterAgentResponseQuery.outputTokens) : void 0,
                cache_read_tokens: afterAgentResponseQuery.cacheReadTokens !== void 0 ? Number(afterAgentResponseQuery.cacheReadTokens) : void 0,
                cache_write_tokens: afterAgentResponseQuery.cacheWriteTokens !== void 0 ? Number(afterAgentResponseQuery.cacheWriteTokens) : void 0
              });
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "afterAgentResponse",
                    value: new AfterAgentResponseRequestResponse()
                  }
                })
              });
            }
          case "afterAgentThought":
            {
              const afterAgentThoughtQuery = request3.request.value;
              await this.hookExecutor.executeHookForStep(HookStep.afterAgentThought, {
                conversation_id: afterAgentThoughtQuery.conversationId ?? "",
                generation_id: afterAgentThoughtQuery.generationId ?? "",
                model: afterAgentThoughtQuery.model ?? "",
                ...toBaseHookModelFields(afterAgentThoughtQuery),
                text: afterAgentThoughtQuery.text,
                duration_ms: afterAgentThoughtQuery.durationMs !== void 0 ? Number(afterAgentThoughtQuery.durationMs) : void 0
              });
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "afterAgentThought",
                    value: new AfterAgentThoughtRequestResponse()
                  }
                })
              });
            }
          case "stop":
            {
              const stopQuery = request3.request.value;
              const response = await this.hookExecutor.executeHookForStep(HookStep.stop, {
                conversation_id: stopQuery.conversationId ?? "",
                generation_id: stopQuery.generationId ?? "",
                model: stopQuery.model ?? "",
                ...toBaseHookModelFields(stopQuery),
                status: stopQuery.status,
                loop_count: stopQuery.loopCount,
                input_tokens: stopQuery.inputTokens !== void 0 ? Number(stopQuery.inputTokens) : void 0,
                output_tokens: stopQuery.outputTokens !== void 0 ? Number(stopQuery.outputTokens) : void 0,
                cache_read_tokens: stopQuery.cacheReadTokens !== void 0 ? Number(stopQuery.cacheReadTokens) : void 0,
                cache_write_tokens: stopQuery.cacheWriteTokens !== void 0 ? Number(stopQuery.cacheWriteTokens) : void 0
              });
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "stop",
                    value: new StopRequestResponse({
                      followupMessage: response?.followup_message
                    })
                  }
                })
              });
            }
          case "preToolUse":
            {
              const preToolUseQuery = request3.request.value;
              const toolInput = preToolUseQuery.toolInput ? preToolUseQuery.toolInput.toJson() : {};
              const hookRequest = {
                conversation_id: preToolUseQuery.conversationId ?? "",
                generation_id: preToolUseQuery.generationId ?? "",
                model: preToolUseQuery.model ?? "",
                ...toBaseHookModelFields(preToolUseQuery),
                ...(preToolUseQuery.parentToolCallId ? {
                  parent_tool_call_id: preToolUseQuery.parentToolCallId
                } : {}),
                tool_name: preToolUseQuery.toolName,
                tool_input: toolInput,
                tool_use_id: preToolUseQuery.toolUseId,
                cwd: preToolUseQuery.cwd
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.preToolUse, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "preToolUse",
                    value: new PreToolUseRequestResponse({
                      permission: response?.permission,
                      userMessage: response?.user_message,
                      agentMessage: response?.agent_message,
                      updatedInput: response?.updated_input ? JSON.stringify(response.updated_input) : void 0,
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          case "postToolUse":
            {
              const postToolUseQuery = request3.request.value;
              const toolInput = postToolUseQuery.toolInput ? postToolUseQuery.toolInput.toJson() : {};
              const hookRequest = {
                conversation_id: postToolUseQuery.conversationId ?? "",
                generation_id: postToolUseQuery.generationId ?? "",
                model: postToolUseQuery.model ?? "",
                ...toBaseHookModelFields(postToolUseQuery),
                ...(postToolUseQuery.parentToolCallId ? {
                  parent_tool_call_id: postToolUseQuery.parentToolCallId
                } : {}),
                tool_name: postToolUseQuery.toolName,
                tool_input: toolInput,
                tool_output: postToolUseQuery.toolOutput,
                duration: Number(postToolUseQuery.durationMs),
                tool_use_id: postToolUseQuery.toolUseId,
                cwd: postToolUseQuery.cwd
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.postToolUse, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "postToolUse",
                    value: new PostToolUseRequestResponse({
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          case "postToolUseFailure":
            {
              const postToolUseFailureQuery = request3.request.value;
              const toolInput = postToolUseFailureQuery.toolInput ? postToolUseFailureQuery.toolInput.toJson() : {};
              const hookRequest = {
                conversation_id: postToolUseFailureQuery.conversationId ?? "",
                generation_id: postToolUseFailureQuery.generationId ?? "",
                model: postToolUseFailureQuery.model ?? "",
                ...toBaseHookModelFields(postToolUseFailureQuery),
                ...(postToolUseFailureQuery.parentToolCallId ? {
                  parent_tool_call_id: postToolUseFailureQuery.parentToolCallId
                } : {}),
                tool_name: postToolUseFailureQuery.toolName,
                tool_input: toolInput,
                error_message: postToolUseFailureQuery.errorMessage,
                failure_type: postToolUseFailureQuery.failureType,
                duration: Number(postToolUseFailureQuery.durationMs),
                tool_use_id: postToolUseFailureQuery.toolUseId,
                is_interrupt: postToolUseFailureQuery.isInterrupt
              };
              const response = await this.hookExecutor.executeHookForStep(HookStep.postToolUseFailure, hookRequest);
              return new ExecuteHookResult({
                response: new ExecuteHookResponse({
                  response: {
                    case: "postToolUseFailure",
                    value: new PostToolUseFailureRequestResponse({
                      additionalContext: response?.additional_context
                    })
                  }
                })
              });
            }
          default:
            return new ExecuteHookResult({
              response: void 0
            });
        }
      }
    };
  }
});
var execHookConversationIdKey, execHookGenerationIdKey, execHookModelKey, execHookWorkspaceRootsKey;
var init_hook_metadata = __esm({
  "../agent-exec/dist/hook-metadata.js"() {
    "use strict";

    init_dist();
    execHookConversationIdKey = createKey(Symbol("execHookConversationId"), void 0);
    execHookGenerationIdKey = createKey(Symbol("execHookGenerationId"), void 0);
    execHookModelKey = createKey(Symbol("execHookModel"), void 0);
    execHookWorkspaceRootsKey = createKey(Symbol("execHookWorkspaceRoots"), void 0);
  }
});
var lsExecutorResource;
var init_ls = __esm({
  "../agent-exec/dist/ls.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    lsExecutorResource = createResource(RESOURCE_NAMES.lsExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("lsArgs"), createClientDeserializer("lsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("lsArgs"), createClientSerializer("lsResult")));
    });
  }
});
function supportsInteractiveMcpAuth(serverIdentifier) {
  return !NON_AUTHENTICATABLE_MCP_PROVIDER_IDS.has(serverIdentifier);
}
function encodeMcpMetaJson(meta) {
  if (meta === void 0 || Object.keys(meta).length === 0) {
    return void 0;
  }
  try {
    return JSON.stringify(meta);
  } catch {
    return void 0;
  }
}
function buildMcpToolFileContent(tool) {
  return {
    name: tool.toolName,
    description: tool.description,
    arguments: tool.inputSchema,
    outputSchema: tool.outputSchema,
    plugin: tool.plugin,
    marketplace: tool.marketplace,
    pluginId: tool.pluginId,
    marketplaceId: tool.marketplaceId
  };
}
function parseMcpInputSchemaJson(inputSchemaJson) {
  if (inputSchemaJson === void 0) {
    return void 0;
  }
  try {
    return JSON.parse(inputSchemaJson);
  } catch {
    return void 0;
  }
}
function parseMcpOutputSchemaJson(outputSchemaJson) {
  return parseMcpInputSchemaJson(outputSchemaJson);
}
function mcpInputSchemaToJson(tool) {
  return parseMcpInputSchemaJson(tool.inputSchemaJson) ?? tool.inputSchema?.toJson();
}
function isFullMcpLeaseInvalidation(e) {
  return e === void 0 || e.serverIdentifiers === void 0;
}
function mergeMcpLeaseEvents(...events) {
  const [a, b2] = events;
  if (events.length < 2) {
    return a;
  }
  if (isFullMcpLeaseInvalidation(b2)) {
    return {
      serverIdentifiers: void 0,
      reason: a?.reason ?? b2?.reason
    };
  }
  if (a === void 0) {
    return b2;
  }
  if (isFullMcpLeaseInvalidation(a)) {
    return {
      serverIdentifiers: void 0,
      reason: a.reason ?? b2?.reason
    };
  }
  return {
    serverIdentifiers: [...new Set([...(a.serverIdentifiers ?? []), ...(b2?.serverIdentifiers ?? [])])],
    reason: a.reason ?? b2?.reason
  };
}
function mcpServerUnavailableReason(status) {
  switch (status) {
    case "needsAuth":
      return "This MCP server requires authentication before its tools can be used.";
    case "error":
      return "This MCP server failed during live tool discovery. Its tools are unavailable until the connection is fixed.";
    case "loading":
      return "This MCP server is still loading; tools may not be available yet.";
    default:
      return void 0;
  }
}
function mcpClientStateToServerStatus(state) {
  switch (state.kind) {
    case "ready":
      return "connected";
    case "requires_authentication":
      return "needsAuth";
    case "error":
      return "error";
    default:
      return "loading";
  }
}
var CURSOR_PLAYWRIGHT_PROVIDER_ID, CURSOR_IDE_BROWSER_PROVIDER_ID, CURSOR_SELF_CONTROL_PROVIDER_ID, CUSTOM_USER_TOOLS_PROVIDER_ID, NON_AUTHENTICATABLE_MCP_PROVIDER_IDS, CURSOR_DYNAMIC_TOOLS_NAMESPACE, BROWSER_MCP_PROVIDER_IDS, McpLeaseChangeReason, mcpExecutorResource, listMcpResourcesExecutorResource, readMcpResourceExecutorResource, mcpStateExecutorResource;
var init_mcp2 = __esm({
  "../agent-exec/dist/mcp.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    CURSOR_PLAYWRIGHT_PROVIDER_ID = "cursor-browser-extension";
    CURSOR_IDE_BROWSER_PROVIDER_ID = "cursor-ide-browser";
    CURSOR_SELF_CONTROL_PROVIDER_ID = "cursor-dev-control";
    CUSTOM_USER_TOOLS_PROVIDER_ID = "custom-user-tools";
    NON_AUTHENTICATABLE_MCP_PROVIDER_IDS = new Set(["cursor-app-control", "cursor-backend-control", CURSOR_PLAYWRIGHT_PROVIDER_ID, CURSOR_IDE_BROWSER_PROVIDER_ID, CURSOR_SELF_CONTROL_PROVIDER_ID, CUSTOM_USER_TOOLS_PROVIDER_ID, "fsd", "cursor-subscriptions", "cursor-cloud", "suggestions", "Cursor Slack Tools", "Cursor Automation Tools"]);
    CURSOR_DYNAMIC_TOOLS_NAMESPACE = "cursor";
    BROWSER_MCP_PROVIDER_IDS = new Set([CURSOR_SELF_CONTROL_PROVIDER_ID, CURSOR_IDE_BROWSER_PROVIDER_ID]);
    (function (McpLeaseChangeReason2) {
      McpLeaseChangeReason2["Snapshots"] = "cursor_mcp_lease_snapshot_store";
      McpLeaseChangeReason2["Status"] = "cursor_mcp_lease_server_status";
      McpLeaseChangeReason2["Settings"] = "cursor_mcp_lease_settings";
      McpLeaseChangeReason2["Providers"] = "cursor_mcp_lease_providers";
      McpLeaseChangeReason2["Unknown"] = "cursor_mcp_lease_unknown";
    })(McpLeaseChangeReason || (McpLeaseChangeReason = {}));
    mcpExecutorResource = createResource(RESOURCE_NAMES.mcpExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("mcpArgs"), createClientDeserializer("mcpResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("mcpArgs"), createClientSerializer("mcpResult")));
    });
    listMcpResourcesExecutorResource = createResource(RESOURCE_NAMES.listMcpResourcesExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("listMcpResourcesExecArgs"), createClientDeserializer("listMcpResourcesExecResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("listMcpResourcesExecArgs"), createClientSerializer("listMcpResourcesExecResult")));
    });
    readMcpResourceExecutorResource = createResource(RESOURCE_NAMES.readMcpResourceExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("readMcpResourceExecArgs"), createClientDeserializer("readMcpResourceExecResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("readMcpResourceExecArgs"), createClientSerializer("readMcpResourceExecResult")));
    });
    mcpStateExecutorResource = createResource(RESOURCE_NAMES.mcpStateExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("mcpStateExecArgs"), createClientDeserializer("mcpStateExecResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("mcpStateExecArgs"), createClientSerializer("mcpStateExecResult")));
    });
  }
});
var mcpAllowlistPrecheckExecutorResource;
var init_mcp_allowlist_precheck = __esm({
  "../agent-exec/dist/mcp-allowlist-precheck.js"() {
    "use strict";

    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    init_mcp_allowlist_precheck_exec_pb();
    mcpAllowlistPrecheckExecutorResource = createResource(RESOURCE_NAMES.mcpAllowlistPrecheckExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("mcpAllowlistPrecheckArgs"), createClientDeserializer("mcpAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("mcpAllowlistPrecheckArgs"), createClientSerializer("mcpAllowlistPrecheckResult")));
    });
  }
});
function parseMcpToolNameFromDiskDefinitionJson(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    if (typeof parsed.name === "string" && parsed.name.length > 0) {
      return parsed.name;
    }
    if (typeof parsed.toolName === "string" && parsed.toolName.length > 0) {
      return parsed.toolName;
    }
    return void 0;
  } catch {
    return void 0;
  }
}
var MCP_DISK_CATALOG_MCPS_DIR, MCP_DISK_CATALOG_TOOLS_DIR;
var init_mcp_disk_catalog = __esm({
  "../agent-exec/dist/mcp-disk-catalog.js"() {
    "use strict";

    MCP_DISK_CATALOG_MCPS_DIR = "mcps";
    MCP_DISK_CATALOG_TOOLS_DIR = "tools";
  }
});
async function utf8Digest(text4) {
  const encoded = utf8.encode(text4);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return {
    sha256: [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join(""),
    bytes: encoded.byteLength
  };
}
async function toDigestOnlyReadResult(result) {
  if (result.result.case !== "success") {
    return result;
  }
  const success = result.result.value;
  if (success.output.case !== "content") {
    return result;
  }
  const {
    sha256: sha2562,
    bytes
  } = await utf8Digest(success.output.value);
  return new ReadResult({
    result: {
      case: "success",
      value: new ReadSuccess({
        ...success,
        output: {
          case: void 0
        },
        outputBlobId: void 0,
        sha256: sha2562,
        sizeBytes: BigInt(bytes)
      })
    }
  });
}
var utf8, DigestOnlyReadExecutor, readExecutorResource, redactedReadExecutorResource;
var init_read = __esm({
  "../agent-exec/dist/read.js"() {
    "use strict";

    init_read_exec_pb();
    init_controlled2();
    init_remote();
    init_resource_names();
    init_resource_provider();
    init_serialization();
    utf8 = new TextEncoder();
    DigestOnlyReadExecutor = class {
      constructor(inner) {
        this.inner = inner;
      }
      async execute(ctx, args, options2) {
        if (args.digestOnly !== true) {
          return this.inner.execute(ctx, args, options2);
        }
        const fullRead = new ReadArgs({
          ...args,
          digestOnly: void 0
        });
        return toDigestOnlyReadResult(await this.inner.execute(ctx, fullRead, options2));
      }
    };
    readExecutorResource = createResource(RESOURCE_NAMES.readExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("readArgs"), createClientDeserializer("readResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("readArgs"), createClientSerializer("readResult")));
    });
    redactedReadExecutorResource = createResource(RESOURCE_NAMES.redactedReadExecutor, execManager => new ExecutorResource(execManager, createServerSerializer("redactedReadArgs"), createClientDeserializer("redactedReadResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("redactedReadArgs"), createClientSerializer("redactedReadResult")));
    });
  }
});
function parseSymbolicPathArgument(value) {
  if (typeof value !== "string" || !value.startsWith(SYMBOLIC_PATH_ARGUMENT_PREFIX)) {
    return void 0;
  }
  const path57 = value.slice(SYMBOLIC_PATH_ARGUMENT_PREFIX.length);
  return isAbsolutePath(path57) ? path57 : void 0;
}
function collectSymbolicPathArguments(args) {
  const paths = new Set();
  const visit2 = value => {
    const path57 = parseSymbolicPathArgument(value);
    if (path57 !== void 0) {
      paths.add(path57);
    } else if (Array.isArray(value)) {
      value.forEach(visit2);
    } else if (value !== null && typeof value === "object") {
      Object.values(value).forEach(visit2);
    }
  };
  visit2(args);
  return [...paths];
}
function substituteSymbolicPathArguments(args, contents) {
  const substitute = value => {
    const path57 = parseSymbolicPathArgument(value);
    if (path57 !== void 0) {
      return contents.get(path57) ?? value;
    }
    if (Array.isArray(value)) {
      return value.map(substitute);
    }
    if (value !== null && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, substitute(item)]));
    }
    return value;
  };
  return Object.fromEntries(Object.entries(args).map(([key, item]) => [key, substitute(item)]));
}
function failure(kind, path57, reason) {
  return {
    kind,
    message: `Could not resolve the symbolic argument "${SYMBOLIC_PATH_ARGUMENT_PREFIX}${path57}": ${reason} A string argument of the form "${SYMBOLIC_PATH_ARGUMENT_PREFIX}/absolute/path" is replaced with that file's contents before the tool runs; pass the literal text instead if you did not intend that.`
  };
}
async function readSymbolicPath(ctx, readExecutor, path57, toolCallId, maxFileBytes, digestOnly) {
  const result = await readExecutor.execute(ctx, new ReadArgs({
    path: path57,
    toolCallId,
    ...(digestOnly ? {
      digestOnly: true
    } : {})
  }));
  switch (result.result.case) {
    case "success":
      {
        const success = result.result.value;
        const vmDigest = digestOnly && success.sha256 !== void 0 && success.sizeBytes !== void 0 ? {
          sha256: success.sha256,
          bytes: Number(success.sizeBytes)
        } : void 0;
        if (vmDigest === void 0 && success.output.case !== "content") {
          throw new SymbolicPathReadError(failure("not_text", path57, "the file is not a text file."));
        }
        if (digestOnly) {
          describeReads.increment(ctx, 1, {
            source: vmDigest !== void 0 ? "vm_digest" : "outdated_executor"
          });
          if (vmDigest === void 0) {
            throw new SymbolicPathReadError(failure("outdated_executor", path57, "the computer that would run this tool has an older tool runner that cannot substitute files. Read the file and pass its contents instead."));
          }
        }
        const content = success.output.case === "content" ? success.output.value : void 0;
        const {
          sha256: sha2562,
          bytes
        } = vmDigest ?? (await utf8Digest(content ?? ""));
        if (success.truncated || bytes > maxFileBytes) {
          throw new SymbolicPathReadError(failure("too_large", path57, `the file is too large to inline (${Number(success.fileSize) || bytes} bytes; at most ${maxFileBytes} bytes per file may be substituted). Pass the path to a tool that accepts one, or read a range of it.`));
        }
        return {
          content,
          bytes,
          sha256: sha2562
        };
      }
    case "fileNotFound":
      throw new SymbolicPathReadError(failure("not_found", path57, "the file does not exist."));
    case "permissionDenied":
      throw new SymbolicPathReadError(failure("permission_denied", path57, "reading it was not permitted."));
    case "rejected":
      throw new SymbolicPathReadError(failure("rejected", path57, `${result.result.value.reason || "the read was rejected"}. Only files the Read tool can read without approval can be substituted; read it with Read instead.`));
    case "invalidFile":
      throw new SymbolicPathReadError(failure("not_text", path57, "the file cannot be read as text."));
    case "error":
      throw new SymbolicPathReadError(failure("read_error", path57, result.result.value.error));
    default:
      throw new SymbolicPathReadError(failure("read_error", path57, "the read returned no result."));
  }
}
async function readSymbolicPaths(ctx, paths, getReadExecutor, toolCallId, digestOnly, {
  maxFileBytes = SYMBOLIC_PATH_ARGUMENT_MAX_FILE_BYTES,
  maxTotalBytes = SYMBOLIC_PATH_ARGUMENTS_MAX_TOTAL_BYTES
}) {
  if (paths.length > SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT) {
    throw new SymbolicPathReadError(failure("too_many", paths[SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT] ?? "", `at most ${SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT} symbolic arguments may be used in one call (${paths.length} given). Split the call or pass paths to tools that accept them.`));
  }
  const readExecutor = getReadExecutor();
  if (readExecutor === void 0) {
    throw new SymbolicPathReadError(failure("no_read_executor", paths[0] ?? "", "this environment cannot read files on behalf of a tool call."));
  }
  const files = await asyncMap(paths, path57 => readSymbolicPath(ctx, readExecutor, path57, toolCallId, maxFileBytes, digestOnly), {
    max: SYMBOLIC_PATH_ARGUMENTS_MAX_COUNT
  });
  let totalBytes = 0;
  for (const [path57, file] of files) {
    totalBytes += file.bytes;
    if (totalBytes > maxTotalBytes) {
      throw new SymbolicPathReadError(failure("over_budget", path57, `together the ${paths.length} symbolic arguments exceed the ${maxTotalBytes} bytes that may be substituted per call. Pass paths to tools that accept them instead.`));
    }
  }
  return files;
}
function asFailure(error3, path57) {
  return error3 instanceof SymbolicPathReadError ? error3.failure : failure("read_error", path57, error3 instanceof Error ? error3.message : String(error3));
}
async function describeSymbolicPathArguments(ctx, {
  paths,
  getReadExecutor,
  toolCallId,
  ...caps
}) {
  const unique = [...new Set(paths)];
  try {
    const files = await readSymbolicPaths(ctx, unique, getReadExecutor, toolCallId, true, caps);
    expansionOutcomes.increment(ctx, 1, {
      route: "review",
      outcome: "described"
    });
    return {
      kind: "described",
      descriptors: unique.map(path57 => {
        const file = files.get(path57);
        return new McpSymbolicPathArgument({
          path: path57,
          sha256: file?.sha256 ?? "",
          sizeBytes: BigInt(file?.bytes ?? 0)
        });
      })
    };
  } catch (error3) {
    const failureToReport = asFailure(error3, unique[0] ?? "");
    expansionOutcomes.increment(ctx, 1, {
      route: "review",
      outcome: failureToReport.kind
    });
    return {
      kind: "failed",
      failure: failureToReport
    };
  }
}
async function expandSymbolicPathArguments(ctx, args, {
  route,
  getReadExecutor,
  ...caps
}) {
  if (args.symbolicPathArguments.length === 0) {
    return {
      kind: "none"
    };
  }
  const descriptors = new Map(args.symbolicPathArguments.map(d => [d.path, d]));
  const paths = [...descriptors.keys()];
  const fail2 = failureToReport => {
    expansionOutcomes.increment(ctx, 1, {
      route,
      outcome: failureToReport.kind
    });
    return {
      kind: "failed",
      failure: failureToReport,
      result: new McpResult({
        result: {
          case: "error",
          value: new McpError({
            error: failureToReport.message
          })
        }
      })
    };
  };
  let files;
  try {
    files = await readSymbolicPaths(ctx, paths, getReadExecutor, args.toolCallId, false, caps);
  } catch (error3) {
    return fail2(asFailure(error3, paths[0] ?? ""));
  }
  let totalBytes = 0;
  for (const [path57, file] of files) {
    totalBytes += file.bytes;
    const reviewed = descriptors.get(path57);
    if (reviewed?.sha256 !== file.sha256) {
      return fail2(failure("content_changed", path57, `the file changed after the call was reviewed (${reviewed?.sizeBytes ?? 0} bytes then, ${file.bytes} bytes now), so its new contents were not sent. Re-run the call to review the current contents.`));
    }
  }
  const contents = new Map([...files].map(([path57, file]) => [path57, file.content ?? ""]));
  const jsonArgs = Object.fromEntries(Object.entries(args.args).map(([key, value]) => [key, value.toJson()]));
  const substituted = substituteSymbolicPathArguments(jsonArgs, contents);
  const expanded = args.clone();
  expanded.args = Object.fromEntries(Object.entries(substituted).map(([key, value]) => [key, Value.fromJson(value)]));
  expanded.symbolicPathArguments = [];
  expanded.argumentsRepaired = false;
  expansionOutcomes.increment(ctx, 1, {
    route,
    outcome: "expanded"
  });
  expansionBytes.record(ctx, totalBytes, {
    route
  });
  expansionPaths.record(ctx, paths.length, {
    route
  });
  return {
    kind: "expanded",
    expansion: {
      args: expanded,
      files: [...files].map(([path57, file]) => ({
        path: path57,
        bytes: file.bytes
      })),
      paths: paths.length,
      bytes: totalBytes
    }
  };
}