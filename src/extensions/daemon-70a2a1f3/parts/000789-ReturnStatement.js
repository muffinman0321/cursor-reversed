return createZodAgentTool("MCP", {
        name: name17,
        dynamicToolMetaRole: mcpMetaToolEnabled ? "invocation" : void 0,
        dynamicInvocationEnvelope: writeToFileEnabled && writeToolResultText !== void 0 ? {
          readWriteToFile,
          writeResultToFile: (ctx, result, toolCallId) => writeToolResultToFile({
            ctx,
            toolCallId,
            write: writeToolResultText
          }, result)
        } : void 0,
        resolveToolCallTelemetry: dynamicToolRegistry === void 0 ? void 0 : rawArgs => {
          const harnessIdentity = resolveDynamicInvocationHarnessIdentity(rawArgs, dynamicToolRegistry);
          if (rawArgs === null || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
            return {
              toolIdentifier: "MCP",
              isDynamic: true,
              ...harnessIdentity
            };
          }
          const requestedToolName = "toolName" in rawArgs && typeof rawArgs.toolName === "string" ? rawArgs.toolName : void 0;
          const namespace = "namespace" in rawArgs ? rawArgs.namespace : void 0;
          if (typeof namespace === "string" && !dynamicToolRegistry.isEmpty() && isReservedDynamicToolsNamespace(namespace) && requestedToolName !== void 0) {
            return {
              toolIdentifier: dynamicToolRegistry.getTool(requestedToolName)?.toolIdentifier ?? "unknown",
              isDynamic: true,
              ...harnessIdentity
            };
          }
          return {
            toolIdentifier: "MCP",
            isDynamic: true,
            ...harnessIdentity
          };
        },
        descriptionGenerator: props => {
          if (mcpMetaToolEnabled) {
            const getMcpToolsToolName2 = getRequiredToolName(props.allTools, "GET_MCP_TOOLS");
            if (useDynamicToolNamespaces) {
              return `Invoke one tool from a dynamic namespace, e.g. an MCP server. IMPORTANT: Always call ${getMcpToolsToolName2} for this namespace/tool before calling to ensure correct parameters. Set mcpDetails only for tools from external MCP namespaces; omit it for first-party tools in the cursor namespace.

Example:
{
  "namespace": "my-namespace",
  "toolName": "search",
  "mcpDetails": { "description": "Search the public docs for the example API" },
  "arguments": { "query": "example", "limit": 10 }
}${symbolicToolCallGuidance}`;
            }
            return `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always call ${getMcpToolsToolName2} for this server/tool before calling to ensure correct parameters.

Example:
{
  "server": "my-mcp-server",
  "toolName": "search",
  ${exampleDescriptionLine}"arguments": { "query": "example", "limit": 10 }
}${symbolicToolCallGuidance}`;
          }
          return `Call an MCP tool by server identifier and tool name with arbitrary JSON arguments. IMPORTANT: Always read the tool's schema/descriptor BEFORE calling to ensure correct parameters.

Example:
{
  "server": "my-mcp-server",
  "toolName": "search",
  ${exampleDescriptionLine}"arguments": { "query": "example", "limit": 10 }
}`;
        },
        parameters: parametersSchema30,
        render: renderMcpTool,
        execute: withSafeParsedArgs(parsingParametersSchema, onCallSettled === void 0 ? execute : executeReportingSettlement(onCallSettled), createMcpToolCall(new McpToolCall())),
        serializeError: error3 => {
          if (error3 instanceof McpWithoutReadToolDefinitionError) {
            return createMcpToolCall(new McpToolCall({
              result: new McpToolResult({
                result: {
                  case: "error",
                  value: new McpToolError({
                    error: error3.clientVisibleErrorMessage,
                    readToolDefReminder: error3.modelVisibleErrorMessage,
                    systemReminders: toProtoSystemReminders(error3.systemReminders)
                  })
                }
              })
            }));
          }
          if (error3 instanceof McpServerDoesNotExistError) {
            return createMcpToolCall(new McpToolCall({
              result: new McpToolResult({
                result: {
                  case: "error",
                  value: new McpToolError({
                    error: error3.clientVisibleErrorMessage,
                    readToolDefReminder: error3.readServerDefReminder
                  })
                }
              })
            }));
          }
          if (error3 instanceof McpToolDoesNotExistError) {
            return createMcpToolCall(new McpToolCall({
              result: new McpToolResult({
                result: {
                  case: "error",
                  value: new McpToolError({
                    error: error3.clientVisibleErrorMessage,
                    readToolDefReminder: error3.readToolDefReminder
                  })
                }
              })
            }));
          }
          if (error3 instanceof McpPermissionDeniedError) {
            return createMcpToolCall(new McpToolCall({
              result: mcpPermissionDeniedResult(error3)
            }));
          }
          if (error3 instanceof ToolCallRejectedError) {
            return createMcpToolCall(new McpToolCall({
              result: new McpToolResult({
                result: {
                  case: "rejected",
                  value: new McpRejected({
                    reason: error3.message
                  })
                }
              })
            }));
          }
          if (error3 instanceof CustomToolCallError) {
            return createMcpToolCall(new McpToolCall({
              result: new McpToolResult({
                result: {
                  case: "error",
                  value: new McpToolError({
                    error: error3.clientVisibleErrorMessage,
                    readToolDefReminder: error3.modelVisibleErrorMessage,
                    systemReminders: toProtoSystemReminders(error3.systemReminders)
                  })
                }
              })
            }));
          }
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createMcpToolCall(new McpToolCall({
            result: new McpToolResult({
              result: {
                case: "error",
                value: new McpToolError({
                  error: "Tool execution error",
                  readToolDefReminder: errorMessage4
                })
              }
            })
          }));
        }
      });