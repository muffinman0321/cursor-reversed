function isRootProjectUserMessage(userMessage) {
  return isRootProjectDetails(userMessage.projectDetails) && userMessage.bestOfNGroupId === void 0;
}
function resolveRootCoordinatorPrompting({
  omitCloudWorkerProcedureGateEnabled,
  localParityPromptGateEnabled,
  agentType,
  mode,
  useLocalAgentPrompting,
  isNamedAgentSession,
  isRootProject
}) {
  const isEligibleTurn = agentType === AgentType.BACKGROUND && mode === AgentMode.AGENT && !useLocalAgentPrompting && !isNamedAgentSession && isRootProject;
  const useProjectCoordinatorPrompting = isEligibleTurn && localParityPromptGateEnabled;
  return {
    useProjectCoordinatorPrompting,
    omitCloudWorkerProcedure: useProjectCoordinatorPrompting || isEligibleTurn && omitCloudWorkerProcedureGateEnabled
  };
}
async function resolveProjectConversationContext(ctx, stateHandler) {
  let lastMode;
  for (let index = stateHandler.turns.length - 1; index >= 0; index--) {
    const turn = await stateHandler.turns[index].get(ctx);
    if (!("userMessage" in turn)) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    lastMode ??= userMessage.mode;
    const hasProjectBoundary = userMessage.projectDetails !== void 0 || userMessage.bestOfNGroupId !== void 0;
    if (hasProjectBoundary) {
      return {
        lastMode,
        isRootProject: isRootProjectUserMessage(userMessage),
        hasProjectBoundary: true
      };
    }
    if (userMessage.isSimulatedMsg !== true) {
      break;
    }
  }
  return {
    lastMode,
    isRootProject: false,
    hasProjectBoundary: false
  };
}
var init_project_conversation2 = __esm({
  "../agent/dist/utils/project-conversation.js"() {
    "use strict";

    init_dist2();
    init_agent_pb();
    init_agent_config();
  }
});
async function isProjectWorkspaceConversation(ctx, stateHandler) {
  if (!("turns" in stateHandler)) {
    return false;
  }
  return (await resolveProjectConversationContext(ctx, stateHandler)).isRootProject;
}
function isProjectWorkspaceMutationMcpTool(args) {
  return args.serverIdentifier.toLowerCase() === CURSOR_APP_CONTROL_SERVER && WORKSPACE_MUTATION_TOOLS.has(args.toolName.toLowerCase());
}
function filterProjectWorkspaceMutationMcpDescriptors(descriptors) {
  return descriptors.map(descriptor => new McpDescriptor({
    ...descriptor,
    tools: descriptor.tools.filter(tool => !isProjectWorkspaceMutationMcpTool({
      serverIdentifier: descriptor.serverIdentifier,
      toolName: tool.toolName
    }))
  }));
}
var CURSOR_APP_CONTROL_SERVER, WORKSPACE_MUTATION_TOOLS;
var init_project_workspace_mcp_tools = __esm({
  "../agent/dist/configs/project-workspace-mcp-tools.js"() {
    "use strict";

    init_mcp_pb();
    init_project_conversation2();
    CURSOR_APP_CONTROL_SERVER = "cursor-app-control";
    WORKSPACE_MUTATION_TOOLS = new Set(["move_agent_to_root", "move_agent_to_cloned_root", "create_repo"]);
  }
});
var TRUNCATED_DESCRIPTION_SUFFIX;
var init_meta_tool_names = __esm({
  "../agent/dist/tools/mcp/meta-tool-names.js"() {
    "use strict";

    TRUNCATED_DESCRIPTION_SUFFIX = "... [truncated]";
  }
});
function toModelFacingServerPayload(payload, useDynamicToolNamespaces) {
  if (!useDynamicToolNamespaces) {
    return payload;
  }
  return {
    namespace: payload.server,
    namespaceStatus: payload.serverStatus,
    namespaceError: payload.serverError,
    namespaceDescription: payload.serverDescription,
    tools: payload.tools
  };
}
function toModelFacingSearchResult(payload, useDynamicToolNamespaces) {
  if (!useDynamicToolNamespaces) {
    return payload;
  }
  return {
    namespace: payload.server,
    tool: payload.tool,
    description: payload.description,
    namespaceStatus: payload.serverStatus,
    namespaceError: payload.serverError
  };
}
function toModelFacingSingleToolPayload(serverPayload, tool, useDynamicToolNamespaces) {
  return useDynamicToolNamespaces ? tool : {
    mode: "single_tool",
    server: serverPayload.server,
    serverStatus: serverPayload.serverStatus,
    serverDescription: serverPayload.serverDescription,
    tool
  };
}
function resolvedServerFromSnapshot(descriptor, allowInteractiveMcpAuth) {
  const serverSupportsInteractiveMcpAuth = supportsInteractiveMcpAuth(descriptor.serverIdentifier);
  if (allowInteractiveMcpAuth && serverSupportsInteractiveMcpAuth) {
    return {
      descriptor
    };
  }
  const filtered = descriptor.tools.filter(t => t.toolName !== MCP_AUTH_TOOL_NAME);
  if (filtered.length === descriptor.tools.length) {
    return {
      descriptor
    };
  }
  return {
    descriptor: new McpDescriptor({
      ...descriptor,
      tools: filtered
    }),
    status: serverSupportsInteractiveMcpAuth && filtered.length === 0 ? "needsAuth" : void 0
  };
}
function getSnapshotMcpAuthTool(snapshotDescriptors, serverIdentifier) {
  const snapshotTool = snapshotDescriptors.find(descriptor => descriptor.serverIdentifier === serverIdentifier)?.tools.find(tool => tool.toolName === MCP_AUTH_TOOL_NAME);
  if (snapshotTool !== void 0 && snapshotTool.description === void 0 && snapshotTool.inputSchema === void 0 && snapshotTool.inputSchemaJson === void 0) {
    return void 0;
  }
  return snapshotTool;
}
function sanitizeDescription(raw) {
  if (raw === void 0) {
    return void 0;
  }
  const sanitized = raw.replace(CONTROL_CHARACTERS_REGEX, " ").replace(/\s+/g, " ").trim();
  if (sanitized.length === 0) {
    return void 0;
  }
  return sanitized;
}
function sanitizeAndTruncateDescription(raw) {
  const sanitized = sanitizeDescription(raw);
  if (sanitized === void 0 || sanitized.length <= MAX_DESCRIPTION_LENGTH2) {
    return sanitized;
  }
  return `${sanitized.slice(0, MAX_DESCRIPTION_LENGTH2 - TRUNCATED_DESCRIPTION_SUFFIX.length)}${TRUNCATED_DESCRIPTION_SUFFIX}`;
}
function descriptorToToolPayload(tool, options2) {
  const schema2 = options2?.includeSchema === true ? mcpInputSchemaToJson(tool) : void 0;
  const detail = options2?.descriptionDetail ?? "short";
  const description3 = detail === "fullVerbatim" ? tool.description?.trim() || void 0 : detail === "full" ? sanitizeDescription(tool.description) : sanitizeAndTruncateDescription(tool.description);
  return {
    tool: tool.toolName,
    description: description3,
    ...(options2?.includeSchema && schema2 !== void 0 ? {
      inputSchema: schema2
    } : {})
  };
}
function descriptorsToToolPayloads(tools, options2) {
  return [...tools].map(tool => descriptorToToolPayload(tool, options2)).sort((a, b2) => a.tool.localeCompare(b2.tool));
}
function statusFromDescriptor(descriptor) {
  const toolNames2 = new Set(descriptor.tools.map(tool => tool.toolName));
  return toolNames2.has(MCP_AUTH_TOOL_NAME) && toolNames2.size === 1 ? "needsAuth" : "ready";
}
function normalizeServerStatus(server) {
  if (isReservedDynamicToolsNamespace(server.descriptor.serverIdentifier)) {
    return void 0;
  }
  if (server.status === "connected") {
    return "ready";
  }
  if (server.status === void 0 || server.status === "") {
    if (server.hadMcpAuthBeforeFilter) {
      return "needsAuth";
    }
    return statusFromDescriptor(server.descriptor);
  }
  return server.status;
}
function serverErrorFromStatus(status, errorMessage4) {
  if (status === "error" && isMcpTailnetRefusalDetail(errorMessage4)) {
    return errorMessage4;
  }
  return status === void 0 ? void 0 : mcpServerUnavailableReason(status);
}
function descriptorToServerMetadata(server, options2) {
  const serverStatus = normalizeServerStatus(server);
  const detail = options2?.descriptionDetail ?? "short";
  const rawInstructions = server.descriptor.serverUseInstructions;
  const serverDescription = detail === "fullVerbatim" ? rawInstructions?.trim() || void 0 : detail === "full" ? sanitizeDescription(rawInstructions) : sanitizeAndTruncateDescription(rawInstructions);
  return {
    server: server.descriptor.serverIdentifier,
    serverStatus,
    serverError: serverErrorFromStatus(serverStatus, server.errorMessage),
    serverDescription
  };
}
function descriptorToServerPayload(server, options2) {
  const {
    descriptor
  } = server;
  const isDetailLookup = options2?.includeSchema === true;
  const descriptionDetail = isDetailLookup ? options2.trustedFirstParty === true ? "fullVerbatim" : "full" : "short";
  return {
    ...descriptorToServerMetadata(server, {
      descriptionDetail
    }),
    tools: descriptorsToToolPayloads(options2?.toolName === void 0 ? descriptor.tools : descriptor.tools.filter(tool => tool.toolName === options2.toolName), {
      includeSchema: options2?.includeSchema,
      descriptionDetail
    })
  };
}
function mergeBuiltinToolsServer(servers, registry2) {
  if (registry2 === void 0 || registry2.isEmpty()) {
    return servers;
  }
  const withoutReserved = servers.filter(server => !isReservedDynamicToolsNamespace(server.descriptor.serverIdentifier));
  const descriptor = registry2.getMcpDescriptor();
  if (descriptor === void 0) {
    return withoutReserved;
  }
  return registry2.listsFirstInCatalog() ? [{
    descriptor
  }, ...withoutReserved] : [...withoutReserved, {
    descriptor
  }];
}
function createToolCallProto2(args, result) {
  return new ToolCall({
    tool: {
      case: "getMcpToolsToolCall",
      value: new GetMcpToolsToolCall({
        args,
        result
      })
    }
  });
}
function createCallArgs(toolCallId, args) {
  return new GetMcpToolsArgs({
    server: args.server,
    toolName: args.toolName,
    pattern: args.pattern,
    toolCallId
  });
}
function createSuccessResult(content, outputFilePath) {
  return new GetMcpToolsAgentResult({
    result: {
      case: "success",
      value: new GetMcpToolsSuccess({
        content,
        outputFilePath
      })
    }
  });
}
function createErrorResult(error3) {
  return new GetMcpToolsAgentResult({
    result: {
      case: "error",
      value: new GetMcpToolsError({
        error: error3
      })
    }
  });
}
async function renderResult(_ctx, result, _props) {
  if (result.result.case === "success") {
    return createStringResult(result.result.value.content);
  }
  if (result.result.case === "error") {
    return createStringResult(`Error: ${result.result.value.error}`);
  }
  return createStringResult("Unknown error");
}
async function executeMcpStateSnapshot(ctx, resourceAccessor, args) {
  if (resourceAccessor === void 0) {
    return void 0;
  }
  try {
    const mcpStateExecutor = resourceAccessor.get(mcpStateExecutorResource);
    const result = await mcpStateExecutor.execute(ctx, args);
    if (result.result.case === "success") {
      return result.result.value;
    }
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw error3;
    }
  }
  return void 0;
}
function mcpStateServerToDescriptor(server) {
  const instructions = server.instructions.map(instruction => instruction.instructions).filter(Boolean).join("\n");
  return new McpDescriptor({
    serverIdentifier: server.serverIdentifier,
    serverName: server.serverName,
    plugin: server.plugin,
    marketplace: server.marketplace,
    serverUseInstructions: instructions || void 0,
    tools: server.tools.map(tool => new McpToolDescriptor({
      toolName: tool.toolName,
      description: tool.description,
      inputSchema: tool.inputSchema,
      inputSchemaJson: tool.inputSchemaJson,
      annotationsJson: tool.annotationsJson
    }))
  });
}
async function fetchMcpDescriptorsWithRefreshPolicy(ctx, resourceAccessor, options2) {
  const snapshot = await executeMcpStateSnapshot(ctx, resourceAccessor, new McpStateExecArgs({
    serverIdentifiers: options2.serverIdentifiers,
    refreshPolicy: options2.refreshPolicy
  }));
  if (snapshot === void 0) {
    return void 0;
  }
  const requested = new Set(options2.serverIdentifiers);
  const servers = requested.size === 0 ? snapshot.servers : snapshot.servers.filter(server => requested.has(server.serverIdentifier));
  return servers.map(mcpStateServerToDescriptor);
}
async function resolveMcpServersForExecution(ctx, resourceAccessor, snapshotDescriptors, allowInteractiveMcpAuth, serverIdentifiers, refreshPolicy) {
  const snapshot = await executeMcpStateSnapshot(ctx, resourceAccessor, new McpStateExecArgs({
    serverIdentifiers,
    ...(refreshPolicy !== void 0 ? {
      refreshPolicy
    } : {})
  }));
  if (snapshot === void 0) {
    return {
      live: false,
      servers: snapshotDescriptors.map(descriptor => resolvedServerFromSnapshot(descriptor, allowInteractiveMcpAuth))
    };
  }
  return {
    live: true,
    servers: snapshot.servers.map(server => {
      const serverSupportsInteractiveMcpAuth = supportsInteractiveMcpAuth(server.serverIdentifier);
      const serverAllowsInteractiveMcpAuth = allowInteractiveMcpAuth && serverSupportsInteractiveMcpAuth;
      const snapshotMcpAuthTool = serverAllowsInteractiveMcpAuth ? getSnapshotMcpAuthTool(snapshotDescriptors, server.serverIdentifier) : void 0;
      const instructions = server.instructions.map(instruction => instruction.instructions).filter(Boolean).join("\n");
      let tools = server.tools.map(tool => new McpToolDescriptor({
        toolName: tool.toolName,
        description: tool.description,
        inputSchema: tool.inputSchema,
        inputSchemaJson: tool.inputSchemaJson,
        annotationsJson: tool.annotationsJson
      }));
      const hadMcpAuth = tools.some(t => t.toolName === MCP_AUTH_TOOL_NAME);
      const hadOnlyMcpAuth = hadMcpAuth && tools.length === 1;
      if (!serverAllowsInteractiveMcpAuth) {
        tools = tools.filter(t => t.toolName !== MCP_AUTH_TOOL_NAME);
      }
      if (serverAllowsInteractiveMcpAuth && !tools.some(tool => tool.toolName === MCP_AUTH_TOOL_NAME)) {
        tools.push(snapshotMcpAuthTool ?? new McpToolDescriptor({
          toolName: MCP_AUTH_TOOL_NAME,
          description: "Authenticate this MCP server so its tools can be used.",
          inputSchema: Value.fromJson(MCP_AUTH_INPUT_SCHEMA)
        }));
      }
      return {
        descriptor: new McpDescriptor({
          serverIdentifier: server.serverIdentifier,
          serverName: server.serverName,
          plugin: server.plugin,
          marketplace: server.marketplace,
          serverUseInstructions: instructions || void 0,
          tools
        }),
        status: server.status,
        ...(server.status === "error" && server.errorMessage !== void 0 && server.errorMessage.length > 0 ? {
          errorMessage: server.errorMessage
        } : {}),
        hadMcpAuthBeforeFilter: !allowInteractiveMcpAuth && serverSupportsInteractiveMcpAuth && hadOnlyMcpAuth ? true : void 0
      };
    })
  };
}
function validateArgs(args, useDynamicToolNamespaces) {
  if (args.toolName !== void 0 && args.server === void 0) {
    const containerName = useDynamicToolNamespaces ? "namespace" : "server";
    const message = `toolName requires ${containerName} to be set.`;
    throw new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
      error: message,
      clientVisibleErrorMessage: message,
      modelVisibleErrorMessage: message
    });
  }
  if (args.pattern !== void 0 && args.pattern.length > MAX_REGEX_PATTERN_LENGTH) {
    const message = `pattern cannot exceed ${MAX_REGEX_PATTERN_LENGTH} characters.`;
    throw new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
      error: message,
      clientVisibleErrorMessage: message,
      modelVisibleErrorMessage: message
    });
  }
}
function compileSearchRegex(pattern) {
  try {
    const compiled = RE2JS.compile(pattern);
    return {
      test(input) {
        return compiled.matcher(input).find();
      }
    };
  } catch (error3) {
    const message = error3 instanceof Error ? error3.message : String(error3);
    throw new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
      error: `Invalid regex pattern: ${message}`,
      clientVisibleErrorMessage: `Invalid regex pattern: ${message}`,
      modelVisibleErrorMessage: `Invalid regex pattern: ${message}`
    });
  }
}
function serverNotFoundError(server, availableServers, useDynamicToolNamespaces) {
  const containerName = useDynamicToolNamespaces ? "namespace" : "MCP server";
  const availableName = useDynamicToolNamespaces ? "namespaces" : "servers";
  const msg = availableServers.length === 0 ? `${containerName} "${server}" not found.` : `${containerName} "${server}" not found. Available ${availableName}: ${availableServers.join(", ")}`;
  return new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
    error: msg,
    clientVisibleErrorMessage: msg,
    modelVisibleErrorMessage: msg
  });
}
async function maybeWriteToFile(ctx, writeExecutor, projectDir, toolCallId, payload) {
  const text4 = JSON.stringify(payload, null, 2);
  const contentBytes = Buffer.byteLength(text4, "utf8");
  if (writeExecutor && projectDir && contentBytes > FILE_OUTPUT_THRESHOLD_BYTES) {
    const outputLocation = await writeToAgentToolsFile(ctx, writeExecutor, {
      content: text4,
      projectDir,
      osPlatform: process.platform,
      toolCallId
    });
    if (outputLocation) {
      const lineCount = Number(outputLocation.lineCount);
      const sizeStr = contentBytes >= 1024 ? `${(contentBytes / 1024).toFixed(1)} KB` : `${contentBytes} bytes`;
      return {
        result: createSuccessResult(JSON.stringify({
          note: `Large output has been written to: ${outputLocation.filePath} (${sizeStr}, ${lineCount} lines)`,
          filePath: outputLocation.filePath
        }, null, 2), outputLocation.filePath),
        payloadBytes: contentBytes,
        wroteToFile: true
      };
    }
  }
  return {
    result: createSuccessResult(text4),
    payloadBytes: contentBytes,
    wroteToFile: false
  };
}
function quotedOrList(values) {
  const quoted = values.map(value => `"${value}"`);
  if (quoted.length <= 2) return quoted.join(" or ");
  return `${quoted.slice(0, -1).join(", ")}, or ${quoted[quoted.length - 1]}`;
}
var __addDisposableResource16, __disposeResources16, DEFAULT_GET_MCP_TOOLS_NAME, MCP_AUTH_TOOL_NAME, MAX_DESCRIPTION_LENGTH2, CONTROL_CHARACTERS_REGEX, FILE_OUTPUT_THRESHOLD_BYTES, MAX_REGEX_PATTERN_LENGTH, MCP_AUTH_INPUT_SCHEMA, createGetMcpToolsTool;