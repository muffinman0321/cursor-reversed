function serverFingerprint(server) {
  const tools = sortByCanonicalJson(server.tools.map(t => ({
    name: t.toolName,
    description: t.description,
    inputSchema: t.inputSchema,
    outputSchema: t.outputSchema
  })));
  const resources = sortByCanonicalJson(server.resources.map(r => ({
    uri: r.uri,
    name: r.name,
    description: r.description,
    mimeType: r.mimeType
  })));
  const prompts = sortByCanonicalJson(server.prompts.map(p2 => ({
    name: p2.name,
    description: p2.description,
    arguments: p2.arguments
  })));
  return canonicalJsonString({
    id: server.serverIdentifier,
    name: server.serverName,
    plugin: server.plugin,
    marketplace: server.marketplace,
    pluginId: server.pluginId,
    marketplaceId: server.marketplaceId,
    tools,
    resources,
    prompts,
    instructions: server.instructions,
    status: server.status
  });
}
var import_node_crypto23, import_promises30, import_node_os16, import_node_path53, __addDisposableResource36, __disposeResources36, mcpFilesystemDivergence, mcpFilesystemSyncCheck, mcpFilesystemSyncExpectedServers, mcpFilesystemSyncActualServers, mcpFilesystemSyncServersMissing, mcpFilesystemSyncToolMismatches, baseLogger, MCP_FS_STRUCTURED_LOG_OPT_IN_METADATA_KEY, logger46, MCPS_SUBDIR, MCP_TOOLS_SUBDIR, SERVER_METADATA_FILENAME, MCP_RESOURCES_SUBDIR, MCP_PROMPTS_SUBDIR, STAGING_SUFFIX, PREV_SUFFIX, INSTRUCTIONS_FILENAME, STATUS_FILENAME, MCP_AUTH_TOOL_NAME2, DEFAULT_MCP_AUTH_TOOL_DESCRIPTION, DEFAULT_MCP_ERROR_STATUS_MESSAGE, DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE, DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE_NO_VIRTUAL_TOOL, CURSOR_DIR_GITIGNORE_MANAGED_START, CURSOR_DIR_GITIGNORE_MANAGED_END, CURSOR_DIR_GITIGNORE_CONTENT, DEFAULT_DEBOUNCE_MS, CLIENT_FETCH_TIMEOUT_MS, McpFileSystemWriter;