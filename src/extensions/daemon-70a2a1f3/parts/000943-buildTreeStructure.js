async function buildTreeStructure(dirPath) {
  const entries = await (0, import_promises45.readdir)(dirPath, {
    withFileTypes: true
  }).catch(() => []);
  const nodes = [];
  for (const entry of entries) {
    const fullPath = path32.join(dirPath, entry.name);
    const node = {
      name: entry.name,
      path: fullPath,
      isDirectory: entry.isDirectory()
    };
    if (entry.isDirectory()) {
      node.children = await buildTreeStructure(fullPath);
    }
    nodes.push(node);
  }
  return nodes.sort((a, b2) => {
    if (a.isDirectory && !b2.isDirectory) return -1;
    if (!a.isDirectory && b2.isDirectory) return 1;
    return a.name.localeCompare(b2.name);
  });
}
function formatTreeNode(node, prefix = "", isLast = true) {
  const connector = isLast ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 ";
  const displayName = node.isDirectory ? `${node.name}/` : node.name;
  const lines2 = [`${prefix}${connector}${displayName}`];
  const children = node.children;
  if (children?.length) {
    const childPrefix = prefix + (isLast ? "    " : "\u2502   ");
    children.forEach((child, index) => {
      const childIsLast = index === children.length - 1;
      lines2.push(...formatTreeNode(child, childPrefix, childIsLast));
    });
  }
  return lines2;
}
async function generateTreeListingForPath(notesPath) {
  const exists = await (0, import_promises45.access)(notesPath, import_promises45.constants.R_OK).then(() => true, () => false);
  if (!exists) {
    return "(No notes directory yet - will be created when you write your first note)";
  }
  const tree = await buildTreeStructure(notesPath);
  if (tree.length === 0) {
    return "(Notes directory is empty)";
  }
  return tree.flatMap((node, index) => formatTreeNode(node, "", index === tree.length - 1)).join("\n");
}
async function generateConversationNotesTreeListing(projectDir, notesSessionId) {
  const notesPath = path32.join(projectDir, "agent-notes", notesSessionId);
  return generateTreeListingForPath(notesPath);
}
async function generateSharedNotesTreeListing(projectDir) {
  const notesPath = path32.join(projectDir, "agent-notes", "shared");
  return generateTreeListingForPath(notesPath);
}
var import_promises45, path32;
var init_notes = __esm({
  "../local-exec/dist/notes.js"() {
    "use strict";

    import_promises45 = require("node:fs/promises");
    path32 = __toESM(require("node:path"), 1);
  }
});
async function getGitRepoPathForWorkspacePath(ctx, gitExecutor, path57) {
  try {
    const result = await gitExecutor.exec(ctx, path57, ["rev-parse", "--show-toplevel"], {
      caller: "getGitRepoPathForWorkspacePath"
    });
    return result.stdout.trim();
  } catch {
    return null;
  }
}
async function getGitStatusForRepoPath(ctx, gitExecutor, repoPath, timeoutMs) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const _span = __addDisposableResource52(env_1, createSpan(ctx.withName("LocalRequestContextExecutor.getGitStatusForRepoPath")), false);
    try {
      const result = await gitExecutor.exec(ctx, repoPath, ["--no-optional-locks", "status", "--short", "--branch"], {
        timeout: timeoutMs,
        caller: "getGitStatusForRepoPath"
      });
      return result.stdout;
    } catch {
      return void 0;
    }
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources52(env_1);
  }
}
async function getGitBranchForRepoPath(ctx, gitExecutor, repoPath, timeoutMs) {
  try {
    const result = await gitExecutor.exec(ctx, repoPath, ["rev-parse", "--abbrev-ref", "HEAD"], {
      timeout: timeoutMs,
      caller: "getGitBranchForRepoPath"
    });
    const branch = result.stdout.trim();
    if (branch === "HEAD" || branch.length === 0) {
      return void 0;
    }
    return branch;
  } catch {
    return void 0;
  }
}
async function getGitInfoForRepoPathWithinBudget(ctx, gitExecutor, repoPath, budgetMs) {
  const withTimeoutBudget = operation => {
    let timeoutHandle;
    const timeoutPromise = new Promise(resolve31 => {
      timeoutHandle = setTimeout(() => {
        resolve31(void 0);
      }, budgetMs);
    });
    const raced = Promise.race([operation.catch(() => void 0), timeoutPromise]);
    return raced.finally(() => {
      if (timeoutHandle !== void 0) {
        clearTimeout(timeoutHandle);
      }
    });
  };
  const [status, branchName] = await Promise.all([withTimeoutBudget(getGitStatusForRepoPath(ctx, gitExecutor, repoPath, budgetMs)), withTimeoutBudget(getGitBranchForRepoPath(ctx, gitExecutor, repoPath, budgetMs))]);
  return {
    status,
    branchName
  };
}
async function buildNetworkAllowlistInfo(teamSettings, homeDir, repoPath) {
  const [defaults2, adminControls] = await Promise.all([teamSettings.getDefaultNetworkAllowlist(), teamSettings.getNetworkAccessControls()]);
  const explicitEntries = [...adminControls.allowlist];
  const perUserPath = `${homeDir}/.cursor/sandbox.json`;
  const perUserPolicy = await loadSandboxPolicyFromFileOrUndefined(perUserPath, homeDir);
  if (perUserPolicy && perUserPolicy.type !== "insecure_none" && perUserPolicy.networkPolicy?.allow) {
    explicitEntries.push(...perUserPolicy.networkPolicy.allow);
  }
  if (repoPath) {
    const perRepoPath = `${repoPath}/.cursor/sandbox.json`;
    const perRepoPolicy = await loadSandboxPolicyFromFileOrUndefined(perRepoPath, repoPath);
    if (perRepoPolicy && perRepoPolicy.type !== "insecure_none" && perRepoPolicy.networkPolicy?.allow) {
      explicitEntries.push(...perRepoPolicy.networkPolicy.allow);
    }
  }
  const uniqueEntries = [...new Set(explicitEntries)];
  return {
    hasDefaults: defaults2.available && defaults2.allowlist.length > 0,
    explicitEntries: uniqueEntries
  };
}
async function computeEnv(_ctx, workspacePaths, options2 = {}) {
  const {
    projectDir,
    notesSessionId,
    metaAgentNotesEnabled,
    getSmartModeClassifierAutoModeEnabled,
    devForceNextSmartModeClassifierBlockToken,
    isWorkingDirHomeDir,
    getSandboxEnabled,
    getSandboxSupported,
    getNetworkAllowlistInfo,
    userTerminalHint,
    artifactsFolder,
    secretRedactionEnabled,
    getComputerUseSupported,
    getMockPromptTime
  } = options2;
  const osVersion = `${import_node_os22.default.platform()} ${import_node_os22.default.release()}`;
  const shell = getSuggestedShell(userTerminalHint);
  const mockPromptTime = getMockPromptTime?.();
  const timeZone = (() => {
    try {
      const resolvedOptions = new Intl.DateTimeFormat().resolvedOptions();
      return resolvedOptions.timeZone ?? void 0;
    } catch {
      return void 0;
    }
  })();
  const projectFolder = projectDir;
  const terminalsFolder = projectDir ? `${projectDir}/terminals` : void 0;
  const agentSharedNotesFolder = projectDir && metaAgentNotesEnabled !== true ? `${projectDir}/agent-notes/shared` : void 0;
  const agentConversationNotesFolder = projectDir && notesSessionId ? `${projectDir}/agent-notes/${notesSessionId}` : void 0;
  const agentTranscriptsFolder = projectDir ? `${projectDir}/agent-transcripts` : void 0;
  const sandboxEnabled = getSandboxEnabled ? getSandboxEnabled() : false;
  const sandboxSupported = getSandboxSupported?.();
  const smartModeClassifierAutoMode = getSmartModeClassifierAutoModeEnabled?.();
  let networkAllowlistInfo;
  if (getNetworkAllowlistInfo) {
    try {
      networkAllowlistInfo = await getNetworkAllowlistInfo();
    } catch {
      networkAllowlistInfo = void 0;
    }
  }
  return new RequestContextEnv({
    osVersion,
    workspacePaths,
    shell,
    sandboxEnabled,
    projectFolder,
    terminalsFolder,
    agentSharedNotesFolder,
    agentConversationNotesFolder,
    agentTranscriptsFolder,
    timeZone,
    processWorkingDirectory: process.cwd(),
    artifactsFolder,
    ...(smartModeClassifierAutoMode !== void 0 && {
      smartModeClassifierAutoModeEnabled: smartModeClassifierAutoMode
    }),
    ...(devForceNextSmartModeClassifierBlockToken !== void 0 && {
      devForceNextSmartModeClassifierBlockToken
    }),
    ...(mockPromptTime !== void 0 && {
      devMockPromptTime: Timestamp.fromDate(mockPromptTime)
    }),
    ...(secretRedactionEnabled !== void 0 && {
      secretRedactionEnabled
    }),
    ...(sandboxSupported !== void 0 && {
      sandboxSupported
    }),
    ...(networkAllowlistInfo?.hasDefaults !== void 0 && {
      sandboxNetworkHasDefaults: networkAllowlistInfo.hasDefaults
    }),
    ...(networkAllowlistInfo?.explicitEntries && networkAllowlistInfo.explicitEntries.length > 0 && {
      sandboxNetworkExplicitAllowlist: networkAllowlistInfo.explicitEntries
    }),
    ...(getComputerUseSupported !== void 0 && {
      computerUseSupported: getComputerUseSupported()
    }),
    ...(isWorkingDirHomeDir !== void 0 && {
      isWorkingDirHomeDir
    })
  });
}
function buildLegacyMcpRequestContextFields(mcpState, options2) {
  const servers = options2?.internalBrowserProvidersOnly === true ? mcpState.servers.filter(server => BROWSER_MCP_PROVIDER_IDS.has(server.serverIdentifier)) : mcpState.servers;
  return {
    tools: servers.flatMap(server => server.tools).map(tool => new McpToolDefinition({
      name: tool.name,
      providerIdentifier: tool.providerIdentifier,
      toolName: tool.toolName,
      description: tool.description,
      ...(options2?.inputSchemaJson === true ? {
        inputSchemaJson: tool.inputSchema === void 0 ? void 0 : JSON.stringify(tool.inputSchema)
      } : {
        inputSchema: tool.inputSchema ? Value.fromJson(tool.inputSchema) : void 0
      })
    })),
    mcpInstructions: mcpState.servers.flatMap(server => server.instructions)
  };
}
function buildMcpMetaToolOptions(mcpState, options2) {
  const slimDescriptors = options2?.slimDescriptors === true;
  const mcpDescriptors = mcpState.servers.map(server => {
    const instructions = server.instructions.map(i => i.instructions).filter(Boolean).join("\n");
    const toolDescriptors = server.tools.map(tool => new McpToolDescriptor({
      toolName: tool.toolName,
      ...toolAnnotationsJsonField(tool.annotations),
      ...(slimDescriptors ? {} : {
        description: tool.description,
        ...(options2?.inputSchemaJson === true ? {
          inputSchemaJson: tool.inputSchema === void 0 ? void 0 : JSON.stringify(tool.inputSchema)
        } : {
          inputSchema: tool.inputSchema !== void 0 ? Value.fromJson(tool.inputSchema) : void 0
        })
      })
    }));
    if (supportsInteractiveMcpAuth(server.serverIdentifier) && (options2?.alwaysExposeVirtualMcpAuthTool === true || server.status === "needsAuth") && !toolDescriptors.some(tool => tool.toolName === MCP_AUTH_TOOL_NAME2)) {
      toolDescriptors.push(new McpToolDescriptor({
        toolName: MCP_AUTH_TOOL_NAME2,
        ...(slimDescriptors ? {} : {
          description: DEFAULT_MCP_AUTH_TOOL_DESCRIPTION,
          ...(options2?.inputSchemaJson === true ? {
            inputSchemaJson: JSON.stringify(MCP_AUTH_INPUT_SCHEMA2)
          } : {
            inputSchema: Value.fromJson(MCP_AUTH_INPUT_SCHEMA2)
          })
        })
      }));
    }
    return new McpDescriptor({
      serverIdentifier: server.serverIdentifier,
      serverName: server.serverName,
      plugin: server.plugin,
      marketplace: server.marketplace,
      pluginDbId: server.pluginId,
      marketplaceId: server.marketplaceId,
      serverUseInstructions: instructions || void 0,
      tools: toolDescriptors
    });
  });
  return new McpMetaToolOptions({
    enabled: true,
    mcpDescriptors
  });
}
function normalizeIdentifier(identifier2) {
  const trimmed = identifier2?.trim();
  return trimmed ? trimmed : void 0;
}
function getInstructionServerIdentifier(instruction) {
  return normalizeIdentifier(instruction.serverIdentifier);
}
function resolveInstructionIdentifier(instruction, providerIdentifierToClientKey) {
  const explicitIdentifier = getInstructionServerIdentifier(instruction);
  if (explicitIdentifier) {
    return explicitIdentifier;
  }
  const serverName = normalizeIdentifier(instruction.serverName);
  if (!serverName) {
    return void 0;
  }
  return providerIdentifierToClientKey.get(serverName) ?? serverName;
}
function buildMcpState(tools, instructions, clientStatuses) {
  const providerIdentifierToClientKey = new Map();
  for (const tool of tools) {
    if (!providerIdentifierToClientKey.has(tool.providerIdentifier)) {
      providerIdentifierToClientKey.set(tool.providerIdentifier, tool.clientKey);
    }
  }
  const instructionIdentifiers = instructions.map(instruction => resolveInstructionIdentifier(instruction, providerIdentifierToClientKey)).filter(identifier2 => Boolean(identifier2));
  const serverIdentifiers = [...new Set([...tools.map(tool => tool.clientKey), ...instructionIdentifiers, ...Array.from(clientStatuses?.entries() ?? []).filter(([, info2]) => info2.status !== "connected").map(([identifier2]) => identifier2)])];
  const result = {
    servers: serverIdentifiers.map(serverIdentifier => {
      const serverTools = tools.filter(tool => tool.clientKey === serverIdentifier);
      const serverName = serverTools[0]?.providerIdentifier ?? serverIdentifier;
      return {
        serverName,
        serverIdentifier,
        plugin: serverTools[0]?.plugin,
        marketplace: serverTools[0]?.marketplace,
        tools: serverTools,
        instructions: instructions.filter(instruction => resolveInstructionIdentifier(instruction, providerIdentifierToClientKey) === serverIdentifier),
        status: clientStatuses?.get(serverIdentifier)?.status,
        errorMessage: clientStatuses?.get(serverIdentifier)?.errorMessage
      };
    })
  };
  return result;
}
async function computeMcpClientStatuses(ctx, lease) {
  const clients = await lease.getClients(ctx).catch(error3 => {
    logger54.warn(ctx, "Error fetching MCP clients", {
      error: error3
    });
    return {};
  });
  const entries = await Promise.all(Object.entries(clients).map(async ([serverIdentifier, client]) => {
    const state = await client.getState(ctx).catch(() => ({
      kind: "error",
      message: "Failed to fetch MCP client state"
    }));
    const info2 = {
      status: mcpClientStateToServerStatus(state),
      errorMessage: state.kind === "error" && state.message !== void 0 ? state.message : void 0
    };
    return [serverIdentifier, info2];
  }));
  return new Map(entries);
}
function buildMcpStateExecResult(mcpState) {
  return new McpStateExecResult({
    result: {
      case: "success",
      value: new McpStateSuccess({
        servers: mcpState.servers.map(server => new McpStateServer({
          serverName: server.serverName,
          serverIdentifier: server.serverIdentifier,
          plugin: server.plugin,
          marketplace: server.marketplace,
          tools: server.tools.map(tool => new McpToolDefinition({
            name: tool.name,
            providerIdentifier: tool.providerIdentifier,
            toolName: tool.toolName,
            description: tool.description,
            inputSchema: tool.inputSchema ? Value.fromJson(tool.inputSchema) : void 0,
            metaJson: encodeMcpMetaJson(tool._meta),
            ...toolAnnotationsJsonField(tool.annotations)
          })),
          instructions: server.instructions,
          status: server.status,
          errorMessage: server.errorMessage
        }))
      })
    }
  });
}
var import_node_os22, __addDisposableResource52, __disposeResources52, GIT_INFO_BUDGET_TIMEOUT_MS, GLOBAL_CACHE_REBUILD_DEBOUNCE_MS, logger54, MCP_AUTH_INPUT_SCHEMA2, SimpleMcpStateAccessor, LocalMcpStateExecutor, LocalRequestContextExecutor;