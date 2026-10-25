var init_get_mcp_tools = __esm({
  "../agent/dist/tools/mcp/get-mcp-tools.js"() {
    "use strict";

    init_dist8();
    init_node2();
    init_dist17();
    init_dist();
    init_tailnet_mcp();
    init_agent_pb();
    init_get_mcp_tools_tool_pb();
    init_mcp_exec_pb();
    init_mcp_pb();
    init_esm2();
    init_index_esm();
    init_zod();
    init_project_workspace_mcp_tools();
    init_mcp_metrics();
    init_common4();
    init_core2();
    init_builtin_tools();
    init_meta_tool_names();
    __addDisposableResource16 = function (env, value, async) {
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
    __disposeResources16 = (function (SuppressedError2) {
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
    DEFAULT_GET_MCP_TOOLS_NAME = "GetMcpTools";
    MCP_AUTH_TOOL_NAME = "mcp_auth";
    MAX_DESCRIPTION_LENGTH2 = 200;
    CONTROL_CHARACTERS_REGEX = /[\u0000-\u001F\u007F]/g;
    FILE_OUTPUT_THRESHOLD_BYTES = 12e3;
    MAX_REGEX_PATTERN_LENGTH = 256;
    MCP_AUTH_INPUT_SCHEMA = {
      type: "object",
      properties: {},
      additionalProperties: false
    };
    createGetMcpToolsTool = (mcpMetaToolOptions, options2) => {
      const writeExecutor = options2?.resourceAccessor?.get(writeExecutorResource);
      const projectDir = options2?.projectDir;
      const useDynamicToolNamespaces = options2?.dynamicToolRegistry !== void 0;
      const getMcpToolsToolName = options2?.toolName ?? DEFAULT_GET_MCP_TOOLS_NAME;
      const snapshotDescriptors = mcpMetaToolOptions.mcpDescriptors;
      const allowInteractiveMcpAuth = options2?.allowInteractiveMcpAuth === true;
      const dynamicToolRegistry = options2?.dynamicToolRegistry;
      const omitBuiltinToolNamesFromDescription = options2?.omitBuiltinToolNamesFromDescription === true;
      const isMcpToolBlocked = options2?.isMcpToolBlocked;
      const dropBlockedTools = (servers, isBlocked) => {
        return servers.map(server => {
          const filteredTools = server.descriptor.tools.filter(tool => !isBlocked({
            serverIdentifier: server.descriptor.serverIdentifier,
            toolName: tool.toolName
          }));
          if (filteredTools.length === server.descriptor.tools.length) {
            return server;
          }
          return {
            ...server,
            descriptor: new McpDescriptor({
              ...server.descriptor,
              tools: filteredTools
            })
          };
        });
      };
      const serverField = external_exports.string().optional().describe("MCP server identifier to inspect.");
      const namespaceField = external_exports.string().optional().describe("Dynamic namespace to inspect, e.g. an MCP server.");
      const serverToolNameField = external_exports.string().optional().describe("Tool name within the server. Requires server to be set.");
      const namespaceToolNameField = external_exports.string().optional().describe("Tool name within the namespace. Requires namespace to be set.");
      const serverPatternField = external_exports.string().optional().describe(`RE2 regex pattern to search server and tool names (max ${MAX_REGEX_PATTERN_LENGTH} chars). Optionally combine with server to scope the search.`);
      const namespacePatternField = external_exports.string().optional().describe(`RE2 regex pattern to search namespace and tool names (max ${MAX_REGEX_PATTERN_LENGTH} chars). Optionally combine with namespace to scope the search.`);
      const serverParametersSchema = external_exports.object({
        server: serverField,
        toolName: serverToolNameField,
        pattern: serverPatternField
      });
      const namespaceParametersSchema = external_exports.object({
        namespace: namespaceField,
        toolName: namespaceToolNameField,
        pattern: namespacePatternField
      });
      const execute = async (parentCtx, interactionHandler, args, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource16(env_1, createSpan(parentCtx.withName("getMcpToolsExecute")), false);
          const startTime = Date.now();
          const mode = getGetMcpToolsMode(args);
          const emitSuccessMetrics = (ctx, result, dims) => {
            const durationMs2 = Date.now() - startTime;
            const responseBytes = result.result.case === "success" ? Buffer.byteLength(result.result.value.content, "utf8") : 0;
            emitGetMcpToolsMetrics(ctx, {
              mode,
              durationMs: durationMs2,
              success: true,
              resultCount: dims.resultCount,
              responseBytes,
              payloadBytes: dims.payloadBytes,
              wroteToFile: dims.wroteToFile
            });
          };
          const emitErrorMetrics = (ctx, failureReason, error3) => {
            const durationMs2 = Date.now() - startTime;
            emitGetMcpToolsMetrics(ctx, {
              mode,
              durationMs: durationMs2,
              success: false,
              failureReason
            });
            if (error3 !== void 0) {
              reportMcpMetaToolFailure(ctx, error3, {
                tool: getMcpToolsToolName,
                failureReason,
                retryable: false,
                mode,
                durationMs: durationMs2
              });
            }
          };
          try {
            validateArgs(args, useDynamicToolNamespaces);
          } catch (error3) {
            emitErrorMetrics(spanCtxt.ctx, GET_MCP_TOOLS_FAILURE_REASONS.INVALID_ARGS, error3);
            throw error3;
          }
          const baseArgs = createCallArgs(meta.toolCallId, args);
          const baseToolCall = createToolCallProto2(baseArgs);
          return await interactionHandler.executeToolCall(spanCtxt.ctx, baseToolCall, meta.toolCallId, async ctx => {
            const restrictProjectWorkspace = await isProjectWorkspaceConversation(ctx, meta.stateHandler);
            const isBlocked = tool2 => isMcpToolBlocked?.(tool2) === true || restrictProjectWorkspace && isProjectWorkspaceMutationMcpTool(tool2);
            const requestsBuiltinNamespace = args.server !== void 0 && dynamicToolRegistry !== void 0 && !dynamicToolRegistry.isEmpty() && isReservedDynamicToolsNamespace(args.server);
            const resolvedServers = requestsBuiltinNamespace ? [] : dropBlockedTools((await resolveMcpServersForExecution(ctx, options2?.resourceAccessor, snapshotDescriptors, allowInteractiveMcpAuth, args.server !== void 0 ? [args.server] : [])).servers, isBlocked);
            let servers = mergeBuiltinToolsServer(resolvedServers, dynamicToolRegistry);
            let discoveryMissRefreshed = false;
            const refreshScopedDiscoveryOnce = async () => {
              if (discoveryMissRefreshed || args.server === void 0 || options2?.resourceAccessor === void 0 || requestsBuiltinNamespace) {
                return false;
              }
              discoveryMissRefreshed = true;
              const refreshed = await resolveMcpServersForExecution(ctx, options2.resourceAccessor, snapshotDescriptors, allowInteractiveMcpAuth, [args.server], McpRefreshPolicy.FORCE_IF_MISSING);
              if (!refreshed.live) {
                return false;
              }
              servers = mergeBuiltinToolsServer(dropBlockedTools(refreshed.servers, isBlocked), dynamicToolRegistry);
              return true;
            };
            if (args.server !== void 0 && servers.some(server => server.descriptor.serverIdentifier === args.server)) {
              spanCtxt.span.setAttribute("serverName", args.server);
            }
            if (args.pattern !== void 0 && args.toolName === void 0) {
              let regex;
              try {
                regex = compileSearchRegex(args.pattern);
              } catch (error3) {
                emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.INVALID_REGEX, error3);
                throw error3;
              }
              const collectSearchMatches = () => {
                let serversToSearch = servers;
                if (args.server !== void 0) {
                  const resolvedServer2 = servers.find(server => server.descriptor.serverIdentifier === args.server);
                  if (resolvedServer2 === void 0) {
                    return [];
                  }
                  serversToSearch = [resolvedServer2];
                }
                const matches2 = [];
                for (const server of serversToSearch) {
                  const descriptor = server.descriptor;
                  const serverMetadata = descriptorToServerMetadata(server);
                  const serverMatches = regex.test(descriptor.serverIdentifier);
                  const matchingTools = descriptor.tools.filter(tool2 => serverMatches || regex.test(tool2.toolName));
                  if (serverMatches) {
                    matches2.push({
                      server: serverMetadata.server,
                      description: serverMetadata.serverDescription,
                      serverStatus: serverMetadata.serverStatus,
                      serverError: serverMetadata.serverError
                    });
                  }
                  for (const tool2 of matchingTools) {
                    const row = {
                      server: descriptor.serverIdentifier,
                      tool: tool2.toolName,
                      description: sanitizeAndTruncateDescription(tool2.description)
                    };
                    if (serverMetadata.serverStatus !== void 0 && serverMetadata.serverStatus !== "ready" && !serverMatches) {
                      row.serverStatus = serverMetadata.serverStatus;
                      row.serverError = serverMetadata.serverError;
                    }
                    matches2.push(row);
                  }
                }
                matches2.sort((a, b2) => a.server === b2.server ? (a.tool ?? "").localeCompare(b2.tool ?? "") : a.server.localeCompare(b2.server));
                return matches2;
              };
              let matches = collectSearchMatches();
              if (args.server !== void 0 && matches.length === 0 && (await refreshScopedDiscoveryOnce())) {
                matches = collectSearchMatches();
              }
              if (args.server !== void 0 && !servers.some(server => server.descriptor.serverIdentifier === args.server)) {
                const availableServers = servers.map(server => server.descriptor.serverIdentifier).sort();
                const error3 = serverNotFoundError(args.server, availableServers, useDynamicToolNamespaces);
                emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.SERVER_NOT_FOUND, error3);
                throw error3;
              }
              const preparedResult = await maybeWriteToFile(ctx, writeExecutor, projectDir, meta.toolCallId, {
                mode: "search",
                pattern: args.pattern,
                matches: matches.map(match2 => toModelFacingSearchResult(match2, useDynamicToolNamespaces))
              });
              emitSuccessMetrics(ctx, preparedResult.result, {
                resultCount: matches.length,
                payloadBytes: preparedResult.payloadBytes,
                wroteToFile: preparedResult.wroteToFile
              });
              return preparedResult.result;
            }
            if (args.server === void 0) {
              const serverPayloads = [...servers].sort((a, b2) => a.descriptor.serverIdentifier.localeCompare(b2.descriptor.serverIdentifier)).map(server => descriptorToServerPayload(server));
              const totalTools = serverPayloads.reduce((sum, s3) => sum + s3.tools.length, 0);
              const preparedResult = await maybeWriteToFile(ctx, writeExecutor, projectDir, meta.toolCallId, useDynamicToolNamespaces ? {
                mode: "catalog",
                namespaces: serverPayloads.map(payload => toModelFacingServerPayload(payload, true))
              } : {
                mode: "catalog",
                servers: serverPayloads
              });
              emitSuccessMetrics(ctx, preparedResult.result, {
                resultCount: totalTools,
                payloadBytes: preparedResult.payloadBytes,
                wroteToFile: preparedResult.wroteToFile
              });
              return preparedResult.result;
            }
            let resolvedServer = servers.find(server => server.descriptor.serverIdentifier === args.server);
            if (resolvedServer === void 0 && (await refreshScopedDiscoveryOnce())) {
              resolvedServer = servers.find(server => server.descriptor.serverIdentifier === args.server);
            }
            if (resolvedServer === void 0) {
              const availableServers = servers.map(server => server.descriptor.serverIdentifier).sort();
              const error3 = serverNotFoundError(args.server, availableServers, useDynamicToolNamespaces);
              emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.SERVER_NOT_FOUND, error3);
              throw error3;
            }
            const serverDetailOptions = {
              includeSchema: true,
              trustedFirstParty: dynamicToolRegistry !== void 0 && !dynamicToolRegistry.isEmpty() && isReservedDynamicToolsNamespace(args.server),
              toolName: args.toolName
            };
            let serverPayload = descriptorToServerPayload(resolvedServer, serverDetailOptions);
            const serverIsUsable = serverPayload.serverStatus === void 0 || serverPayload.serverStatus === "ready";
            const replaceFromRefreshedCatalog = () => {
              const refreshedServer = servers.find(server => server.descriptor.serverIdentifier === args.server);
              if (refreshedServer === void 0) {
                return false;
              }
              resolvedServer = refreshedServer;
              serverPayload = descriptorToServerPayload(refreshedServer, serverDetailOptions);
              return true;
            };
            if (args.toolName === void 0) {
              if (serverPayload.tools.length === 0 && serverIsUsable && (await refreshScopedDiscoveryOnce())) {
                replaceFromRefreshedCatalog();
              }
              const preparedResult = await maybeWriteToFile(ctx, writeExecutor, projectDir, meta.toolCallId, useDynamicToolNamespaces ? {
                mode: "namespace",
                ...toModelFacingServerPayload(serverPayload, true)
              } : {
                mode: "server",
                ...serverPayload
              });
              emitSuccessMetrics(ctx, preparedResult.result, {
                resultCount: serverPayload.tools.length,
                payloadBytes: preparedResult.payloadBytes,
                wroteToFile: preparedResult.wroteToFile
              });
              return preparedResult.result;
            }
            let tool = serverPayload.tools.find(t => t.tool === args.toolName);
            if (tool === void 0 && serverIsUsable && (await refreshScopedDiscoveryOnce()) && replaceFromRefreshedCatalog()) {
              tool = serverPayload.tools.find(t => t.tool === args.toolName);
            }
            if (tool === void 0) {
              if (serverPayload.serverStatus !== void 0 && serverPayload.serverStatus !== "ready") {
                const serverError = serverPayload.serverError ?? `${useDynamicToolNamespaces ? "Namespace" : "MCP server"} "${args.server}" is ${serverPayload.serverStatus}.`;
                const error4 = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                  error: serverError,
                  clientVisibleErrorMessage: serverError,
                  modelVisibleErrorMessage: `${serverError} Available tools: ${resolvedServer.descriptor.tools.map(t => t.toolName).join(", ")}`
                });
                emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.TOOL_NOT_FOUND, error4);
                throw error4;
              }
              if (useDynamicToolNamespaces && dynamicToolRegistry?.isEmpty() === false && isReservedDynamicToolsNamespace(args.server) && dynamicToolRegistry.usesDirectToolRecovery() && dynamicToolRegistry.isStaticTool(args.toolName)) {
                const directToolMessage = `Tool "${args.toolName}" is already available directly and is not part of dynamic namespace "${args.server}". Invoke "${args.toolName}" directly instead of using dynamic tool discovery or invocation.`;
                const error4 = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                  error: directToolMessage,
                  clientVisibleErrorMessage: directToolMessage,
                  modelVisibleErrorMessage: directToolMessage
                });
                emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.TOOL_NOT_FOUND, error4);
                throw error4;
              }
              const notFoundMessage = useDynamicToolNamespaces ? `Tool "${args.toolName}" not found in namespace "${args.server}".` : `MCP tool "${args.toolName}" not found on server "${args.server}".`;
              const error3 = new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
                error: notFoundMessage,
                clientVisibleErrorMessage: notFoundMessage,
                modelVisibleErrorMessage: `${notFoundMessage} Available tools: ${resolvedServer.descriptor.tools.map(t => t.toolName).join(", ")}`
              });
              emitErrorMetrics(ctx, GET_MCP_TOOLS_FAILURE_REASONS.TOOL_NOT_FOUND, error3);
              throw error3;
            }
            const content = JSON.stringify(toModelFacingSingleToolPayload(serverPayload, tool, useDynamicToolNamespaces), null, 2);
            const result = createSuccessResult(content);
            emitSuccessMetrics(ctx, result, {
              resultCount: 1,
              payloadBytes: Buffer.byteLength(content, "utf8"),
              wroteToFile: false
            });
            return result;
          }, result => createToolCallProto2(baseArgs, result));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources16(env_1);
        }
      };
      const modelParametersSchema = useDynamicToolNamespaces ? namespaceParametersSchema : serverParametersSchema;
      const parsingParametersSchema = external_exports.preprocess(raw => {
        if (!useDynamicToolNamespaces || raw === null || typeof raw !== "object" || Array.isArray(raw)) {
          return raw;
        }
        const input = raw;
        return {
          ...input,
          server: input.namespace
        };
      }, external_exports.object({
        server: external_exports.string().optional(),
        toolName: external_exports.string().optional(),
        pattern: external_exports.string().optional()
      }));
      return createZodAgentTool("GET_MCP_TOOLS", {
        name: getMcpToolsToolName,
        dynamicToolMetaRole: "discovery",
        mcpSnapshotDescriptors: mcpMetaToolOptions.mcpDescriptors,
        descriptionGenerator: props => {
          const callMcpToolName = options2?.callMcpToolName ?? getRequiredToolName(props.allTools, "MCP");
          const unusableStatusList = quotedOrList(options2?.unusableStatuses ?? ["needsAuth", "error", "loading"]);
          const authLines = allowInteractiveMcpAuth ? ["", useDynamicToolNamespaces ? `MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", or its tool call fails with an authentication/authorization error, authenticate it by calling ${MCP_AUTH_TOOL_NAME} through ${callMcpToolName} with empty arguments. Then inspect that namespace again and retry if appropriate.` : `MCP authentication: If a relevant server has serverStatus "needsAuth", or if an MCP tool call fails with an authentication/authorization error, authenticate it by calling ${MCP_AUTH_TOOL_NAME} (via ${callMcpToolName}, with empty arguments), then inspect that server again and retry the original request if appropriate. Do not call ${MCP_AUTH_TOOL_NAME} just because it is listed, and do not repeatedly call it if authentication did not fix the failure.`] : ["", options2?.nonInteractiveAuthGuidance ?? (useDynamicToolNamespaces ? 'MCP authentication: If an MCP-backed namespace has namespaceStatus "needsAuth", its tools are unavailable until that MCP integration is authenticated in the Cursor desktop IDE.' : 'MCP authentication: If a server has serverStatus "needsAuth", its tools are not usable in this environment. Ask the user to authenticate that MCP server in the Cursor desktop IDE, then retry.')];
          const builtinToolsListing = omitBuiltinToolNamesFromDescription ? "their names are listed with that namespace in <user_info>, or in the most recent <user_info_catalog_update> block on a later user turn" : dynamicToolRegistry?.getToolNames().join(", ");
          const builtinLines = dynamicToolRegistry !== void 0 && !dynamicToolRegistry.isEmpty() ? ["", `First-party Cursor tools: the reserved namespace "${CURSOR_DYNAMIC_TOOLS_NAMESPACE}" lists built-in Cursor tools available on demand (${builtinToolsListing}). Discover their schemas here, then invoke them via ${callMcpToolName}; they run natively with their own approvals and rendering.`] : [];
          if (useDynamicToolNamespaces) {
            return ["Discover and inspect tools available through dynamic namespaces, e.g. MCP servers.", "", '1. {"namespace":"<id>"}: returns full input schemas and full descriptions for every tool in that namespace.', '2. {"namespace":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches namespace and tool names across all namespaces using RE2 syntax.', '4. {"namespace":"<id>","pattern":"<regex>"}: searches tool names within that namespace.', "5. No arguments: returns the full catalog. Prefer a namespace or pattern when possible.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${TRUNCATED_DESCRIPTION_SUFFIX}". Namespace and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes namespaceStatus for MCP-backed namespaces; do not treat namespaces in ${unusableStatusList} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${callMcpToolName}.`, ...builtinLines, ...authLines].join("\n");
          }
          return ["Discover and inspect MCP tools. There are 5 ways to call this tool. Prefer fetching by server or pattern over listing the full catalog.", "", '1. {"server":"<id>"}: returns full input schemas and full descriptions for every tool on that server. Preferred when you know the server.', '2. {"server":"<id>","toolName":"<name>"}: returns the full schema and full description for one tool.', '3. {"pattern":"<regex>"}: searches tool and server names across all servers using RE2 syntax.', '4. {"server":"<id>","pattern":"<regex>"}: searches tool names on that server using RE2 syntax.', "5. No arguments: returns a catalog of all servers with tool names and short descriptions. Use only as a last resort.", "", `Pattern-search and catalog results shorten long descriptions to 200 characters, ending with "${TRUNCATED_DESCRIPTION_SUFFIX}". Server and single-tool lookups always return the complete description, so fetch the tool directly when you need the full text.`, `The response includes each server's serverStatus; do not treat servers in ${unusableStatusList} states as usable.`, `Always call this tool to discover a tool's schema before calling it with ${callMcpToolName}.`, ...builtinLines, ...authLines].join("\n");
        },
        parameters: modelParametersSchema,
        render: renderResult,
        execute: withSafeParsedArgs(parsingParametersSchema, execute, createToolCallProto2(createCallArgs("unknown-tool-call-id", {}), createErrorResult("Invalid arguments"))),
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createToolCallProto2(createCallArgs("unknown-tool-call-id", {}), createErrorResult(errorMessage4));
        }
      });
    };
  }
});
function isObject3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function looseKey(key) {
  return key.replace(/[_-]/g, "").toLowerCase();
}
function normalizeEnum(schema2, value, counts) {
  const options2 = schema2.enum;
  if (typeof value !== "string" || !Array.isArray(options2) || options2.includes(value)) {
    return value;
  }
  const [match2, ...others] = options2.filter(option => typeof option === "string" && option.toLowerCase() === value.toLowerCase());
  if (match2 === void 0 || others.length > 0) return value;
  counts.enumValues++;
  return match2;
}
function normalizeObject(value, schema2, counts) {
  const properties = schema2.properties;
  if (!isObject3(properties)) {
    return value;
  }
  const looseDeclared = new Map();
  for (const declared of Object.keys(properties)) {
    const loose = looseKey(declared);
    looseDeclared.set(loose, looseDeclared.has(loose) ? null : declared);
  }
  const normalized = {};
  for (const [key, entry] of Object.entries(value)) {
    if (Object.hasOwn(properties, key)) {
      normalized[key] = entry;
    }
  }
  for (const [key, entry] of Object.entries(value)) {
    if (Object.hasOwn(properties, key)) continue;
    const target = looseDeclared.get(looseKey(key));
    if (typeof target === "string" && !Object.hasOwn(normalized, target)) {
      normalized[target] = entry;
      counts.renamedKeys++;
    } else {
      normalized[key] = entry;
    }
  }
  for (const [key, property] of Object.entries(properties)) {
    const entry = normalized[key];
    if (entry === void 0 || !isObject3(property)) continue;
    if (isObject3(entry)) {
      normalized[key] = normalizeObject(entry, property, counts);
    } else if (Array.isArray(entry) && isObject3(property.items)) {
      const items = property.items;
      normalized[key] = entry.map(item => isObject3(item) ? normalizeObject(item, items, counts) : normalizeEnum(items, item, counts));
    } else {
      normalized[key] = normalizeEnum(property, entry, counts);
    }
  }
  return normalized;
}
function schemaTypes(property) {
  const type2 = property.type;
  if (typeof type2 === "string") return [type2];
  if (!Array.isArray(type2)) return [];
  return type2.filter(entry => typeof entry === "string");
}
function fitsProperty(property, value) {
  if (!isObject3(property)) return false;
  if (Array.isArray(property.enum)) return property.enum.includes(value);
  return schemaTypes(property).some(type2 => TYPE_CHECKS.get(type2)?.(value) === true);
}
function valueForProperty(property, value) {
  if (fitsProperty(property, value)) return value;
  const wrapsScalar = isObject3(property) && schemaTypes(property).includes("array") && !Array.isArray(value) && fitsProperty(property.items, value);
  return wrapsScalar ? [value] : void 0;
}
function scalarArrayWrapKeys(sent, schema2) {
  const properties = schemaProperties(schema2);
  return Object.entries(sent).filter(([key, value]) => {
    if (!Object.hasOwn(properties, key) || Array.isArray(value)) return false;
    const property = properties[key];
    return !fitsProperty(property, value) && valueForProperty(property, value) !== void 0;
  }).map(([key]) => key);
}
function withScalarArrayWraps({
  value,
  schema: schema2,
  options: options2
}) {
  if (value === void 0 || options2.wrapScalarArrayValues === void 0) {
    return {
      value,
      wrapped: []
    };
  }
  const wrapped = scalarArrayWrapKeys(value, schema2);
  if (wrapped.length === 0 || !options2.wrapScalarArrayValues()) {
    return {
      value,
      wrapped: []
    };
  }
  const next = {
    ...value
  };
  for (const key of wrapped) {
    const entry = next[key];
    if (entry !== void 0) next[key] = [entry];
  }
  return {
    value: next,
    wrapped
  };
}
function isSingularPluralPair(a, b2) {
  return [`${a}s`, `${a}es`].includes(b2) || [`${b2}s`, `${b2}es`].includes(a);
}
function pluralRename(key, value, unsent, properties) {
  const [target, ...others] = unsent.filter(declared => isSingularPluralPair(looseKey(key), looseKey(declared)));
  if (target === void 0 || others.length > 0) return void 0;
  const moved = valueForProperty(properties[target], value);
  return moved === void 0 ? void 0 : {
    kind: "plural_rename",
    from: key,
    to: target,
    value: moved
  };
}
function isUnmatchedKey(key, properties) {
  if (Object.hasOwn(properties, key) || !RENAMEABLE_KEY.test(key)) return false;
  const loose = looseKey(key);
  return !Object.keys(properties).some(declared => looseKey(declared) === loose);
}
function schemaProperties(schema2) {
  return isObject3(schema2.properties) ? schema2.properties : {};
}
function proposeUnmatchedRenames(input) {
  const {
    sent,
    schema: schema2
  } = input;
  const properties = schemaProperties(schema2);
  const unsent = Object.keys(properties).filter(key => !Object.hasOwn(sent, key));
  const renames = [];
  for (const [key, value] of Object.entries(sent)) {
    if (!isUnmatchedKey(key, properties)) continue;
    const claimed = renames.map(rename6 => rename6.to);
    const rename5 = pluralRename(key, value, unsent.filter(declared => !claimed.includes(declared)), properties);
    if (rename5 !== void 0) renames.push(rename5);
  }
  const swap = loneRequiredSwap(input, renames);
  return swap === void 0 ? renames : [...renames, swap];
}
function loneRequiredSwap({
  sent,
  schema: schema2
}, renames) {
  const properties = schemaProperties(schema2);
  const renamed = new Set(renames.flatMap(rename5 => [rename5.from, rename5.to]));
  const undeclared = Object.keys(sent).filter(key => !Object.hasOwn(properties, key) && !renamed.has(key));
  const unmatched = undeclared.filter(key => isUnmatchedKey(key, properties));
  const required2 = Array.isArray(schema2.required) ? schema2.required : [];
  const missing = required2.filter(key => typeof key === "string" && !Object.hasOwn(sent, key) && !renamed.has(key));
  const from2 = undeclared.length === 1 ? unmatched[0] : void 0;
  const to3 = missing.length === 1 ? missing[0] : void 0;
  const value = from2 === void 0 ? void 0 : sent[from2];
  if (from2 === void 0 || to3 === void 0 || value === void 0) return void 0;
  const moved = valueForProperty(properties[to3], value);
  return moved === void 0 ? void 0 : {
    kind: "lone_required_swap",
    from: from2,
    to: to3,
    value: moved
  };
}
function applyUnmatchedRenames(sent, renames) {
  const moved = new Set(renames.map(rename5 => rename5.from));
  const next = {};
  for (const [key, value] of Object.entries(sent)) {
    if (!moved.has(key)) next[key] = value;
  }
  for (const rename5 of renames) next[rename5.to] = rename5.value;
  return next;
}
function withUnmatchedRenames({
  value,
  schema: schema2,
  options: options2
}) {
  if (value === void 0 || options2.renameUnmatchedKeys === void 0) {
    return {
      value,
      renames: []
    };
  }
  const renames = proposeUnmatchedRenames({
    sent: value,
    schema: schema2
  });
  if (renames.length === 0 || !options2.renameUnmatchedKeys()) {
    return {
      value,
      renames: []
    };
  }
  return {
    value: applyUnmatchedRenames(value, renames),
    renames
  };
}
function objectSchemaKeys(schema2) {
  if (!isObject3(schema2)) return void 0;
  const branches = [schema2, ...arrayOf(schema2.anyOf), ...arrayOf(schema2.oneOf)];
  let keys;
  for (const branch of branches) {
    if (!isObject3(branch) || !isObject3(branch.properties)) continue;
    keys ??= new Set();
    for (const key of Object.keys(branch.properties)) keys.add(looseKey(key));
  }
  return keys;
}
function arrayOf(value) {
  return Array.isArray(value) ? value : [];
}
function parseJsonObject2(value) {
  if (typeof value !== "string" || !value.trimStart().startsWith("{")) return void 0;
  try {
    const parsed = JSON.parse(value);
    return isObject3(parsed) ? parsed : void 0;
  } catch {
    return void 0;
  }
}
function missingRequiredKeys(value, schema2) {
  const required2 = arrayOf(schema2.required);
  return required2.filter(key => typeof key === "string" && !Object.hasOwn(value, key));
}
function reshapeToSchema(value, schema2) {
  const properties = isObject3(schema2.properties) ? schema2.properties : {};
  const result = {
    ...value
  };
  let stringifiedObjects = 0;
  for (const [key, property] of Object.entries(properties)) {
    const sent = result[key];
    const parsed = sent === void 0 ? void 0 : parseJsonObject2(sent);
    if (parsed !== void 0 && objectSchemaKeys(property) !== void 0) {
      result[key] = parsed;
      stringifiedObjects++;
    }
  }
  const missing = missingRequiredKeys(result, schema2);
  const undeclared = Object.keys(result).filter(key => !Object.hasOwn(properties, key));
  if (missing.length === 0 || undeclared.length === 0) {
    return {
      value: result,
      stringifiedObjects,
      envelope: void 0
    };
  }
  const envelopeKey = missing.length === 1 ? missing[0] : void 0;
  const envelopeKeys = envelopeKey === void 0 ? void 0 : objectSchemaKeys(properties[envelopeKey]);
  if (envelopeKey !== void 0 && envelopeKeys !== void 0 && undeclared.every(key => envelopeKeys.has(looseKey(key)))) {
    const wrapped = {};
    for (const key of undeclared) {
      const entry = result[key];
      if (entry !== void 0) wrapped[key] = entry;
      delete result[key];
    }
    result[envelopeKey] = wrapped;
    return {
      value: result,
      stringifiedObjects,
      envelope: "wrapped"
    };
  }
  const outerKey = undeclared.length === 1 ? undeclared[0] : void 0;
  const inner = outerKey === void 0 ? void 0 : result[outerKey];
  const declared = new Set(Object.keys(properties).map(looseKey));
  if (outerKey !== void 0 && isObject3(inner) && Object.keys(inner).length > 0 && Object.keys(inner).every(key => declared.has(looseKey(key))) && missing.some(key => Object.keys(inner).some(sent => looseKey(sent) === looseKey(key)))) {
    delete result[outerKey];
    for (const [key, entry] of Object.entries(inner)) {
      if (!Object.hasOwn(result, key)) result[key] = entry;
    }
    return {
      value: result,
      stringifiedObjects,
      envelope: "unwrapped"
    };
  }
  return {
    value: result,
    stringifiedObjects,
    envelope: void 0
  };
}