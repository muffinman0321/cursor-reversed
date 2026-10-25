"use strict";

    import_node_crypto9 = require("node:crypto");
    init_dist8();
    init_dist17();
    init_dist();
    init_mcp_tool_annotations();
    init_state();
    init_shim();
    init_event_tracking();
    init_mcp_metrics();
    init_backend_routed_mcp_hooks();
    init_common6();
    init_dynamic_tool_argument_repair();
    init_dist7();
    init_agent_pb();
    init_mcp_auth_tool_pb();
    init_mcp_exec_pb();
    init_mcp_pb();
    init_mcp_tool_pb();
    init_esm2();
    init_dist16();
    init_zod();
    init_request_id();
    init_common4();
    init_core2();
    init_builtin_tools();
    init_get_mcp_tools();
    init_mcp_argument_schema_normalization();
    init_mcp_auth_invocation();
    init_mcp_tool_error_detail();
    init_mcp_error_classification();
    init_mcp_output_spill();
    init_symbolic_tool_args();
    init_mcp_review_gate();
    init_dist12();
    __addDisposableResource17 = function (env, value, async) {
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
    __disposeResources17 = (function (SuppressedError2) {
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
    logger39 = createLogger("tools/mcp");
    McpPermissionDeniedError = class extends CustomToolCallError {
      constructor(args) {
        const visible = args.isReadonly ? ASK_MODE_MODEL_ERROR : `Permission denied: ${args.error}`;
        const reminder = args.extraReminder !== void 0 && args.extraReminder.length > 0 ? `
${args.extraReminder}` : "";
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: args.error,
          clientVisibleErrorMessage: visible,
          modelVisibleErrorMessage: `${visible}${reminder}`
        });
        this.error = args.error;
        this.isReadonly = args.isReadonly;
        this.extraReminder = args.extraReminder;
      }
    };
    McpPermissionDeniedError.telemetryName = "McpPermissionDeniedError";
    DEDICATED_MCP_INVALID_ARGS_REMINDER = "The MCP server rejected these arguments as invalid. Before retrying, inspect this MCP tool's input schema/tool definition and rebuild the arguments from that schema.";
    DynamicToolExecutionError = class extends CustomToolCallError {
      constructor() {
        super(...arguments);
        this.hideFromClientToolCall = true;
      }
    };
    DynamicToolExecutionError.telemetryName = "DynamicToolExecutionError";
    McpServerDoesNotExistError = class extends CustomToolCallError {
      constructor(serverIdentifier, readServerDefReminder) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: `MCP server does not exist: ${serverIdentifier}`,
          clientVisibleErrorMessage: `MCP server does not exist: ${serverIdentifier}`,
          modelVisibleErrorMessage: `MCP server does not exist: ${serverIdentifier}. ${readServerDefReminder}`
        });
        this.serverIdentifier = serverIdentifier;
        this.readServerDefReminder = readServerDefReminder;
      }
    };
    McpServerDoesNotExistError.telemetryName = "McpServerDoesNotExistError";
    McpToolDoesNotExistError = class extends CustomToolCallError {
      constructor(serverIdentifier, toolName, readToolDefReminder) {
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: `MCP tool does not exist: server=${serverIdentifier}, tool=${toolName}`,
          clientVisibleErrorMessage: `MCP tool does not exist: ${toolName}`,
          modelVisibleErrorMessage: "unused"
        });
        this.serverIdentifier = serverIdentifier;
        this.toolName = toolName;
        this.readToolDefReminder = readToolDefReminder;
      }
    };
    McpToolDoesNotExistError.telemetryName = "McpToolDoesNotExistError";
    McpExecToolNotFoundError = class extends CustomToolCallError {
      constructor(args) {
        const reminder = args.extraReminder !== void 0 && args.extraReminder.length > 0 ? `
${args.extraReminder}` : "";
        super(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
          error: args.errorMessage,
          clientVisibleErrorMessage: args.errorMessage,
          modelVisibleErrorMessage: `${args.errorMessage}${reminder}`
        });
      }
    };
    McpExecToolNotFoundError.telemetryName = "McpExecToolNotFoundError";
    APP_OWNED_MCP_SERVER_IDENTIFIERS = new Set(["cursor-app-control", "cursor-browser-extension", "cursor-dev-control", "cursor-ide-browser"]);
    McpWithoutReadToolDefinitionError = class extends CustomToolCallError {
      constructor(error3, readToolDefReminder, classification = ToolErrorClassification.OTHER_ERROR) {
        const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
        const modelMessage = error3 instanceof CustomToolCallError ? error3.modelVisibleErrorMessage : errorMessage4;
        super(classification, {
          error: `Error in call_mcp_tool: ${errorMessage4} without reading the tool definition`,
          clientVisibleErrorMessage: "Tool execution error",
          modelVisibleErrorMessage: modelMessage,
          systemReminders: [readToolDefReminder]
        });
        this.error = error3;
        this.readToolDefReminder = readToolDefReminder;
      }
    };
    McpWithoutReadToolDefinitionError.telemetryName = "McpWithoutReadToolDefinitionError";
    McpInvalidArgsToolDefinitionReminderError = class extends CustomToolCallError {
      constructor(error3, readToolDefReminder) {
        const modelMessage = error3 instanceof CustomToolCallError ? error3.modelVisibleErrorMessage : error3.message;
        super(ToolErrorClassification.INVALID_ARGS, {
          error: error3.message,
          clientVisibleErrorMessage: "Tool execution error",
          modelVisibleErrorMessage: modelMessage,
          systemReminders: [readToolDefReminder]
        });
      }
    };
    McpInvalidArgsToolDefinitionReminderError.telemetryName = "McpInvalidArgsToolDefinitionReminderError";
    McpMissingRequiredArgumentsError = class extends CustomToolCallError {
      constructor(message) {
        super(ToolErrorClassification.INVALID_ARGS, {
          error: message,
          clientVisibleErrorMessage: "Tool execution error",
          modelVisibleErrorMessage: message
        });
      }
    };
    McpMissingRequiredArgumentsError.telemetryName = "McpMissingRequiredArgumentsError";
    McpToolDefinitionChangedError = class extends CustomToolCallError {
      constructor(args) {
        const hasSchema = args.freshInputSchemaJson !== void 0 && args.freshInputSchemaJson.length > 0;
        const schemaBlock = hasSchema ? `
Fresh input schema:
${args.freshInputSchemaJson}` : "";
        const rebuild = hasSchema ? "Rebuild the arguments from this schema before retrying." : "Rediscover the tool schema and rebuild the arguments.";
        const reminder = args.extraReminder !== void 0 && args.extraReminder.length > 0 ? `
${args.extraReminder}` : "";
        const message = `The input schema for tool ${args.toolName} changed after a catalog refresh.${schemaBlock}
${rebuild}`;
        super(ToolErrorClassification.INVALID_ARGS, {
          error: message,
          clientVisibleErrorMessage: "Tool execution error",
          modelVisibleErrorMessage: `${message}${reminder}`
        });
      }
    };
    McpToolDefinitionChangedError.telemetryName = "McpToolDefinitionChangedError";
    MCP_CATALOG_REFRESH_FAILED_GUIDANCE = "The tool list could not be re-read, so it is unknown whether this tool still exists. Retry discovery shortly rather than repeating this call.";
    McpCatalogRefreshFailedError = class extends CustomToolCallError {
      constructor(error3, extraReminder) {
        const classification = error3 instanceof CustomToolCallError ? error3.classification : classifyMcpErrorMessage(error3.message) ?? ToolErrorClassification.OTHER_ERROR;
        const reminder = extraReminder !== void 0 && extraReminder.length > 0 ? `
${extraReminder}` : "";
        const message = `${error3.message} ${MCP_CATALOG_REFRESH_FAILED_GUIDANCE}`;
        super(classification, {
          error: message,
          clientVisibleErrorMessage: "Tool execution error",
          modelVisibleErrorMessage: `${message}${reminder}`
        });
      }
    };
    McpCatalogRefreshFailedError.telemetryName = "McpCatalogRefreshFailedError";
    mcpCatalogChangesByState = new WeakMap();
    MAX_TOOL_NAME_LENGTH = 64;
    HASH_SUFFIX_LENGTH = 7;
    MCP_STEER_RELEASE_DEFAULT_MIN_RUNTIME_MS = 5e3;
    MCP_STEER_RELEASE_DRAIN_MS = 1500;
    SMART_MODE_MCP_PREFLIGHT_REJECTED_TELEMETRY_REASON = "Smart Mode preflight rejected the MCP call";
    createMcpTool = (resourceAccessor, mcpToolDefinition, options2 = {}) => {
      const executor = resourceAccessor.get(mcpExecutorResource);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource17(env_1, createSpan(parentCtx.withName("mcpExecute")), false);
          const args = rawArgs;
          const toolArgs2 = new McpArgs({
            name: mcpToolDefinition.name,
            args: Object.fromEntries(Object.entries(args).map(([key, value]) => [key, Value.fromJson(value)])),
            toolCallId: meta.toolCallId,
            providerIdentifier: mcpToolDefinition.providerIdentifier,
            toolName: mcpToolDefinition.toolName,
            serverIdentifier: mcpToolDefinition.clientKey
          });
          const baseToolCall = new McpToolCall({
            args: toolArgs2,
            result: void 0
          });
          return await interactionHandler.executeToolCall(spanCtxt.ctx, createMcpToolCall(baseToolCall), meta.toolCallId, async ctx => {
            logger39.info(ctx, "MCP tool call", {
              mcpServer: mcpToolDefinition.providerIdentifier,
              mcpToolName: mcpToolDefinition.toolName
            });
            const tracker = getAgentEventTracker(ctx);
            tracker.trackMcpToolCall(ctx, {
              toolCallId: meta.toolCallId,
              name: mcpToolDefinition.toolName,
              mcpServerName: mcpToolDefinition.providerIdentifier,
              origin: getMcpToolOrigin(mcpToolDefinition.clientKey),
              plugin: mcpToolDefinition.plugin,
              marketplace: mcpToolDefinition.marketplace,
              pluginId: mcpToolDefinition.pluginId,
              marketplaceId: mcpToolDefinition.marketplaceId
            });
            const paramsJson = JSON.stringify(args);
            let execResult;
            try {
              const executeInner = (execCtx, mcpArgs) => executor.execute(execCtx.with(agentToolExecutionMetaKey, meta), mcpArgs, {
                execId: generateSeededUuid(meta.toolCallId),
                hookContextCollector: meta.hookContextCollector
              });
              const executeMaybeHooked = wrapBackendRoutedMcpExecute({
                executor,
                providerIdentifier: mcpToolDefinition.providerIdentifier,
                toolName: mcpToolDefinition.toolName,
                executeFn: executeInner,
                hookOptions: {
                  resourceAccessor,
                  enableExecuteHookExec: options2.enableExecuteHookExec,
                  configuredSteps: options2.configuredSteps,
                  model: options2.model,
                  hookContextCollector: meta.hookContextCollector
                },
                requestContext: {
                  toolCallId: meta.toolCallId,
                  model: options2.model,
                  conversationId: getConversationId(ctx)
                }
              });
              execResult = await executeMaybeHooked(ctx, toolArgs2);
              const result = convertExecSuccessToToolSuccess(execResult, {
                requestedToolName: mcpToolDefinition.toolName,
                catalogServer: mcpToolDefinition.providerIdentifier,
                stateHandler: meta.stateHandler,
                invalidArgsToolDefReminder: DEDICATED_MCP_INVALID_ARGS_REMINDER
              });
              tracker.trackMcpToolCallResult(ctx, {
                toolCallId: meta.toolCallId,
                toolName: mcpToolDefinition.toolName,
                mcpServerName: mcpToolDefinition.providerIdentifier,
                paramsJson,
                ...mcpToolResultTrackingOutcome(result),
                ...mcpToolErrorTrackingFields(mcpResultErrorDetail(execResult))
              });
              return result;
            } catch (e) {
              const classifiedError = e instanceof ToolCallError ? e : createMcpTransportError(e instanceof Error ? e.message : String(e), e);
              tracker.trackMcpToolCallResult(ctx, {
                toolCallId: meta.toolCallId,
                toolName: mcpToolDefinition.toolName,
                mcpServerName: mcpToolDefinition.providerIdentifier,
                paramsJson,
                success: false,
                errorMessage: classifiedError instanceof Error ? classifiedError.message : String(classifiedError),
                errorClassification: getWrappedMcpErrorClassification(classifiedError),
                ...mcpFailureTrackingFields(execResult, e)
              });
              if (e instanceof ToolCallError) {
                throw e;
              }
              throwMcpExecuteError(classifiedError, {
                toolName: mcpToolDefinition.toolName,
                invalidArgsToolDefReminder: DEDICATED_MCP_INVALID_ARGS_REMINDER,
                stateHandler: meta.stateHandler
              });
            }
          }, result => createMcpToolCall(new McpToolCall({
            ...baseToolCall,
            result
          })), meta.hookContextCollector);
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources17(env_1);
        }
      };
      const toolDescription = mcpToolDefinition.description ?? "";
      return {
        toolIdentifier: "MCP",
        mcpToolSource: {
          serverIdentifier: mcpToolDefinition.clientKey,
          toolName: mcpToolDefinition.toolName
        },
        name: options2.name ?? truncateMcpToolName(normalizeMcpToolName(mcpToolDefinition.name)),
        descriptionGenerator: _props => toolDescription,
        parameters: jsonSchema(normalizeMcpInputSchema(mcpToolDefinition.inputSchema, {
          convertTupleSchemaToDraft2020_12: options2.convertTupleSchemaToDraft2020_12
        })),
        render: renderMcpTool,
        execute: withSafeParsedArgs(external_exports.unknown(), execute, createMcpToolCall(new McpToolCall())),
        serializeError: error3 => {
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
      };
    };
    descriptionForMcpAlias = defineShim({
      name: "mcp_description_for_mcp_alias"
    });
    envelopeFieldsInArguments = defineShim({
      name: "mcp_envelope_fields_in_arguments"
    });
    writeToFileInArguments = defineShim({
      name: "mcp_write_to_file_in_arguments"
    });
    smartModeKeysInArguments = defineShim({
      name: "mcp_smart_mode_keys_in_arguments"
    });
    schemaKeySpelling = defineShim({
      name: "mcp_schema_key_spelling"
    });
    argumentEnvelope = defineShim({
      name: "mcp_argument_envelope"
    });
    stringifiedObjectArgument = defineShim({
      name: "mcp_stringified_object_argument"
    });
    schemaUnmatchedKeyRename = defineShim({
      name: "mcp_schema_unmatched_key_rename"
    });
    schemaScalarArrayWrap = defineShim({
      name: "mcp_schema_scalar_array_wrap"
    });
    missingRequiredArguments = defineShim({
      name: "mcp_missing_required_arguments",
      refusalReasons: ["missing_required_arguments"]
    });