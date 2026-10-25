function parseAnnotationsJson(annotationsJson) {
  if (annotationsJson === void 0 || annotationsJson.length === 0) {
    return void 0;
  }
  try {
    const parsed = JSON.parse(annotationsJson);
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : void 0;
  } catch {
    return void 0;
  }
}
function nonEmpty4(value) {
  return value === void 0 || value.length === 0 ? void 0 : value;
}
function rowPluginFromProto(server) {
  const plugin = nonEmpty4(server.plugin);
  const marketplace = nonEmpty4(server.marketplace);
  const pluginId = nonEmpty4(server.pluginDbId);
  const marketplaceId = nonEmpty4(server.marketplaceId);
  return {
    ...(plugin === void 0 ? {} : {
      plugin
    }),
    ...(marketplace === void 0 ? {} : {
      marketplace
    }),
    ...(pluginId === void 0 ? {} : {
      pluginId
    }),
    ...(marketplaceId === void 0 ? {} : {
      marketplaceId
    })
  };
}
function serverPlacedRowName(server) {
  return nonEmpty4(server.displayName) ?? server.tools.find(tool => tool.providerIdentifier.length > 0)?.providerIdentifier ?? server.serverIdentifier;
}
function toNamedToolDefinition(server, serverName, tool, plugin) {
  const toolName = tool.toolName || tool.name;
  return {
    clientKey: server.serverIdentifier,
    providerIdentifier: serverName,
    ...plugin,
    toolName,
    name: tool.name || `${server.serverIdentifier}-${toolName}`,
    description: tool.description || void 0,
    inputSchema: mcpInputSchemaToJson(tool),
    outputSchema: parseMcpOutputSchemaJson(tool.outputSchemaJson),
    annotations: parseAnnotationsJson(tool.annotationsJson)
  };
}
function serverPlacedRowFromProto(server) {
  const plugin = rowPluginFromProto(server);
  const serverName = serverPlacedRowName(server);
  const tools = server.tools.map(tool => toNamedToolDefinition(server, serverName, tool, plugin));
  return {
    serverIdentifier: server.serverIdentifier,
    rowServerIdentifier: server.rowServerIdentifier || server.serverIdentifier,
    serverName,
    accountLabel: server.accountLabel || DEFAULT_MCP_ACCOUNT_KEY,
    url: server.url,
    normalizedUrl: canonicalMcpServerUrl(server.url),
    servedBy: server.servedBy,
    status: normalizeStatus(server.status),
    tools,
    instructions: nonEmpty4(server.instructions),
    plugin
  };
}
function serverPlacedRowInstructions(row) {
  return row.status === "needsAuth" ? void 0 : row.instructions;
}
function placementSnapshotFromResponse(response) {
  const rows = new Map();
  const serverPlacedIdentifiers = new Set();
  const serverPlacedUrls = new Set();
  for (const server of response.servers) {
    if (server.placement !== McpPlacement.SERVER) {
      continue;
    }
    if (server.serverIdentifier.length === 0) {
      continue;
    }
    const row = serverPlacedRowFromProto(server);
    rows.set(row.serverIdentifier, row);
    serverPlacedIdentifiers.add(row.serverIdentifier);
    serverPlacedIdentifiers.add(row.rowServerIdentifier);
    if (row.normalizedUrl !== void 0) {
      serverPlacedUrls.add(row.normalizedUrl);
    }
  }
  return {
    rows,
    serverPlacedIdentifiers,
    serverPlacedUrls
  };
}
function isServerPlacedDefinition(snapshot, definition) {
  if (snapshot.serverPlacedIdentifiers.has(definition.identifier) || definition.authStorageKey !== void 0 && snapshot.serverPlacedIdentifiers.has(definition.authStorageKey)) {
    return true;
  }
  const url2 = canonicalMcpServerUrl(definition.url);
  return url2 !== void 0 && snapshot.serverPlacedUrls.has(url2);
}
function withRowStatus(snapshot, serverIdentifier, status) {
  const row = snapshot.rows.get(serverIdentifier);
  if (row === void 0 || row.status === status) {
    return snapshot;
  }
  const rows = new Map(snapshot.rows);
  rows.set(serverIdentifier, {
    ...row,
    status,
    tools: status === "needsAuth" ? [] : row.tools
  });
  return {
    rows,
    serverPlacedIdentifiers: snapshot.serverPlacedIdentifiers,
    serverPlacedUrls: snapshot.serverPlacedUrls
  };
}
function withoutRow(snapshot, serverIdentifier) {
  const row = snapshot.rows.get(serverIdentifier);
  if (row === void 0) {
    return snapshot;
  }
  const rows = new Map(snapshot.rows);
  rows.delete(serverIdentifier);
  const serverPlacedIdentifiers = new Set();
  const serverPlacedUrls = new Set();
  for (const remaining of rows.values()) {
    serverPlacedIdentifiers.add(remaining.serverIdentifier);
    serverPlacedIdentifiers.add(remaining.rowServerIdentifier);
    if (remaining.normalizedUrl !== void 0) {
      serverPlacedUrls.add(remaining.normalizedUrl);
    }
  }
  return {
    rows,
    serverPlacedIdentifiers,
    serverPlacedUrls
  };
}
function serverPlacedRowToSnapshot(row, snapshotGeneration) {
  return {
    serverIdentifier: row.serverIdentifier,
    serverName: row.serverName,
    ...row.plugin,
    status: snapshotStatusForRow(row.status),
    tools: (row.status === "needsAuth" ? [] : row.tools).map(tool => ({
      name: tool.toolName,
      description: tool.description,
      inputSchema: tool.inputSchema,
      outputSchema: tool.outputSchema,
      title: tool.title,
      annotations: tool.annotations,
      _meta: tool._meta
    })),
    resources: [],
    prompts: [],
    instructions: serverPlacedRowInstructions(row),
    snapshotGeneration
  };
}
function snapshotStatusForRow(status) {
  switch (status) {
    case "connected":
      return "connected";
    case "needsAuth":
      return "needsAuth";
    case "error":
      return "error";
    case "loading":
      return "initializing";
  }
}
function serverPlacedSetKey(snapshot) {
  const identifiers = [...snapshot.serverPlacedIdentifiers].sort();
  const urls = [...snapshot.serverPlacedUrls].sort();
  return `${identifiers.join("\0")}|${urls.join("\0")}`;
}
var DEFAULT_MCP_ACCOUNT_KEY, EMPTY_PLACEMENT_SNAPSHOT;
var init_placement_snapshot = __esm({
  "../placement-routing-mcp/dist/placement-snapshot.js"() {
    "use strict";

    init_dist8();
    init_dist25();
    init_mcp_tool_pb2();
    DEFAULT_MCP_ACCOUNT_KEY = "default";
    EMPTY_PLACEMENT_SNAPSHOT = {
      rows: new Map(),
      serverPlacedIdentifiers: new Set(),
      serverPlacedUrls: new Set()
    };
  }
});
var ServerPlacedMcpClient, PlacementUnknownMcpClient;
var init_server_placed_client = __esm({
  "../placement-routing-mcp/dist/server-placed-client.js"() {
    "use strict";

    init_dist29();
    init_placement_snapshot();
    ServerPlacedMcpClient = class {
      constructor(row, callTool_) {
        this.row = row;
        this.callTool_ = callTool_;
        this.config = void 0;
        this.serverName = row.serverName;
        this.plugin = row.plugin.plugin;
        this.marketplace = row.plugin.marketplace;
        this.pluginId = row.plugin.pluginId;
        this.marketplaceId = row.plugin.marketplaceId;
      }
      async getTools(_ctx) {
        return this.row.tools.map(tool => ({
          name: tool.toolName,
          description: tool.description,
          inputSchema: tool.inputSchema,
          outputSchema: tool.outputSchema,
          title: tool.title,
          annotations: tool.annotations,
          _meta: tool._meta
        }));
      }
      callTool(ctx, name17, args, toolCallId, elicitationProvider) {
        const tool = this.row.tools.find(candidate => candidate.toolName === name17 || candidate.name === name17);
        if (tool === void 0) {
          return Promise.reject(new McpToolNotFoundError(name17, this.row.tools.map(candidate => candidate.toolName)));
        }
        return this.callTool_(ctx, this.row, tool.name, args, toolCallId, elicitationProvider);
      }
      async getInstructions(_ctx) {
        return serverPlacedRowInstructions(this.row);
      }
      async getState(_ctx) {
        switch (this.row.status) {
          case "connected":
            return {
              kind: "ready"
            };
          case "needsAuth":
            return {
              kind: "requires_authentication",
              url: "",
              callback: async () => {}
            };
          case "error":
            return {
              kind: "error"
            };
          case "loading":
            return {
              kind: "loading"
            };
        }
      }
      async listResources(_ctx) {
        return {
          resources: []
        };
      }
      async readResource(_ctx, args) {
        throw new Error(`Resource ${args.uri} is unavailable: server-placed MCP server "${this.row.serverIdentifier}" exposes tools only`);
      }
      async listPrompts(_ctx) {
        return [];
      }
      async getPrompt(_ctx, name17, _args) {
        throw new Error(`Prompt ${name17} is unavailable: server-placed MCP server "${this.row.serverIdentifier}" exposes tools only`);
      }
    };
    PlacementUnknownMcpClient = class {
      constructor(serverIdentifier, message) {
        this.message = message;
        this.config = void 0;
        this.serverName = serverIdentifier;
      }
      async getTools(_ctx) {
        return [];
      }
      async callTool() {
        throw new Error(this.message);
      }
      async getInstructions(_ctx) {
        return void 0;
      }
      async getState(_ctx) {
        return {
          kind: "error",
          message: this.message
        };
      }
      async listResources(_ctx) {
        return {
          resources: []
        };
      }
      async readResource() {
        throw new Error(this.message);
      }
      async listPrompts(_ctx) {
        return [];
      }
      async getPrompt() {
        throw new Error(this.message);
      }
    };
  }
});
function coalesceLeaseEvents(events) {
  let full = false;
  let reason;
  const serverIdentifiers = new Set();
  for (const event of events) {
    reason ??= event?.reason;
    if (isFullMcpLeaseInvalidation(event)) {
      full = true;
      continue;
    }
    for (const identifier2 of event?.serverIdentifiers ?? []) {
      serverIdentifiers.add(identifier2);
    }
  }
  if (full) {
    return reason === void 0 ? void 0 : {
      reason
    };
  }
  return {
    serverIdentifiers: [...serverIdentifiers],
    reason
  };
}
function rowFingerprint(row) {
  return JSON.stringify([row.status, row.instructions ?? null, [row.plugin.plugin ?? null, row.plugin.marketplace ?? null, row.plugin.pluginId ?? null, row.plugin.marketplaceId ?? null], row.tools.map(tool => [tool.name, tool.toolName, tool.providerIdentifier, tool.title ?? null, tool.description ?? null, tool.inputSchema ?? null, tool.outputSchema ?? null, tool.annotations ?? null])]);
}
function changedServerIdentifiers(previous, next) {
  const changed = new Set();
  for (const [identifier2, row] of next.rows) {
    const before = previous.rows.get(identifier2);
    if (before === void 0 || rowFingerprint(before) !== rowFingerprint(row)) {
      changed.add(identifier2);
    }
  }
  for (const identifier2 of previous.rows.keys()) {
    if (!next.rows.has(identifier2)) {
      changed.add(identifier2);
    }
  }
  return [...changed];
}
function httpServerUrl(config2) {
  const url2 = config2 !== void 0 && "url" in config2 ? config2.url.trim() : void 0;
  return url2 !== void 0 && /^https?:\/\//i.test(url2) ? url2 : void 0;
}
function sortedKeysJson(value) {
  return JSON.stringify(value, (_key, nested) => nested !== null && typeof nested === "object" && !Array.isArray(nested) ? Object.fromEntries(Object.entries(nested).sort(([a], [b2]) => a < b2 ? -1 : a > b2 ? 1 : 0)) : nested);
}
async function placementStateOf(ctx, client) {
  try {
    const state = await client.getState(ctx);
    return state.kind === "requires_authentication" || state.kind === "error" ? state.kind : "";
  } catch {
    return "unreadable";
  }
}
async function readWrappedInputRows(ctx, lease) {
  const clients = await lease.getClients(ctx);
  const rows = new Map();
  await Promise.all(Object.entries(clients).map(async ([identifier2, client]) => {
    const url2 = httpServerUrl(client.config);
    if (url2 === void 0) {
      return;
    }
    const state = await placementStateOf(ctx, client);
    const inputs = (0, import_node_crypto58.createHash)("sha256").update(JSON.stringify([sortedKeysJson(client.config), state])).digest("hex");
    rows.set(identifier2, {
      url: url2,
      inputs
    });
  }));
  return rows;
}
function wrappedInputsMoved(previous, current) {
  const snapshots = [...previous.snapshots, ...current.snapshots];
  const identifiers = new Set([...previous.rows.keys(), ...current.rows.keys()]);
  for (const identifier2 of identifiers) {
    const before = previous.rows.get(identifier2);
    const after = current.rows.get(identifier2);
    if (before?.inputs === after?.inputs) {
      continue;
    }
    const url2 = after?.url ?? before?.url;
    const placed = snapshots.map(snapshot => isServerPlacedDefinition(snapshot, {
      identifier: identifier2,
      url: url2
    }));
    if (placed.every(value => value === placed[0])) {
      return true;
    }
  }
  return false;
}
var import_node_crypto58, logger152, DEFAULT_LISTING_TTL_MS, DEFAULT_LISTING_RETRY_MS, DEFAULT_LISTING_REFUSED_TTL_MS, DEFAULT_NEEDS_AUTH_BACKOFF_MAX_MS, PlacementRoutingMcpProvider;