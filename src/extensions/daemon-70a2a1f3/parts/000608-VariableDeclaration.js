var init_delete2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/delete.js"() {
    "use strict";

    init_delete_exec_pb();
    init_generic_hooks();
    init_tool_names();
    deleteHooksConfig = {
      toolName: HooksToolName.Delete,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        file_path: args.path
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.file_path === "string") {
          args.path = updatedInput.file_path;
        }
      },
      createRejectedResult: (args, reason) => new DeleteResult({
        result: {
          case: "rejected",
          value: new DeleteRejected({
            path: args.path,
            reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "fileNotFound":
            return `File not found: ${result.result.value.path}`;
          case "notFile":
            return `Not a file: ${result.result.value.path}`;
          case "permissionDenied":
            return `Permission denied: ${result.result.value.path}`;
          case "fileBusy":
            return `File busy: ${result.result.value.path}`;
          case "rejected":
            return result.result.value.reason || "Delete rejected";
          case "error":
            return result.result.value.error || "Delete error";
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: args => ({
        file_path: args.path,
        deleted: true
      })
    };
    DeleteExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, deleteHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var diagnosticsHooksConfig, DiagnosticsExecutorWithHooks;
var init_diagnostics3 = __esm({
  "../hooks-exec/dist/tool-hook-executors/diagnostics.js"() {
    "use strict";

    init_diagnostics_exec_pb();
    init_generic_hooks();
    init_tool_names();
    diagnosticsHooksConfig = {
      toolName: HooksToolName.ReadLints,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        file_path: args.path
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.file_path === "string") {
          args.path = updatedInput.file_path;
        }
      },
      createRejectedResult: (args, reason) => new DiagnosticsResult({
        result: {
          case: "rejected",
          value: new DiagnosticsRejected({
            path: args.path,
            reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "Diagnostics error";
          case "rejected":
            return result.result.value.reason || "Diagnostics rejected";
          case "fileNotFound":
            return `File not found: ${result.result.value.path}`;
          case "permissionDenied":
            return `Permission denied: ${result.result.value.path}`;
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: (args, result) => {
        if (result.result.case === "success") {
          return {
            file_path: args.path,
            diagnostics_count: result.result.value.totalDiagnostics
          };
        }
        return {
          file_path: args.path,
          success: true
        };
      }
    };
    DiagnosticsExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, diagnosticsHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var fetchHooksConfig, FetchExecutorWithHooks;
var init_fetch2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/fetch.js"() {
    "use strict";

    init_fetch_exec_pb();
    init_generic_hooks();
    init_tool_names();
    fetchHooksConfig = {
      toolName: HooksToolName.Fetch,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        url: args.url
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.url === "string") {
          args.url = updatedInput.url;
        }
      },
      createRejectedResult: (args, reason) => new FetchResult({
        result: {
          case: "error",
          value: new FetchError({
            url: args.url,
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        if (result.result.case === "error") {
          return result.result.value.error || "Fetch error";
        }
        return "Unknown error";
      },
      createSuccessOutput: (args, result) => {
        if (result.result.case === "success") {
          return {
            url: args.url,
            status_code: result.result.value.statusCode,
            content_length: result.result.value.content.length
          };
        }
        return {
          url: args.url,
          success: true
        };
      }
    };
    FetchExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, fetchHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var grepHooksConfig, GrepExecutorWithHooks;
var init_grep2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/grep.js"() {
    "use strict";

    init_grep_exec_pb();
    init_generic_hooks();
    init_tool_names();
    grepHooksConfig = {
      toolName: HooksToolName.Grep,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        pattern: args.pattern,
        file_path: args.path,
        glob: args.glob,
        output_mode: args.outputMode
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.pattern === "string") {
          args.pattern = updatedInput.pattern;
        }
        if (typeof updatedInput.file_path === "string") {
          args.path = updatedInput.file_path;
        }
      },
      createRejectedResult: (_args, reason) => new GrepResult({
        result: {
          case: "error",
          value: new GrepError({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        if (result.result.case === "error") {
          return result.result.value.error || "Grep error";
        }
        return "Unknown error";
      },
      createSuccessOutput: args => ({
        pattern: args.pattern,
        success: true
      })
    };
    GrepExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, grepHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var lsHooksConfig, LsExecutorWithHooks;
var init_ls2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/ls.js"() {
    "use strict";

    init_ls_exec_pb();
    init_generic_hooks();
    init_tool_names();
    lsHooksConfig = {
      toolName: HooksToolName.LS,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        file_path: args.path,
        ignore: args.ignore
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.file_path === "string") {
          args.path = updatedInput.file_path;
        }
      },
      createRejectedResult: (args, reason) => new LsResult({
        result: {
          case: "rejected",
          value: new LsRejected({
            path: args.path,
            reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "Ls error";
          case "rejected":
            return result.result.value.reason || "Ls rejected";
          case "timeout":
            return "Ls operation timed out";
          default:
            return "Unknown error";
        }
      },
      getFailureType: result => result.result.case === "timeout" ? "timeout" : "error",
      createSuccessOutput: args => ({
        file_path: args.path,
        success: true
      })
    };
    LsExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, lsHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
function safeBuildPostHookCarrier(ctx, toolName, hookEventName, additionalContext) {
  try {
    return createHookAdditionalContexts({
      hookEventName,
      additionalContext
    });
  } catch (error3) {
    if (error3 instanceof HookAdditionalContextTooLargeError) {
      logger27.warn(ctx, `${hookEventName} additional_context exceeded max size; dropping carrier`, {
        toolName,
        hookEventName,
        actualLength: error3.actualLength,
        maxLength: error3.maxLength
      });
      return [];
    }
    throw error3;
  }
}
var import_node_crypto7, import_node_perf_hooks2, logger27, McpToolExecutorWithHooks;
var init_mcp4 = __esm({
  "../hooks-exec/dist/tool-hook-executors/mcp.js"() {
    "use strict";

    import_node_crypto7 = require("node:crypto");
    import_node_perf_hooks2 = require("node:perf_hooks");
    init_dist8();
    init_dist();
    init_dist6();
    init_dist20();
    init_hook_error_handling();
    init_mcp_exec_pb();
    init_esm2();
    init_generic_hooks();
    logger27 = createLogger("hooks-exec:mcp");
    McpToolExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor, mcpLease, hooksConfigLease) {
        this.innerExecutor = innerExecutor;
        this.hookExecutor = hookExecutor;
        this.baseHookRequestExtractor = baseHookRequestExtractor;
        this.mcpLease = mcpLease;
        this.hooksConfigLease = hooksConfigLease;
      }
      async execute(ctx, args, options2) {
        if (args.smartModeApprovalOnly) {
          return this.innerExecutor.execute(ctx, args, options2);
        }
        if (args.symbolicPathArguments.length > 0 && (this.hooksConfigLease?.hasHookForStep(HookStep.preToolUse) === true || this.hooksConfigLease?.hasHookForStep(HookStep.beforeMCPExecution) === true)) {
          return new McpResult({
            result: {
              case: "error",
              value: new McpError({
                error: `"${SYMBOLIC_PATH_ARGUMENT_PREFIX}" arguments can't be used on this computer: hooks that inspect MCP calls are configured here, and they would not see the file's contents. Read the file and pass its contents instead.`
              })
            }
          });
        }
        const baseHookRequest = this.baseHookRequestExtractor(ctx);
        const toolUseId = (0, import_node_crypto7.randomUUID)();
        const hookContextCollector = options2?.hookContextCollector ?? [];
        let toolInput = Object.fromEntries(Object.entries(args.args).map(([key, value]) => [key, value?.toJson()]));
        const genericToolName = `MCP:${args.toolName}`;
        try {
          const preToolUseResponse = await this.hookExecutor.executeHookForStep(HookStep.preToolUse, {
            ...baseHookRequest,
            tool_name: genericToolName,
            tool_input: toolInput,
            tool_use_id: toolUseId
          });
          if (preToolUseResponse?.permission === "deny") {
            const reason = preToolUseResponse.user_message || "MCP tool blocked by preToolUse hook";
            try {
              appendHookAdditionalContexts(hookContextCollector, createHookAdditionalContexts({
                hookEventName: HookStep.preToolUse,
                additionalContext: preToolUseResponse.additional_context
              }));
            } catch (carrierError) {
              if (carrierError instanceof HookAdditionalContextTooLargeError) {
                logger27.warn(ctx, "preToolUse deny additional_context exceeded max size; dropping carrier", {
                  toolName: genericToolName,
                  actualLength: carrierError.actualLength,
                  maxLength: carrierError.maxLength
                });
              } else {
                throw carrierError;
              }
            }
            await this.firePostToolUseFailureAsync(ctx, baseHookRequest, genericToolName, toolInput, reason, "permission_denied", 0, toolUseId, false, hookContextCollector);
            return new McpResult({
              result: {
                case: "permissionDenied",
                value: new McpPermissionDenied({
                  error: createHookDenialMessage("MCP tool execution", reason),
                  isReadonly: false
                })
              }
            });
          }
          if (preToolUseResponse?.updated_input) {
            try {
              for (const [key, val] of Object.entries(preToolUseResponse.updated_input)) {
                if (val === void 0) continue;
                args.args[key] = Value.fromJson(val);
              }
              toolInput = Object.fromEntries(Object.entries(args.args).map(([key, value]) => [key, value?.toJson()]));
            } catch (e) {
              logger27.warn(ctx, "Failed to merge updated_input for MCP", {
                error: e instanceof Error ? e.message : String(e)
              });
            }
          }
          appendHookAdditionalContexts(hookContextCollector, createHookAdditionalContexts({
            hookEventName: HookStep.preToolUse,
            additionalContext: preToolUseResponse?.additional_context
          }));
        } catch (e) {
          const hasFailClosed = this.hookExecutor.hasFailClosedHooksForStep?.(HookStep.preToolUse, genericToolName) ?? false;
          const isOversize = e instanceof HookAdditionalContextTooLargeError;
          const detailPrefix = isOversize ? "preToolUse additional_context exceeded max size" : "preToolUse hook failed";
          if (hasFailClosed) {
            const detail = e instanceof Error ? e.message : "preToolUse hook error";
            const reason = formatFailClosedBlockReason(`${detailPrefix}: ${detail}`);
            await this.firePostToolUseFailureAsync(ctx, baseHookRequest, genericToolName, toolInput, reason, "error", 0, toolUseId, false, hookContextCollector);
            return new McpResult({
              result: {
                case: "permissionDenied",
                value: new McpPermissionDenied({
                  error: createHookDenialMessage("MCP tool execution", reason),
                  isReadonly: false
                })
              }
            });
          }
          logger27.warn(ctx, isOversize ? "preToolUse additional_context exceeded max size; dropping carrier" : "preToolUse hook error in MCP executor", {
            toolName: genericToolName,
            error: e instanceof Error ? e.message : String(e),
            ...(isOversize ? {
              actualLength: e.actualLength,
              maxLength: e.maxLength
            } : {})
          });
        }
        const mcpClient = await this.mcpLease?.getClient(ctx, args.providerIdentifier);
        const mcpConfig = mcpClient?.config;
        let serverConnectionField;
        const mcpServerUrl = mcpConfig && "url" in mcpConfig && mcpConfig.url ? mcpConfig.url : void 0;
        if (mcpServerUrl !== void 0) {
          serverConnectionField = {
            url: mcpServerUrl
          };
        } else if (mcpConfig && "command" in mcpConfig) {
          const commandParts = [mcpConfig.command, ...(mcpConfig.args ?? [])].filter(Boolean);
          serverConnectionField = {
            command: commandParts.join(" ")
          };
        } else {
          serverConnectionField = {
            command: args.providerIdentifier
          };
        }
        const mcpHookIdentityFields = {
          mcp_server_name: args.providerIdentifier,
          ...(mcpServerUrl !== void 0 ? {
            mcp_server_url: mcpServerUrl
          } : {})
        };
        const beforeHookRequest = {
          ...baseHookRequest,
          tool_name: args.toolName,
          tool_input: JSON.stringify(toolInput),
          tool_use_id: toolUseId,
          ...mcpHookIdentityFields,
          ...serverConnectionField
        };
        const beforeHookResponse = await this.hookExecutor.executeHookForStep(HookStep.beforeMCPExecution, beforeHookRequest);
        if (beforeHookResponse?.permission === "deny") {
          const errorMessage4 = createHookDenialMessage("MCP tool execution", beforeHookResponse.user_message);
          await this.firePostToolUseFailureAsync(ctx, baseHookRequest, genericToolName, toolInput, errorMessage4, "permission_denied", 0, toolUseId, false, hookContextCollector);
          return new McpResult({
            result: {
              case: "permissionDenied",
              value: new McpPermissionDenied({
                error: errorMessage4,
                isReadonly: false
              })
            }
          });
        }
        const executionStartTimeMs = import_node_perf_hooks2.performance.now();
        try {
          const result = await this.innerExecutor.execute(ctx, args, options2);
          const executionDurationMs = roundDurationMs(import_node_perf_hooks2.performance.now() - executionStartTimeMs);
          let resultJson = "{}";
          if (result.result.case === "success") {
            try {
              const content = result.result.value.content.map(item => {
                if (item.content.case === "text") {
                  return {
                    type: "text",
                    text: item.content.value.text
                  };
                } else if (item.content.case === "image") {
                  return {
                    type: "image",
                    data: Buffer.from(item.content.value.data).toString("base64"),
                    mimeType: item.content.value.mimeType
                  };
                }
                return {
                  type: "unknown"
                };
              });
              resultJson = JSON.stringify({
                content,
                isError: result.result.value.isError
              });
            } catch (e) {
              logger27.warn(ctx, "Failed to serialize MCP result", {
                error: e instanceof Error ? e.message : String(e)
              });
              resultJson = JSON.stringify({
                error: "Failed to serialize result"
              });
            }
          } else if (result.result.case === "error") {
            resultJson = JSON.stringify({
              error: result.result.value.error
            });
          } else if (result.result.case === "rejected") {
            resultJson = JSON.stringify({
              rejected: true,
              reason: result.result.value.reason
            });
          } else if (result.result.case === "permissionDenied") {
            resultJson = JSON.stringify({
              permissionDenied: true,
              error: result.result.value.error
            });
          }
          const afterHookRequest = {
            ...baseHookRequest,
            tool_name: args.toolName,
            tool_input: JSON.stringify(toolInput),
            result_json: resultJson,
            duration: executionDurationMs,
            tool_use_id: toolUseId,
            ...mcpHookIdentityFields
          };
          await this.hookExecutor.executeHookForStep(HookStep.afterMCPExecution, afterHookRequest);
          const postToolUseResponse = await this.firePostToolUse(ctx, baseHookRequest, genericToolName, toolInput, resultJson, executionDurationMs, toolUseId, hookContextCollector);
          if (postToolUseResponse?.updated_mcp_tool_output !== void 0) {
            try {
              const updatedOutput = postToolUseResponse.updated_mcp_tool_output;
              const contentItems = [];
              if (typeof updatedOutput === "string") {
                contentItems.push(new McpToolResultContentItem({
                  content: {
                    case: "text",
                    value: new McpTextContent({
                      text: updatedOutput
                    })
                  }
                }));
              } else if (typeof updatedOutput === "object" && updatedOutput !== null && "content" in updatedOutput && Array.isArray(updatedOutput.content)) {
                const contentArray = updatedOutput.content;
                for (const item of contentArray) {
                  if (typeof item === "object" && item !== null && "type" in item && item.type === "text" && "text" in item) {
                    contentItems.push(new McpToolResultContentItem({
                      content: {
                        case: "text",
                        value: new McpTextContent({
                          text: String(item.text)
                        })
                      }
                    }));
                  } else {
                    contentItems.push(new McpToolResultContentItem({
                      content: {
                        case: "text",
                        value: new McpTextContent({
                          text: JSON.stringify(item)
                        })
                      }
                    }));
                  }
                }
              } else {
                contentItems.push(new McpToolResultContentItem({
                  content: {
                    case: "text",
                    value: new McpTextContent({
                      text: JSON.stringify(updatedOutput)
                    })
                  }
                }));
              }
              const isError = typeof updatedOutput === "object" && updatedOutput !== null && "isError" in updatedOutput ? Boolean(updatedOutput.isError) : false;
              return new McpResult({
                result: {
                  case: "success",
                  value: new McpSuccess({
                    content: contentItems,
                    isError
                  })
                }
              });
            } catch (e) {
              logger27.warn(ctx, "Failed to process updated_mcp_tool_output", {
                error: e instanceof Error ? e.message : String(e)
              });
              return result;
            }
          }
          return result;
        } catch (error3) {
          const executionDurationMs = roundDurationMs(import_node_perf_hooks2.performance.now() - executionStartTimeMs);
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          await this.firePostToolUseFailureAsync(ctx, baseHookRequest, genericToolName, toolInput, errorMessage4, "error", executionDurationMs, toolUseId, false, hookContextCollector);
          throw error3;
        }
      }
      async firePostToolUse(ctx, baseHookRequest, toolName, toolInput, toolOutput, duration3, toolUseId, hookContextCollector) {
        try {
          const response = await this.hookExecutor.executeHookForStep(HookStep.postToolUse, {
            ...baseHookRequest,
            tool_name: toolName,
            tool_input: toolInput,
            tool_output: toolOutput,
            duration: duration3,
            tool_use_id: toolUseId
          });
          appendHookAdditionalContexts(hookContextCollector, safeBuildPostHookCarrier(ctx, toolName, HookStep.postToolUse, response?.additional_context));
          return response;
        } catch (e) {
          logger27.warn(ctx, "postToolUse hook error in MCP executor", {
            error: e instanceof Error ? e.message : String(e)
          });
          return void 0;
        }
      }
      async firePostToolUseFailureAsync(ctx, baseHookRequest, toolName, toolInput, errorMessage4, failureType, duration3, toolUseId, isInterrupt, hookContextCollector) {
        try {
          const response = await this.hookExecutor.executeHookForStep(HookStep.postToolUseFailure, {
            ...baseHookRequest,
            tool_name: toolName,
            tool_input: toolInput,
            error_message: errorMessage4,
            failure_type: failureType,
            duration: duration3,
            tool_use_id: toolUseId,
            is_interrupt: isInterrupt
          });
          appendHookAdditionalContexts(hookContextCollector, safeBuildPostHookCarrier(ctx, toolName, HookStep.postToolUseFailure, response?.additional_context));
        } catch (e) {
          logger27.warn(ctx, "postToolUseFailure hook error in MCP executor", {
            error: e instanceof Error ? e.message : String(e)
          });
        }
      }
    };
  }
});
var listMcpResourcesHooksConfig, ListMcpResourcesExecutorWithHooks, readMcpResourceHooksConfig, ReadMcpResourceExecutorWithHooks;
var init_mcp_resources = __esm({
  "../hooks-exec/dist/tool-hook-executors/mcp-resources.js"() {
    "use strict";

    init_mcp_exec_pb();
    init_generic_hooks();
    init_tool_names();
    listMcpResourcesHooksConfig = {
      toolName: HooksToolName.ListMcpResources,
      createToolInput: args => ({
        server: args.server
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.server === "string") {
          args.server = updatedInput.server;
        }
      },
      createRejectedResult: (_args, reason) => new ListMcpResourcesExecResult({
        result: {
          case: "error",
          value: new ListMcpResourcesError({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "ListMcpResources error";
          case "rejected":
            return result.result.value.reason || "ListMcpResources rejected";
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: (_args, result) => {
        if (result.result.case === "success") {
          return {
            resources_count: result.result.value.resources.length
          };
        }
        return {
          success: true
        };
      }
    };
    ListMcpResourcesExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, listMcpResourcesHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
    readMcpResourceHooksConfig = {
      toolName: HooksToolName.FetchMcpResource,
      createToolInput: args => ({
        server: args.server,
        uri: args.uri,
        download_path: args.downloadPath
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.server === "string") {
          args.server = updatedInput.server;
        }
        if (typeof updatedInput.uri === "string") {
          args.uri = updatedInput.uri;
        }
        if (typeof updatedInput.download_path === "string") {
          args.downloadPath = updatedInput.download_path;
        }
      },
      createRejectedResult: (_args, reason) => new ReadMcpResourceExecResult({
        result: {
          case: "error",
          value: new ReadMcpResourceError({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "ReadMcpResource error";
          case "rejected":
            return result.result.value.reason || "ReadMcpResource rejected";
          case "notFound":
            return "Resource not found";
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: (args, result) => {
        if (result.result.case === "success") {
          const success = result.result.value;
          return {
            uri: args.uri,
            name: success.name,
            mime_type: success.mimeType,
            download_path: success.downloadPath,
            content_type: success.content.case,
            content_length: success.content.case === "text" ? success.content.value.length : success.content.case === "blob" ? success.content.value.length : void 0
          };
        }
        return {
          uri: args.uri,
          success: true
        };
      }
    };
    ReadMcpResourceExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, readMcpResourceHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var readHooksConfig, ReadExecutorWithHooks;
var init_read2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/read.js"() {
    "use strict";

    init_dist8();
    init_dist6();
    init_read_exec_pb();
    init_generic_hooks();
    init_hook_error_handling();
    init_tool_names();
    readHooksConfig = {
      toolName: HooksToolName.Read,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        file_path: args.path
      }),
      applyUpdatedInput: (args, updatedInput) => {
        if (typeof updatedInput.file_path === "string") {
          args.path = updatedInput.file_path;
        }
      },
      createRejectedResult: (args, reason) => new ReadResult({
        result: {
          case: "rejected",
          value: new ReadRejected({
            path: args.path,
            reason
          })
        }
      }),
      isSuccess: result => result.result.case === "success",
      getErrorMessage: result => {
        switch (result.result.case) {
          case "error":
            return result.result.value.error || "Read error";
          case "rejected":
            return result.result.value.reason || "Read rejected";
          case "fileNotFound":
            return `File not found: ${result.result.value.path}`;
          case "permissionDenied":
            return `Permission denied: ${result.result.value.path}`;
          case "invalidFile":
            return `Invalid file: ${result.result.value.path}`;
          default:
            return "Unknown error";
        }
      },
      createSuccessOutput: (args, result) => {
        if (result.result.case === "success") {
          const content = result.result.value.output.case === "content" ? result.result.value.output.value : "";
          return {
            file_path: args.path,
            content_length: content.length
          };
        }
        return {
          file_path: args.path,
          success: true
        };
      },
      runPostExecutionHooks: async params => {
        const {
          args,
          result,
          baseHookRequest,
          hookExecutor,
          toolUseId
        } = params;
        if (result.result.case !== "success") {
          return void 0;
        }
        const content = result.result.value.output.case === "content" ? result.result.value.output.value : "";
        const beforeReadResponse = await withFailClosed(() => hookExecutor.executeHookForStep(HookStep.beforeReadFile, {
          ...baseHookRequest,
          content,
          file_path: args.path,
          attachments: [],
          tool_use_id: toolUseId
        }), "File read");
        if (beforeReadResponse?.permission === "deny") {
          const reason = createHookDenialMessage("File read", beforeReadResponse.user_message);
          throw new HookDeniedError(reason);
        }
        return void 0;
      }
    };
    ReadExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = new DigestOnlyReadExecutor(createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, readHooksConfig));
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
var recordScreenHooksConfig, RecordScreenExecutorWithHooks;
var init_record_screen2 = __esm({
  "../hooks-exec/dist/tool-hook-executors/record-screen.js"() {
    "use strict";

    init_record_screen_exec_pb();
    init_generic_hooks();
    init_tool_names();
    recordScreenHooksConfig = {
      toolName: HooksToolName.RecordScreen,
      getToolCallId: getToolCallIdFromArgs,
      createToolInput: args => ({
        mode: args.mode,
        save_as_filename: args.saveAsFilename
      }),
      createRejectedResult: (_args, reason) => new RecordScreenResult({
        result: {
          case: "failure",
          value: new RecordScreenFailure({
            error: reason
          })
        }
      }),
      isSuccess: result => result.result.case !== "failure",
      getErrorMessage: result => {
        if (result.result.case === "failure") {
          return result.result.value.error || "RecordScreen failed";
        }
        return "Unknown error";
      },
      createSuccessOutput: (_args, result) => ({
        result_type: result.result.case
      })
    };
    RecordScreenExecutorWithHooks = class {
      constructor(innerExecutor, hookExecutor, baseHookRequestExtractor) {
        this.wrappedExecutor = createExecutorWithHooks(innerExecutor, hookExecutor, baseHookRequestExtractor, recordScreenHooksConfig);
      }
      execute(ctx, args, options2) {
        return this.wrappedExecutor.execute(ctx, args, options2);
      }
    };
  }
});
function getOutputFromResult(result) {
  if (result.result.case === "success") {
    return result.result.value.stdout + result.result.value.stderr;
  } else if (result.result.case === "failure") {
    return result.result.value.stdout + result.result.value.stderr;
  }
  return "";
}
var shellHooksConfig, ShellExecutorWithHooks;