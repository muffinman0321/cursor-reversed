function symbolicPathArgumentsForReview(descriptors) {
  return descriptors.length === 0 ? void 0 : descriptors.map(d => ({
    path: d.path,
    size_bytes: Number(d.sizeBytes)
  }));
}
function symbolicPathArgumentsForApproval(descriptors) {
  return descriptors.length === 0 ? void 0 : descriptors.map(d => ({
    path: d.path,
    sha256: d.sha256,
    size_bytes: Number(d.sizeBytes)
  }));
}
var init_symbolic_tool_args = __esm({
  "../agent/dist/tools/mcp/symbolic-tool-args.js"() {
    "use strict";

    init_dist8();
    init_common4();
    init_core2();
  }
});
var NO_MCP_REVIEW;
var init_mcp_review_gate = __esm({
  "../agent/dist/tools/mcp/mcp-review-gate.js"() {
    "use strict";

    init_zod();
    NO_MCP_REVIEW = {
      approvalRetryParametersSchema: external_exports.object({
        requestSmartModeApproval: external_exports.boolean().optional(),
        smartModeBlockReason: external_exports.string().optional()
      }),
      offersApprovalRetryParameters: false,
      review: async () => ({
        approval: void 0,
        skipApproval: false
      }),
      cancelApproval: async () => {}
    };
  }
});
function mcpPermissionDeniedResult(error3) {
  const extraReminder = error3.extraReminder;
  const serializedError = extraReminder !== void 0 && extraReminder.length > 0 ? `${error3.error}
${extraReminder}` : error3.error;
  return new McpToolResult({
    result: {
      case: "permissionDenied",
      value: new McpPermissionDenied({
        error: serializedError,
        isReadonly: error3.isReadonly
      })
    }
  });
}
function trailingSerializedCatalogReminder(serializedError) {
  const start = serializedError.lastIndexOf("<system_reminder>");
  if (start === -1) {
    return void 0;
  }
  const reminder = serializedError.slice(start);
  if (!reminder.endsWith("</system_reminder>")) {
    return void 0;
  }
  return reminder;
}
async function wasPrecededByGetMcpToolsSearch(ctx, stateHandler) {
  if (!stateHandler || !("turns" in stateHandler)) {
    return false;
  }
  try {
    const lastTurn = await stateHandler.turns.at(-1)?.get(ctx);
    if (!(lastTurn instanceof AgentConversationTurnHandle)) {
      return false;
    }
    for (let i = lastTurn.steps.length - 1; i >= 0; i--) {
      const step = await lastTurn.steps[i].get(ctx);
      if (step.message.case !== "toolCall") {
        continue;
      }
      if (step.message.value.tool.case === "getMcpToolsToolCall" && step.message.value.tool.value.args?.pattern !== void 0) {
        return true;
      }
    }
  } catch {
    return false;
  }
  return false;
}
function getMcpToolOrigin(serverIdentifier) {
  if (serverIdentifier !== void 0 && APP_OWNED_MCP_SERVER_IDENTIFIERS.has(serverIdentifier)) {
    return "built-in";
  }
  return "external";
}
function isMcpAuthPlaceholderCatalog(tools) {
  return tools.length === 1 && tools[0]?.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME;
}
function catalogAfterIncompleteMcpRefresh(args) {
  const incomingAuth = args.incomingTools.find(tool => tool.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME);
  if (incomingAuth === void 0 || args.previousTools.some(tool => tool.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME)) {
    return args.previousTools;
  }
  return [...args.previousTools, incomingAuth];
}
function keepInteractiveMcpAuthTool(args) {
  if (args.incomingTools.some(tool => tool.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME)) {
    return [...args.incomingTools];
  }
  const previousAuth = args.previousTools.find(tool => tool.toolName === MCP_AUTH_VIRTUAL_TOOL_NAME);
  if (previousAuth === void 0) {
    return [...args.incomingTools];
  }
  return [...args.incomingTools, previousAuth];
}
function getWrappedMcpErrorClassification(error3) {
  if (error3 instanceof CustomToolCallError) {
    return error3.classification;
  }
  return ToolErrorClassification.OTHER_ERROR;
}
function mcpFailureTrackingFields(execResult, error3) {
  return mcpToolErrorTrackingFields((execResult === void 0 ? void 0 : mcpResultErrorDetail(execResult)) ?? mcpThrownErrorDetail(error3));
}
function isInvalidMcpArgumentsError(error3) {
  if (error3 instanceof McpCatalogRefreshFailedError || error3 instanceof McpToolDefinitionChangedError) {
    return false;
  }
  return getWrappedMcpErrorClassification(error3) === ToolErrorClassification.INVALID_ARGS;
}
function mcpCatalogDiscoveryHint(args) {
  if (args.mcpFileSystemOptions?.enabled) {
    return "Read the MCP server descriptor files to discover available servers.";
  }
  if (args.getMcpToolsToolName !== void 0 && args.getMcpToolsToolName.length > 0) {
    return `Use ${args.getMcpToolsToolName} to discover available servers.`;
  }
  return "Discover available servers and retry.";
}
function mcpExecToolNotFoundMessage(args) {
  if (args.mcpFileSystemOptions?.enabled) {
    const mcpsDir = `${args.mcpFileSystemOptions.workspaceProjectDir}/mcps`;
    return `Tool ${args.toolName} was not found. The list of all available MCP servers are included in ${mcpsDir}. Please list and read the relevant MCP servers carefully before using call_mcp_tool again.`;
  }
  if (args.getMcpToolsToolName !== void 0 && args.getMcpToolsToolName.length > 0) {
    return `Tool ${args.toolName} was not found. Use ${args.getMcpToolsToolName} to discover available servers and their tools.`;
  }
  return `Tool ${args.toolName} was not found.`;
}
function blockedMcpToolUnknownMessage(args) {
  const serverToolNames = (args.descriptor?.tools ?? []).map(tool => tool.toolName);
  if (serverToolNames.length === 0 || serverToolNames.includes(args.toolName)) {
    return void 0;
  }
  const callableToolNames = serverToolNames.filter(toolName => !args.isMcpToolBlocked({
    serverIdentifier: args.server,
    toolName
  }));
  const callableSentence = callableToolNames.length === 0 ? `"${args.server}" has no tools you can call.` : `Tools you can call on "${args.server}": ${callableToolNames.join(", ")}.`;
  return `Tool ${args.toolName} was not found on "${args.server}". ${callableSentence}`;
}
function blockedMcpToolFailure(args) {
  const isMcpToolBlocked = args.isMcpToolBlocked;
  if (isMcpToolBlocked?.({
    serverIdentifier: args.server,
    toolName: args.toolName
  }) !== true) {
    return void 0;
  }
  const unknownToolMessage = blockedMcpToolUnknownMessage({
    server: args.server,
    toolName: args.toolName,
    descriptor: args.descriptor,
    isMcpToolBlocked
  });
  if (unknownToolMessage !== void 0) {
    return {
      failureReason: CALL_MCP_TOOL_FAILURE_REASONS.TOOL_NOT_FOUND,
      error: new McpExecToolNotFoundError({
        errorMessage: unknownToolMessage
      })
    };
  }
  const blockedMessage = `Tool "${args.toolName}" on "${args.server}" is not available in this agent context.`;
  return {
    failureReason: CALL_MCP_TOOL_FAILURE_REASONS.REJECTED,
    error: new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
      error: blockedMessage,
      clientVisibleErrorMessage: blockedMessage,
      modelVisibleErrorMessage: `${blockedMessage} ${args.modelSuffix ?? "It speaks to the end user on the parent agent's behalf and is reserved for the parent agent. Include anything you want communicated in your final response instead."}`
    })
  };
}
function throwIfUnknownMcpToolError(error3, args) {
  if (error3 instanceof McpExecToolNotFoundError || error3 instanceof McpCatalogRefreshFailedError || error3 instanceof McpToolDefinitionChangedError) {
    return;
  }
  if (!isMcpUnknownToolErrorMessage(error3.message)) {
    return;
  }
  throw new McpExecToolNotFoundError({
    errorMessage: mcpExecToolNotFoundMessage(args),
    extraReminder: args.extraReminder
  });
}
function mcpCatalogTurnCount(stateHandler) {
  if (stateHandler !== null && typeof stateHandler === "object" && "turns" in stateHandler && Array.isArray(stateHandler.turns)) {
    return stateHandler.turns.length;
  }
  return 0;
}
function noteMcpCatalogChange(stateHandler, server) {
  if (stateHandler === null || typeof stateHandler !== "object") {
    return;
  }
  if (server === void 0 || server.length === 0) {
    return;
  }
  const turnCount = mcpCatalogTurnCount(stateHandler);
  let scope = mcpCatalogChangesByState.get(stateHandler);
  if (scope === void 0 || scope.turnCount !== turnCount) {
    scope = {
      turnCount,
      servers: new Set()
    };
    mcpCatalogChangesByState.set(stateHandler, scope);
  }
  scope.servers.add(server);
}
function priorMcpCatalogChangeReminder(stateHandler) {
  if (stateHandler === null || typeof stateHandler !== "object") {
    return void 0;
  }
  const scope = mcpCatalogChangesByState.get(stateHandler);
  if (scope === void 0 || scope.turnCount !== mcpCatalogTurnCount(stateHandler) || scope.servers.size === 0) {
    return void 0;
  }
  const servers = [...scope.servers];
  const quoted = servers.map(server => `"${server}"`).join(", ");
  const subject = servers.length === 1 ? `server ${quoted}` : `servers ${quoted}`;
  return `<system_reminder>
The tool list for ${subject} changed earlier in this turn. Use the refreshed catalog for subsequent MCP calls.
</system_reminder>`;
}
function withModelOnlyCatalogReminder(error3, reminder) {
  if (reminder === void 0 || reminder.length === 0) {
    return error3;
  }
  if (error3 instanceof CustomToolCallError) {
    return new CustomToolCallError(error3.classification, {
      error: error3.message,
      clientVisibleErrorMessage: error3.clientVisibleErrorMessage,
      modelVisibleErrorMessage: `${error3.modelVisibleErrorMessage}
${reminder}`
    });
  }
  if (error3 instanceof ToolCallError) {
    return error3;
  }
  return new CustomToolCallError(ToolErrorClassification.OTHER_ERROR, {
    error: error3.message,
    clientVisibleErrorMessage: error3.message,
    modelVisibleErrorMessage: `${error3.message}
${reminder}`
  });
}
function throwMcpExecuteError(classifiedError, args) {
  const priorReminder = priorMcpCatalogChangeReminder(args.stateHandler);
  throwIfUnknownMcpToolError(classifiedError, {
    toolName: args.toolName,
    getMcpToolsToolName: args.getMcpToolsToolName,
    mcpFileSystemOptions: args.mcpFileSystemOptions,
    extraReminder: priorReminder
  });
  const errorWithReminder = withModelOnlyCatalogReminder(classifiedError, priorReminder);
  if (args.readToolDefReminder !== void 0) {
    throw new McpWithoutReadToolDefinitionError(errorWithReminder, args.readToolDefReminder, getWrappedMcpErrorClassification(classifiedError));
  }
  if (args.invalidArgsToolDefReminder !== void 0 && isInvalidMcpArgumentsError(classifiedError)) {
    throw new McpInvalidArgsToolDefinitionReminderError(errorWithReminder, args.invalidArgsToolDefReminder);
  }
  throw errorWithReminder;
}
function formatRefreshedCatalogTools(availableTools) {
  if (availableTools.length === 0) {
    return " The catalog was refreshed; no tools are currently available.";
  }
  return ` The catalog was refreshed; the current tools are: ${availableTools.join(", ")}.`;
}
function throwForMcpRecovery(recovery, args) {
  if (recovery === void 0) {
    return;
  }
  const priorReminder = priorMcpCatalogChangeReminder(args.stateHandler);
  if (recovery.outcome === McpRecovery_Outcome.CHANGED || recovery.outcome === McpRecovery_Outcome.REMOVED) {
    noteMcpCatalogChange(args.stateHandler, args.server);
  }
  switch (recovery.outcome) {
    case McpRecovery_Outcome.CHANGED:
      {
        throw new McpToolDefinitionChangedError({
          toolName: args.toolName,
          freshInputSchemaJson: recovery.freshInputSchemaJson,
          extraReminder: priorReminder
        });
      }
    case McpRecovery_Outcome.REMOVED:
      {
        const message = (args.notFoundMessage ?? mcpExecToolNotFoundMessage({
          toolName: args.toolName
        })) + formatRefreshedCatalogTools(recovery.availableTools);
        throw new McpExecToolNotFoundError({
          errorMessage: message,
          extraReminder: priorReminder
        });
      }
    case McpRecovery_Outcome.REFRESH_FAILED:
      {
        throw new McpCatalogRefreshFailedError(args.sourceError, priorReminder);
      }
    case McpRecovery_Outcome.UNCHANGED:
    case McpRecovery_Outcome.UNSPECIFIED:
      return;
    default:
      {
        const _exhaustive = recovery.outcome;
        void _exhaustive;
      }
  }
}
function createMcpTransportError(errorMessage4, cause) {
  const classification = classifyMcpErrorMessage(errorMessage4);
  if (classification !== void 0 && classification !== ToolErrorClassification.OTHER_ERROR) {
    return new CustomToolCallError(classification, {
      error: errorMessage4,
      clientVisibleErrorMessage: errorMessage4,
      modelVisibleErrorMessage: errorMessage4
    });
  }
  return new Error(errorMessage4, {
    cause
  });
}
function createMcpToolCall(mcpToolCall) {
  return new ToolCall({
    tool: {
      case: "mcpToolCall",
      value: mcpToolCall
    }
  });
}
function createMcpAuthToolCall(mcpAuthToolCall) {
  return new ToolCall({
    tool: {
      case: "mcpAuthToolCall",
      value: mcpAuthToolCall
    }
  });
}
function normalizeMcpToolName(name17) {
  return name17.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function isCustomUserMcpTool(tool) {
  return tool.providerIdentifier === CUSTOM_USER_TOOLS_PROVIDER_ID;
}
function buildCustomUserToolsServerUseInstructions(customTools, toolNames2) {
  const toolLines = customTools.map(tool => {
    const description3 = typeof tool.description === "string" && tool.description.length > 0 ? tool.description : "(no description provided)";
    return `- ${tool.toolName}: ${description3}`;
  }).join("\n");
  const discoveryInvocationLine = toolNames2 ? `Discover tool schemas with \`${toolNames2.discoveryToolName}\`, then invoke via \`${toolNames2.invocationToolName}\` with ${toolNames2.useDynamicToolNamespaces ? "namespace" : "server"} "${CUSTOM_USER_TOOLS_PROVIDER_ID}".` : `Discover tool schemas via MCP meta-tool discovery for server "${CUSTOM_USER_TOOLS_PROVIDER_ID}", then invoke via the MCP invocation meta-tool with that server.`;
  return `User-defined tools for this session. ${discoveryInvocationLine}

Available tools:
${toolLines}`;
}
function buildCustomUserToolsMcpDescriptor(customTools, toolNames2) {
  const toolDescriptors = customTools.map(tool => new McpToolDescriptor({
    toolName: tool.toolName,
    description: tool.description,
    inputSchema: tool.inputSchema !== void 0 ? Value.fromJson(tool.inputSchema) : void 0
  }));
  return new McpDescriptor({
    serverIdentifier: CUSTOM_USER_TOOLS_PROVIDER_ID,
    serverName: CUSTOM_USER_TOOLS_PROVIDER_ID,
    serverUseInstructions: buildCustomUserToolsServerUseInstructions(customTools, toolNames2),
    tools: toolDescriptors
  });
}
function patchCustomUserToolsDescriptorInstructions(descriptors, toolNames2) {
  return descriptors.map(descriptor => {
    if (descriptor.serverIdentifier !== CUSTOM_USER_TOOLS_PROVIDER_ID) {
      return descriptor;
    }
    return new McpDescriptor({
      ...descriptor,
      serverUseInstructions: buildCustomUserToolsServerUseInstructions(descriptor.tools, toolNames2)
    });
  });
}
function getMcpMetaToolOptionsWithCustomUserTools(mcpMetaToolOptions, mcpTools, instructionToolNames) {
  const hasCustomTools = mcpTools.some(isCustomUserMcpTool);
  if (!hasCustomTools) {
    return mcpMetaToolOptions;
  }
  const baseOptions = mcpMetaToolOptions?.enabled === true ? mcpMetaToolOptions : new McpMetaToolOptions({
    enabled: true,
    mcpDescriptors: mcpMetaToolOptions?.mcpDescriptors ?? []
  });
  return mergeCustomUserToolsIntoMcpMetaToolOptions(baseOptions, mcpTools, instructionToolNames);
}
function mergeCustomUserToolsIntoMcpMetaToolOptions(mcpMetaToolOptions, mcpTools, instructionToolNames) {
  const customTools = mcpTools.filter(isCustomUserMcpTool);
  if (customTools.length === 0 || mcpMetaToolOptions?.enabled !== true) {
    return mcpMetaToolOptions;
  }
  const existingDescriptors = mcpMetaToolOptions.mcpDescriptors ?? [];
  const customUserToolsDescriptor = buildCustomUserToolsMcpDescriptor(customTools, instructionToolNames);
  const otherDescriptors = existingDescriptors.filter(descriptor => descriptor.serverIdentifier !== CUSTOM_USER_TOOLS_PROVIDER_ID);
  return new McpMetaToolOptions({
    enabled: true,
    mcpDescriptors: [...otherDescriptors, customUserToolsDescriptor]
  });
}
function mcpToolDescriptorFromNamedTool(tool) {
  const inputSchemaJson = tool.inputSchema !== void 0 ? JSON.stringify(tool.inputSchema) : void 0;
  return new McpToolDescriptor({
    toolName: tool.toolName,
    description: tool.description,
    inputSchema: tool.inputSchema !== void 0 ? Value.fromJson(tool.inputSchema) : void 0,
    inputSchemaJson,
    annotationsJson: tool.annotations !== void 0 ? JSON.stringify(tool.annotations) : void 0
  });
}
function synthesizeMcpMetaToolOptionsFromTools(mcpTools, existing, instructionToolNames) {
  const existingByServer = new Map((existing?.mcpDescriptors ?? []).filter(descriptor => descriptor.serverIdentifier !== CUSTOM_USER_TOOLS_PROVIDER_ID).map(descriptor => [descriptor.serverIdentifier, descriptor]));
  const toolsByServer = new Map();
  for (const tool of mcpTools) {
    if (isCustomUserMcpTool(tool)) {
      continue;
    }
    const tools = toolsByServer.get(tool.clientKey);
    if (tools !== void 0) {
      tools.push(tool);
    } else {
      toolsByServer.set(tool.clientKey, [tool]);
    }
  }
  const mcpDescriptors = [];
  for (const [serverIdentifier, tools] of toolsByServer) {
    const first = tools[0];
    if (first === void 0) {
      continue;
    }
    const existingDescriptor = existingByServer.get(serverIdentifier);
    mcpDescriptors.push(new McpDescriptor({
      serverIdentifier,
      serverName: existingDescriptor?.serverName !== void 0 && existingDescriptor.serverName.length > 0 ? existingDescriptor.serverName : first.providerIdentifier,
      folderPath: existingDescriptor?.folderPath,
      serverUseInstructions: existingDescriptor?.serverUseInstructions,
      plugin: first.plugin ?? existingDescriptor?.plugin,
      marketplace: first.marketplace ?? existingDescriptor?.marketplace,
      pluginDbId: first.pluginId ?? existingDescriptor?.pluginDbId,
      marketplaceId: first.marketplaceId ?? existingDescriptor?.marketplaceId,
      tools: tools.map(mcpToolDescriptorFromNamedTool)
    }));
  }
  const synthesized = new McpMetaToolOptions({
    enabled: true,
    mcpDescriptors
  });
  return mergeCustomUserToolsIntoMcpMetaToolOptions(synthesized, mcpTools, instructionToolNames) ?? synthesized;
}
function resolveEffectiveMcpMetaToolOptions(params) {
  const {
    mcpMetaToolOptions,
    mcpTools,
    mcpDirectMode,
    mcpMetaToolFallback,
    enableMcp,
    mcpFileSystemModeActive,
    instructionToolNames
  } = params;
  if (mcpMetaToolOptions?.enabled === true) {
    return getMcpMetaToolOptionsWithCustomUserTools(mcpMetaToolOptions, mcpTools, instructionToolNames);
  }
  if (mcpMetaToolFallback === true && enableMcp === true && mcpDirectMode !== true && mcpFileSystemModeActive !== true && mcpTools.length > 0) {
    return synthesizeMcpMetaToolOptionsFromTools(mcpTools, mcpMetaToolOptions, instructionToolNames);
  }
  return getMcpMetaToolOptionsWithCustomUserTools(mcpMetaToolOptions, mcpTools, instructionToolNames);
}
function truncateMcpToolName(name17) {
  if (name17.length <= MAX_TOOL_NAME_LENGTH) {
    return name17;
  }
  const hash = (0, import_node_crypto9.createHash)("sha256").update(name17).digest("hex").substring(0, HASH_SUFFIX_LENGTH);
  return name17.substring(0, MAX_TOOL_NAME_LENGTH - HASH_SUFFIX_LENGTH) + hash;
}
function normalizeMcpInputSchema(inputSchema, options2 = {}) {
  if (inputSchema === void 0 || inputSchema === null || typeof inputSchema !== "object" || Array.isArray(inputSchema)) {
    return {
      type: "object",
      properties: {}
    };
  }
  const schema2 = inputSchema;
  const hasNoParams = !schema2.properties || typeof schema2.properties === "object" && !Array.isArray(schema2.properties) && Object.keys(schema2.properties).length === 0;
  if (hasNoParams) {
    return {
      type: "object",
      properties: {}
    };
  }
  if (options2.convertTupleSchemaToDraft2020_12) {
    return convertTupleSchemaToDraft2020_12(schema2);
  }
  return schema2;
}
function convertExecSuccessToToolSuccess(execResult, options2 = {}) {
  const {
    mcpFileSystemOptions,
    getMcpToolsToolName,
    requestedServer,
    catalogServer,
    requestedToolName,
    readToolDefReminder,
    invalidArgsToolDefReminder,
    stateHandler
  } = options2;
  const recoveryServer = catalogServer ?? requestedServer;
  const priorReminder = priorMcpCatalogChangeReminder(stateHandler);
  if (execResult.result.case !== "success") {
    switch (execResult.result.case) {
      case "error":
        {
          const recovery = execResult.result.value.recovery;
          const toolName = requestedToolName ?? "the requested tool";
          const classifiedError = createMcpTransportError(execResult.result.value.error);
          throwForMcpRecovery(recovery, {
            toolName,
            server: recoveryServer,
            stateHandler,
            notFoundMessage: mcpExecToolNotFoundMessage({
              toolName,
              getMcpToolsToolName,
              mcpFileSystemOptions
            }),
            sourceError: classifiedError
          });
          throwMcpExecuteError(classifiedError, {
            toolName,
            getMcpToolsToolName,
            mcpFileSystemOptions,
            readToolDefReminder,
            invalidArgsToolDefReminder,
            stateHandler
          });
        }
      case "rejected":
        throw new ToolCallRejectedError(execResult.result.value.reason || "Tool rejected");
      case "permissionDenied":
        throw new McpPermissionDeniedError({
          error: execResult.result.value.error,
          isReadonly: execResult.result.value.isReadonly,
          extraReminder: priorReminder
        });
      case "toolNotFound":
        {
          const {
            name: name17,
            availableTools,
            recovery
          } = execResult.result.value;
          const recoveryRendersCatalogMiss = recovery !== void 0 && (recovery.outcome === McpRecovery_Outcome.CHANGED || recovery.outcome === McpRecovery_Outcome.REMOVED || recovery.outcome === McpRecovery_Outcome.REFRESH_FAILED);
          if (!recoveryRendersCatalogMiss && requestedServer && availableTools.length > 0) {
            const serverPrefix = `${requestedServer}-`;
            const serverHasAnyTools = availableTools.some(t => t.startsWith(serverPrefix));
            if (!serverHasAnyTools) {
              const guidance = mcpCatalogDiscoveryHint({
                getMcpToolsToolName,
                mcpFileSystemOptions
              });
              throw new McpServerDoesNotExistError(requestedServer, guidance);
            }
          }
          const notFoundMessage = mcpExecToolNotFoundMessage({
            toolName: name17,
            getMcpToolsToolName,
            mcpFileSystemOptions
          });
          throwForMcpRecovery(recovery, {
            toolName: name17,
            server: recoveryServer,
            stateHandler,
            notFoundMessage,
            sourceError: new McpExecToolNotFoundError({
              errorMessage: notFoundMessage
            })
          });
          throw new McpExecToolNotFoundError({
            errorMessage: notFoundMessage,
            extraReminder: priorReminder
          });
        }
      case "serverNotFound":
        {
          const {
            name: name17,
            availableServers
          } = execResult.result.value;
          const readServerDefReminder = availableServers.length > 0 ? `Available servers: ${availableServers.join(", ")}` : `No MCP servers available. ${mcpCatalogDiscoveryHint({
            getMcpToolsToolName,
            mcpFileSystemOptions
          })}`;
          throw new McpServerDoesNotExistError(name17, readServerDefReminder);
        }
      case "approved":
        throw new Error("Approval-only MCP result cannot be used as tool output");
      case void 0:
        throw new Error("Exec result has no case");
      default:
        {
          const _exhaustiveCheck = execResult.result;
          throw new Error(`Unexpected exec result case: ${_exhaustiveCheck}`);
        }
    }
  }
  const execSuccess = execResult.result.value;
  return new McpToolResult({
    result: {
      case: "success",
      value: execSuccess
    }
  });
}
function mcpToolResultTrackingOutcome(result) {
  return result.result.case === "success" && result.result.value.isError ? {
    success: false,
    errorClassification: "tool_error"
  } : {
    success: true
  };
}
function createVirtualMcpAuthSuccessResult(serverIdentifier) {
  return new McpToolResult({
    result: {
      case: "success",
      value: new McpSuccess({
        content: [new McpToolResultContentItem({
          content: {
            case: "text",
            value: new McpTextContent({
              text: `Successfully authenticated MCP server: ${serverIdentifier}. The server's tools should now be available.`
            })
          }
        })],
        isError: false
      })
    }
  });
}
function createVirtualMcpAuthRejectedResult(reason) {
  return new McpToolResult({
    result: {
      case: "rejected",
      value: new McpRejected({
        reason
      })
    }
  });
}
function formatSteerReleasedMcpText(args) {
  const seconds = Math.max(1, Math.round(args.runtimeMs / 1e3));
  return `Tool call released early after ${seconds}s: a new user message is arriving. The in-flight request to "${args.toolName}" on "${args.server}" was cancelled (any result it still produces will be discarded). This tool's server declares it read-only; that declaration is not verified, so if this call's effects or completion matter, re-run the tool or check state directly rather than assuming nothing changed. Handle the user's message first.`;
}
function createSteerReleasedMcpSuccess(args) {
  return new McpSuccess({
    content: [new McpToolResultContentItem({
      content: {
        case: "text",
        value: new McpTextContent({
          text: formatSteerReleasedMcpText(args)
        })
      }
    })],
    isError: false
  });
}
function createSteerReleasedMcpResult(args) {
  return new McpToolResult({
    result: {
      case: "success",
      value: createSteerReleasedMcpSuccess(args)
    }
  });
}
async function raceMcpExecAgainstSteerRelease(args) {
  const {
    toolCtx,
    steerSignal,
    minRuntimeMs,
    drainMs = MCP_STEER_RELEASE_DRAIN_MS,
    run
  } = args;
  const startMs = Date.now();
  const [execCtx, cancelExec] = toolCtx.withCancel();
  let releaseTimer;
  let drainTimer;
  let unsubscribeSteer;
  let released = false;
  let resolveDrainExpired;
  const drainExpired = new Promise(resolve31 => {
    resolveDrainExpired = resolve31;
  });
  const releaseNow = () => {
    if (released) {
      return;
    }
    released = true;
    cancelExec(new Error("MCP call released early: a user steer was admitted"));
    drainTimer = setTimeout(() => {
      resolveDrainExpired?.();
    }, drainMs);
  };
  const scheduleRelease = () => {
    if (released || releaseTimer !== void 0) {
      return;
    }
    const remainingMs = minRuntimeMs - (Date.now() - startMs);
    if (remainingMs <= 0) {
      releaseNow();
      return;
    }
    releaseTimer = setTimeout(releaseNow, remainingMs);
  };
  try {
    if (steerSignal.hasPendingUserInjections()) {
      scheduleRelease();
    } else {
      unsubscribeSteer = steerSignal.onUserInjectionAdmitted(() => {
        scheduleRelease();
      });
    }
    const execPromise = run(execCtx).then(execResult => ({
      kind: "settled",
      execResult
    }), error3 => ({
      kind: "errored",
      error: error3
    }));
    const raced = await Promise.race([execPromise, drainExpired.then(() => ({
      kind: "drain_expired"
    }))]);
    if (raced.kind === "drain_expired") {
      void execPromise.catch(() => void 0);
      return {
        kind: "steer_released",
        runtimeMs: Date.now() - startMs
      };
    }
    if (raced.kind === "errored") {
      if (released && !toolCtx.signal.aborted) {
        return {
          kind: "steer_released",
          runtimeMs: Date.now() - startMs,
          execErrorAfterRelease: raced.error
        };
      }
      throw raced.error;
    }
    return {
      kind: "completed",
      execResult: raced.execResult
    };
  } finally {
    if (releaseTimer !== void 0) {
      clearTimeout(releaseTimer);
    }
    if (drainTimer !== void 0) {
      clearTimeout(drainTimer);
    }
    unsubscribeSteer?.();
  }
}
function asRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function callMcpToolFailureReason(error3) {
  return error3 instanceof CustomToolCallError && error3.classification === ToolErrorClassification.INVALID_ARGS ? "invalid_argument" : void 0;
}
function reportSchemaNormalizationShims(ctx, shims, server, normalization) {
  if (normalization === void 0) return;
  if (normalization.renamedKeys > 0 || normalization.enumValues > 0) {
    shims.report(schemaKeySpelling.applied(void 0, {
      log: {
        server,
        renamed_keys: normalization.renamedKeys,
        enum_values: normalization.enumValues
      }
    }));
  }
  if (normalization.envelope !== void 0) {
    shims.report(argumentEnvelope.applied(void 0, {
      log: {
        server,
        direction: normalization.envelope
      }
    }));
  }
  if (normalization.stringifiedObjects > 0) {
    shims.report(stringifiedObjectArgument.applied(void 0, {
      log: {
        server,
        count: normalization.stringifiedObjects
      }
    }));
  }
  if (normalization.unmatchedRenames.length > 0) {
    shims.report(schemaUnmatchedKeyRename.applied(void 0, {
      log: {
        server,
        renames: normalization.unmatchedRenames.join(",")
      }
    }));
  }
  if (normalization.scalarArrayWraps.length > 0) {
    shims.report(schemaScalarArrayWrap.applied(void 0, {
      log: {
        server,
        keys: normalization.scalarArrayWraps.join(",")
      }
    }));
  }
  shims.flush(ctx);
}
function missingRequiredArgumentsMessage(toolName, missing, inputSchemaJson) {
  const noun = missing.length === 1 ? "argument" : "arguments";
  return `The call to ${toolName} was not sent: it is missing the required ${noun} ${missing.join(", ")}. Input schema:
${inputSchemaJson}
Rebuild the arguments from this schema before retrying.`;
}
function toProtoSystemReminders(systemReminders) {
  return systemReminders.map(body => new SystemReminder({
    body
  }));
}
function withStructuredSystemReminders(systemReminders) {
  return systemReminders.length > 0 ? {
    systemReminders: systemReminders.map(reminder => reminder.body)
  } : {};
}
async function renderMcpTool(_ctx, {
  result
}, _props) {
  switch (result.case) {
    case "success":
      return {
        content: result.value.content.map(item => {
          if (item.content.case === "text") {
            const textContent = item.content.value;
            if (textContent.outputLocation) {
              const totalSize = Number(textContent.outputLocation.sizeBytes);
              const lineCount = Number(textContent.outputLocation.lineCount);
              const sizeStr = totalSize >= 1024 ? `${(totalSize / 1024).toFixed(1)} KB` : `${totalSize} bytes`;
              return {
                type: "text",
                text: `Large output has been written to: ${textContent.outputLocation.filePath} (${sizeStr}, ${lineCount} lines)`
              };
            }
            return {
              type: "text",
              text: textContent.text
            };
          }
          if (item.content.case === "image") {
            return {
              type: "image",
              data: Buffer.from(item.content.value.data).toString("base64"),
              mimeType: item.content.value.mimeType
            };
          }
          throw new Error(`Unhandled content case: ${item.content.case}`);
        }),
        isError: result.value.isError,
        ...withStructuredSystemReminders(result.value.systemReminders)
      };
    case "rejected":
      return createStringResult(result.value.reason ? `Tool rejected: ${result.value.reason}` : "Tool rejected");
    case "error":
      {
        const {
          error: error3,
          readToolDefReminder
        } = result.value;
        let text4 = error3;
        if (readToolDefReminder.startsWith(error3)) {
          text4 = readToolDefReminder;
        } else if (readToolDefReminder) {
          text4 = `${error3}. ${readToolDefReminder}`;
        }
        return {
          ...createStringResult(`Error: ${text4}`),
          ...withStructuredSystemReminders(result.value.systemReminders)
        };
      }
    case "permissionDenied":
      if (result.value.isReadonly) {
        const reminder = trailingSerializedCatalogReminder(result.value.error);
        return createStringResult(reminder !== void 0 ? `${ASK_MODE_MODEL_ERROR}
${reminder}` : ASK_MODE_MODEL_ERROR);
      }
      return createStringResult(`Permission denied: ${result.value.error}`);
    case void 0:
      return createStringResult("Unknown error");
    default:
      {
        const _exhaustiveCheck = result;
        throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
      }
  }
}
var import_node_crypto9, __addDisposableResource17, __disposeResources17, logger39, McpPermissionDeniedError, DEDICATED_MCP_INVALID_ARGS_REMINDER, DynamicToolExecutionError, McpServerDoesNotExistError, McpToolDoesNotExistError, McpExecToolNotFoundError, APP_OWNED_MCP_SERVER_IDENTIFIERS, McpWithoutReadToolDefinitionError, McpInvalidArgsToolDefinitionReminderError, McpMissingRequiredArgumentsError, McpToolDefinitionChangedError, MCP_CATALOG_REFRESH_FAILED_GUIDANCE, McpCatalogRefreshFailedError, mcpCatalogChangesByState, MAX_TOOL_NAME_LENGTH, HASH_SUFFIX_LENGTH, MCP_STEER_RELEASE_DEFAULT_MIN_RUNTIME_MS, MCP_STEER_RELEASE_DRAIN_MS, SMART_MODE_MCP_PREFLIGHT_REJECTED_TELEMETRY_REASON, createMcpTool, descriptionForMcpAlias, envelopeFieldsInArguments, writeToFileInArguments, smartModeKeysInArguments, schemaKeySpelling, argumentEnvelope, stringifiedObjectArgument, schemaUnmatchedKeyRename, schemaScalarArrayWrap, missingRequiredArguments, createCallMcpTool;