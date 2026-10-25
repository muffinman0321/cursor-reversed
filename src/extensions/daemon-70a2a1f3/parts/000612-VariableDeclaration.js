var init_core2 = __esm({
  "../agent/dist/tools/core.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_dist21();
    init_request_id();
    init_common4();
    init_connect_error2();
    init_remote_hooks();
    init_tool_execution_timeout();
    __addDisposableResource10 = function (env, value, async) {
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
    __disposeResources10 = (function (SuppressedError2) {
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
    HARNESS_TOOL_NAME_MCP = "mcp";
    HARNESS_TOOL_NAME_UNKNOWN_TOOL = "unknown_tool";
    HARNESS_TOOL_NAME_UNKNOWN_DYNAMIC_TOOL = "unknown_dynamic_tool";
    ToolSetHandle = class _ToolSetHandle {
      constructor(allToolsByIdentifier, staticTools, dynamicTools = [], dynamicToolRegistry, descriptionProps = {
        allTools: {}
      }) {
        this.allToolsByIdentifier = allToolsByIdentifier;
        this.staticTools = staticTools;
        this.dynamicTools = dynamicTools;
        this.dynamicToolRegistry = dynamicToolRegistry;
        this.descriptionProps = descriptionProps;
      }
      hasTool(identifier2) {
        return this.getTool(identifier2) !== void 0;
      }
      getTool(identifier2) {
        return this.allToolsByIdentifier.get(identifier2)?.at(0);
      }
      resolveToolCallIdentity({
        toolName,
        args
      }) {
        const staticTool = this.staticTools.find(tool => tool.name === toolName) ?? this.staticTools.find(tool => tool.executionAliases?.includes(toolName) === true);
        if (staticTool !== void 0) {
          return resolveToolCallIdentity({
            tool: staticTool,
            args,
            ...(staticTool.name === toolName ? {} : {
              executionAlias: toolName
            })
          });
        }
        const dynamicTool = this.dynamicTools.find(tool => tool.name === toolName);
        if (dynamicTool !== void 0) {
          return resolveToolCallIdentity({
            tool: dynamicTool,
            args,
            isDirectDynamicTool: true
          });
        }
        return void 0;
      }
      getTools(identifier2) {
        return this.allToolsByIdentifier.get(identifier2);
      }
      hasStaticTool(identifier2) {
        return this.getStaticTool(identifier2) !== void 0;
      }
      getStaticTool(identifier2) {
        return this.staticTools.find(tool => tool.toolIdentifier === identifier2);
      }
      getStaticTools() {
        return this.staticTools;
      }
      getAllTools() {
        return [...this.staticTools, ...this.dynamicTools];
      }
      getDynamicTools() {
        return this.dynamicTools;
      }
      getToolExecutionSet(modelVisibleTools = this.staticTools) {
        if (this.dynamicTools.length === 0) {
          return {
            modelVisibleTools,
            additionalExecutableTools: []
          };
        }
        const canInvokeDynamicTools = modelVisibleTools.some(tool => tool.dynamicToolMetaRole === "invocation");
        if (!canInvokeDynamicTools) {
          return {
            modelVisibleTools,
            additionalExecutableTools: []
          };
        }
        const modelToolNames = new Set(modelVisibleTools.map(tool => tool.name));
        const directDynamicTools = this.dynamicTools.filter(tool => !modelToolNames.has(tool.name));
        return {
          modelVisibleTools,
          additionalExecutableTools: directDynamicTools
        };
      }
      getDynamicToolRegistry() {
        return this.dynamicToolRegistry;
      }
      getDescriptionProps() {
        return this.descriptionProps;
      }
      transformToolsInPlace(transform2) {
        const transformed = transform2(this.getAllTools());
        const dynamicToolSet = new Set(this.dynamicTools);
        const dynamicTools = transformed.filter(tool => dynamicToolSet.has(tool));
        const staticTools = transformed.filter(tool => !dynamicToolSet.has(tool));
        const transformedHandle = this.dynamicToolRegistry === void 0 ? _ToolSetHandle.fromTools(staticTools) : _ToolSetHandle.fromTools({
          staticTools,
          dynamicTools,
          dynamicToolRegistry: this.dynamicToolRegistry
        });
        this.allToolsByIdentifier = transformedHandle.allToolsByIdentifier;
        this.staticTools = transformedHandle.staticTools;
        this.dynamicTools = transformedHandle.dynamicTools;
        this.descriptionProps = transformedHandle.descriptionProps;
        return this;
      }
      static fromTools(input) {
        const {
          staticTools: tools,
          dynamicTools = [],
          dynamicToolRegistry
        } = Array.isArray(input) ? {
          staticTools: input
        } : input;
        const hasDynamicMetaTools = tools.some(tool => tool.dynamicToolMetaRole === "discovery") && tools.some(tool => tool.dynamicToolMetaRole === "invocation");
        const canExposeDynamicTools = dynamicToolRegistry !== void 0 && hasDynamicMetaTools;
        const effectiveDynamicTools = canExposeDynamicTools ? dynamicTools : [];
        const effectiveStaticTools = canExposeDynamicTools ? tools : [...tools, ...dynamicTools];
        const descriptionProps = buildDescriptionGeneratorProps([...effectiveStaticTools, ...effectiveDynamicTools]);
        dynamicToolRegistry?.replaceTools({
          dynamicTools: effectiveDynamicTools,
          allTools: [...effectiveStaticTools, ...effectiveDynamicTools]
        });
        const allToolsByIdentifier = new Map();
        const sortedStaticTools = stabilizeMcpToolOrder(effectiveStaticTools);
        for (const tool of [...sortedStaticTools, ...effectiveDynamicTools]) {
          const existing = allToolsByIdentifier.get(tool.toolIdentifier);
          if (existing) {
            existing.push(tool);
          } else {
            allToolsByIdentifier.set(tool.toolIdentifier, [tool]);
          }
        }
        return new _ToolSetHandle(allToolsByIdentifier, sortedStaticTools, effectiveDynamicTools, dynamicToolRegistry, descriptionProps);
      }
      merge(other) {
        const otherRegistry = other.getDynamicToolRegistry();
        if (this.dynamicToolRegistry !== void 0 && otherRegistry !== void 0 && this.dynamicToolRegistry !== otherRegistry) {
          throw new Error("Cannot merge toolsets with distinct dynamic registries");
        }
        if (this.dynamicToolRegistry !== void 0 && this.dynamicToolRegistry === otherRegistry) {
          throw new Error("Cannot merge toolsets sharing a dynamic registry");
        }
        if (this.dynamicToolRegistry !== void 0) {
          return this.transformToolsInPlace(tools => [...tools, ...other.getAllTools()]);
        }
        if (otherRegistry !== void 0) {
          return other.transformToolsInPlace(tools => [...this.getAllTools(), ...tools]);
        }
        return _ToolSetHandle.fromTools([...this.getAllTools(), ...other.getAllTools()]);
      }
    };
    (function (ToolErrorClassification2) {
      ToolErrorClassification2["NOOP"] = "noop";
      ToolErrorClassification2["INVALID_ARGS"] = "invalid_args";
      ToolErrorClassification2["UNEXPECTED_ENVIRONMENT"] = "unexpected_environment";
      ToolErrorClassification2["USER_REJECTED"] = "user_rejected";
      ToolErrorClassification2["TIMEOUT"] = "timeout";
      ToolErrorClassification2["PROVIDER_ERROR"] = "provider_error";
      ToolErrorClassification2["BAD_USER_DEVICE_STATE"] = "bad_user_device_state";
      ToolErrorClassification2["ABORTED"] = "aborted";
      ToolErrorClassification2["EXEC_BACKEND_UNAVAILABLE"] = "exec_backend_unavailable";
      ToolErrorClassification2["HOOK_DENIED"] = "hook_denied";
      ToolErrorClassification2["MCP_AUTH_ERROR"] = "mcp_auth_error";
      ToolErrorClassification2["INVALID_OUTPUT_NOTIFICATION"] = "invalid_output_notification";
      ToolErrorClassification2["CONTENT_REFUSED"] = "content_refused";
      ToolErrorClassification2["OTHER_ERROR"] = "error";
    })(ToolErrorClassification || (ToolErrorClassification = {}));
  }
});
async function withToolExecutionTimeoutSuspended(ctx, fn) {
  const suspension = ctx.get(toolExecutionTimeoutSuspensionKey);
  if (suspension === void 0) {
    return await fn();
  }
  const resume = suspension.suspend();
  try {
    return await fn();
  } finally {
    resume();
  }
}
var toolExecutionTimeoutSuspensionKey;
var init_tool_timeout_suspension = __esm({
  "../agent/dist/tools/tool-timeout-suspension.js"() {
    "use strict";

    init_dist();
    toolExecutionTimeoutSuspensionKey = createKey(Symbol("toolExecutionTimeoutSuspension"), void 0);
  }
});
function generateSeededUuid(seed) {
  const hash = (0, import_node_crypto8.createHash)("sha256").update(seed).digest();
  hash[6] = hash[6] & 15 | 64;
  hash[8] = hash[8] & 63 | 128;
  const hex = hash.toString("hex");
  return [hex.substring(0, 8), hex.substring(8, 12), hex.substring(12, 16), hex.substring(16, 20), hex.substring(20, 32)].join("-");
}
function computeSubagentRequestId(toolCallId) {
  return generateSeededUuid(`${SUBAGENT_REQUEST_ID_SEED_PREFIX}${toolCallId}`);
}
function isDsv3FromMeta(meta) {
  const sh = meta?.stateHandler;
  if (sh == null || typeof sh !== "object") return false;
  const fn = sh.isDsv3;
  return typeof fn === "function" && fn.call(sh) === true;
}
function containsGlmToolCallMarkup(args) {
  return args.includes("<arg_key>") || args.includes("<arg_value>");
}
function stripDsv3TokensFromArgs(opts) {
  if (!opts.isDsv3Model) {
    return opts.args;
  }
  let result = opts.args;
  for (const token of DSV3_TOOL_TOKENS_TO_STRIP) {
    if (result.includes(token)) {
      logger29.warn(opts.ctx, "nal.tool_args.dsv3_token_leaked", {
        tool_name: opts.toolName,
        token
      });
      result = result.replaceAll(token, "");
    }
  }
  return result;
}
function truncateOutput(output, maxLength = CHAR_HARD_LIMIT, frontAndBack = false) {
  if (output.length <= maxLength) {
    return {
      output,
      truncated: false
    };
  }
  if (frontAndBack) {
    const halfLength = Math.floor(maxLength / 2);
    const frontPart = output.substring(0, halfLength);
    const backPart = output.substring(output.length - halfLength);
    const ellipsis2 = "\n\n... (output truncated) ...\n\n";
    return {
      output: frontPart + ellipsis2 + backPart,
      truncated: true
    };
  }
  const truncated = output.substring(0, maxLength);
  const ellipsis = "\n\n... (output truncated)";
  return {
    output: truncated + ellipsis,
    truncated: true
  };
}
function stripSchemaArtifacts(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(stripSchemaArtifacts);
  }
  const record3 = obj;
  const {
    $schema: _$schema,
    default: _defaultVal,
    definitions: _definitions,
    markdownDescription: _markdownDescription,
    additionalProperties: _additionalProperties,
    ...rest
  } = record3;
  const result = {};
  for (const [key, value] of Object.entries(rest)) {
    result[key] = stripSchemaArtifacts(value);
  }
  return result;
}
function convertTupleSchemaToDraft2020_12(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(convertTupleSchemaToDraft2020_12);
  }
  const record3 = obj;
  const result = {};
  const isTupleSchema = Array.isArray(record3["items"]);
  for (const [key, value] of Object.entries(record3)) {
    if (key === "items" && Array.isArray(value)) {
      result["prefixItems"] = value.map(convertTupleSchemaToDraft2020_12);
      if (record3["additionalItems"] === false) {
        result["items"] = false;
      }
    } else if (key === "additionalItems") {
      if (isTupleSchema && value !== false) {
        result["items"] = convertTupleSchemaToDraft2020_12(value);
      }
    } else {
      result[key] = convertTupleSchemaToDraft2020_12(value);
    }
  }
  return result;
}
function toolParametersFromZod(parameters2) {
  const cached2 = toolParametersByZodSchema.get(parameters2);
  if (cached2 !== void 0) {
    return cached2;
  }
  const fullSchema = esm_default(parameters2);
  const converted = jsonSchema(stripSchemaArtifacts(fullSchema));
  toolParametersByZodSchema.set(parameters2, converted);
  return converted;
}
function createZodAgentTool(toolIdentifier, tool) {
  return {
    toolIdentifier,
    ownerTeam: tool.ownerTeam,
    name: tool.name,
    executionAliases: tool.executionAliases,
    contextType: tool.contextType,
    dynamicToolMetaRole: tool.dynamicToolMetaRole,
    mcpSnapshotDescriptors: tool.mcpSnapshotDescriptors,
    mcpToolSource: tool.mcpToolSource,
    resolveToolCallTelemetry: tool.resolveToolCallTelemetry,
    dynamicInvocationEnvelope: tool.dynamicInvocationEnvelope,
    descriptionGenerator: tool.descriptionGenerator,
    descriptionTokenPartsGenerator: tool.descriptionTokenPartsGenerator,
    parameters: toolParametersFromZod(tool.parameters),
    customToolFormat: tool.customToolFormat,
    previewStreamingArgs: tool.previewStreamingArgs,
    prepareSubagent: tool.prepareSubagent,
    render: (ctx, output, props) => tool.render(ctx, output, props),
    execute: async (parentCtx, interactionHandler, argsStream, meta) => {
      const env_1 = {
        stack: [],
        error: void 0,
        hasError: false
      };
      try {
        const spanCtxt = __addDisposableResource11(env_1, createSpan(parentCtx.withName("execute")), false);
        spanCtxt.span.setAttribute("tool.name", toolIdentifier);
        const ctx = spanCtxt.ctx;
        return await tool.execute(ctx, interactionHandler, argsStream, meta);
      } catch (e_1) {
        env_1.error = e_1;
        env_1.hasError = true;
      } finally {
        __disposeResources11(env_1);
      }
    },
    serializeError: error3 => tool.serializeError(error3)
  };
}
function isAbortCompletingToolCall(reason, toolCallId) {
  return typeof reason === "object" && reason !== null && "intentional" in reason && reason.intentional === true && "completedToolCallId" in reason && reason.completedToolCallId === toolCallId;
}
function parseJsonArgsWithZodSchema(args, schema2, options2) {
  let parsedJson;
  try {
    parsedJson = JSON.parse(args);
  } catch (error3) {
    const parseErrorMessage = error3 instanceof Error ? error3.message : "Invalid arguments";
    const markupHint = options2?.modelVendor === GLM_TOOL_CALL_TEMPLATE_VENDOR && containsGlmToolCallMarkup(args) ? GLM_TOOL_CALL_MARKUP_HINT : "";
    throw new ToolCallArgParseError(`Tool call arguments were not valid JSON (${parseErrorMessage}). Re-issue the call with arguments as a single well-formed JSON object.${markupHint}`);
  }
  const parsedArgs = schema2.safeParse(parsedJson);
  if (!parsedArgs.success) {
    const errorMessages = parsedArgs.error.errors.map(err => {
      const path57 = err.path.length > 0 ? err.path.join(".") : "argument";
      return `${path57}: ${err.message}`;
    });
    throw new ToolCallArgParseError(`Invalid arguments:
${errorMessages.join("\n")}`, options2?.classifyParseFailure?.(parsedArgs.error.errors), parsedArgs.error.errors);
  }
  return parsedArgs.data;
}
function resolveTerminalsFolder({
  terminalsFolder,
  machineId
}) {
  return typeof terminalsFolder === "function" ? terminalsFolder(machineId) : terminalsFolder;
}
function machineIdSchema(machineIds, parameterSchema) {
  if (parameterSchema === "open") {
    return external_exports.string().describe(MACHINE_ID_DESCRIPTION);
  }
  const uniqueMachineIds = [...new Set(machineIds)];
  if (uniqueMachineIds.length === 0) return void 0;
  return external_exports.enum(uniqueMachineIds).describe(MACHINE_ID_DESCRIPTION);
}
function extendWithMachineId(schema2, machineId, required2) {
  if (machineId === void 0) return schema2;
  if (!(schema2 instanceof external_exports.ZodObject)) {
    throw new Error("Machine-aware tool parameters must use a Zod object");
  }
  return schema2.extend({
    machineId: required2 ? machineId : machineId.optional()
  });
}
function extendMachineIdParameter(schema2, machineIds, parameterSchema = "enumerated") {
  if (machineIds === void 0) return schema2;
  return extendWithMachineId(schema2, machineIdSchema(machineIds, parameterSchema), false);
}
function resolveMachineIdArgument(machineIds, args) {
  if (machineIds === void 0) return void 0;
  const uniqueMachineIds = [...new Set(machineIds)];
  if (uniqueMachineIds.length === 0) {
    throw new ToolCallUnexpectedEnvironmentError("No registered machines were available when this turn started. A connected machine can be used on the next turn.");
  }
  const machineId = args.machineId;
  return machineId;
}
function isCodexPromptVersion(version4) {
  return CODEX_PROMPT_VERSIONS.includes(version4);
}
function createToolCallExecutionTimeoutError({
  toolName,
  executionTimeoutMs
}) {
  const message = buildToolCallExecutionTimedOutMessage({
    toolName,
    executionTimeoutMs
  });
  return new ToolTimeoutError({
    clientVisibleErrorMessage: message,
    modelVisibleErrorMessage: message,
    error: message
  });
}
var import_node_crypto8, __addDisposableResource11, __disposeResources11, logger29, SUBAGENT_REQUEST_ID_SEED_PREFIX, CHAR_HARD_LIMIT, ASK_MODE_MODEL_ERROR, toolArgsParseSuccessRate, GLM_TOOL_CALL_TEMPLATE_VENDOR, GLM_TOOL_CALL_MARKUP_HINT, agentToolExecutionMetaKey, toolParametersByZodSchema, ToolCallError, ToolTimeoutError, CustomToolCallError, ToolCallArgParseError, ToolCallRejectedError, ToolCallUnexpectedEnvironmentError, ToolCallAbortedError, RetryableToolOrchestrationError, RetryableToolEnvironmentOrchestrationError, withSafeParsedArgs, withSafeRawArgs, MACHINE_ID_DESCRIPTION, CODEX_PROMPT_VERSIONS;
var init_common4 = __esm({
  "../agent/dist/tools/common.js"() {
    "use strict";

    import_node_crypto8 = require("node:crypto");
    init_dist();
    init_dist4();
    init_dist3();
    init_dist16();
    init_zod();
    init_esm5();
    init_shim();
    init_tool_call_name();
    init_core2();
    init_tool_execution_timeout();
    init_tool_timeout_suspension();
    __addDisposableResource11 = function (env, value, async) {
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
    __disposeResources11 = (function (SuppressedError2) {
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
    logger29 = createLogger("tools/common");
    SUBAGENT_REQUEST_ID_SEED_PREFIX = "subagent-request-";
    CHAR_HARD_LIMIT = 1e5;
    ASK_MODE_MODEL_ERROR = "You are in ask mode and cannot run non read-only tools. Ask the user to switch to agent mode if edits are required.";
    toolArgsParseSuccessRate = createHistogram("agent.tools.args_parse_success", {
      description: "Tool argument parsing success rate (1 for success, 0 for failure)",
      labelNames: ["tool_name", "harness_tool_name"]
    });
    GLM_TOOL_CALL_TEMPLATE_VENDOR = "zai";
    GLM_TOOL_CALL_MARKUP_HINT = ' Your arguments contain literal <arg_key>/<arg_value> tags; write nested objects as plain JSON, e.g. {"query": "x"}.';
    agentToolExecutionMetaKey = createKey(Symbol("agentToolExecutionMeta"), void 0);
    toolParametersByZodSchema = new WeakMap();
    ToolCallError = class extends Error {
      constructor({
        clientVisibleErrorMessage,
        modelVisibleErrorMessage,
        error: error3,
        systemReminders
      }) {
        super(error3);
        this.clientVisibleErrorMessage = clientVisibleErrorMessage;
        this.modelVisibleErrorMessage = modelVisibleErrorMessage;
        this.systemReminders = systemReminders ?? [];
      }
    };
    ToolCallError.telemetryName = "ToolCallError";
    ToolTimeoutError = class extends ToolCallError {};
    ToolTimeoutError.telemetryName = "ToolTimeoutError";
    CustomToolCallError = class extends ToolCallError {
      constructor(classification, options2) {
        super(options2);
        this.classification = classification;
      }
    };
    CustomToolCallError.telemetryName = "CustomToolCallError";
    ToolCallArgParseError = class extends ToolCallError {
      constructor(formattedError, classification, issues) {
        super({
          clientVisibleErrorMessage: formattedError,
          modelVisibleErrorMessage: formattedError,
          error: formattedError
        });
        this.classification = classification;
        this.issues = issues;
      }
    };
    ToolCallArgParseError.telemetryName = "ToolCallArgParseError";
    ToolCallRejectedError = class extends ToolCallError {
      constructor(reason, classification) {
        super({
          clientVisibleErrorMessage: reason,
          modelVisibleErrorMessage: reason,
          error: reason
        });
        this.classification = classification;
      }
    };
    ToolCallRejectedError.telemetryName = "ToolCallRejectedError";
    ToolCallUnexpectedEnvironmentError = class extends ToolCallError {
      constructor(reason) {
        super({
          clientVisibleErrorMessage: reason,
          modelVisibleErrorMessage: reason,
          error: reason
        });
      }
    };
    ToolCallUnexpectedEnvironmentError.telemetryName = "ToolCallUnexpectedEnvironmentError";
    ToolCallAbortedError = class extends ToolCallError {
      constructor(abortReason2) {
        super({
          clientVisibleErrorMessage: "Aborted",
          modelVisibleErrorMessage: "Aborted",
          error: "Aborted"
        });
        this.abortReason = abortReason2;
      }
    };
    ToolCallAbortedError.telemetryName = "ToolCallAbortedError";
    RetryableToolOrchestrationError = class extends Error {
      constructor(message, options2) {
        super(message);
        this.isRetryable = true;
        this.name = "RetryableToolOrchestrationError";
        this.classification = options2?.classification;
        if (options2?.cause) {
          this.cause = options2.cause;
        }
      }
    };
    RetryableToolEnvironmentOrchestrationError = class extends RetryableToolOrchestrationError {
      constructor(reason, options2) {
        super(reason, {
          ...options2,
          classification: ToolErrorClassification.UNEXPECTED_ENVIRONMENT
        });
        this.name = "RetryableToolEnvironmentOrchestrationError";
        this.code = options2?.code ?? "ENVIRONMENT_UNREACHABLE";
      }
    };
    withSafeParsedArgs = (parametersSchema30, execute, initialToolCall, options2) => {
      return async (ctx, interactionHandler, argsStream, meta) => {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const initialPartialEmit = options2?.emitInitialPartialToolCall === false ? void 0 : interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, initialToolCall);
          let args = "";
          let parsedArgs;
          const toolName = initialToolCall.tool?.case ?? "unknown";
          const parseLabels = {
            tool_name: toolName,
            harness_tool_name: ctx.get(toolCallNameKey) ?? "unknown"
          };
          const shims = new ShimCall();
          try {
            for await (const chunk of argsStream) {
              args += chunk;
            }
            args = stripDsv3TokensFromArgs({
              ctx,
              args,
              toolName,
              isDsv3Model: isDsv3FromMeta(meta)
            });
            const resolvedSchema = typeof parametersSchema30 === "function" ? parametersSchema30(meta) : parametersSchema30;
            parsedArgs = shims.run(() => parseJsonArgsWithZodSchema(args, resolvedSchema, {
              classifyParseFailure: options2?.classifyParseFailure,
              modelVendor: meta.modelVendor
            }));
          } catch (error3) {
            toolArgsParseSuccessRate.histogram(ctx, 0, parseLabels);
            if (error3 instanceof ToolCallArgParseError) {
              throw error3;
            }
            const errorMessage4 = error3 instanceof Error ? error3.message : "Invalid arguments";
            throw new ToolCallArgParseError(errorMessage4);
          } finally {
            shims.flush(ctx);
          }
          const rawArgs = parsedArgs;
          toolArgsParseSuccessRate.histogram(ctx, 1, parseLabels);
          const coreExecuteSpan = __addDisposableResource11(env_2, createSpan(ctx.withName("coreExecute")), false);
          const coreExecuteCtx = coreExecuteSpan.ctx;
          if (initialPartialEmit !== void 0) {
            await initialPartialEmit;
          }
          const result = await execute(coreExecuteCtx, interactionHandler, rawArgs, meta);
          return result;
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources11(env_2);
        }
      };
    };
    withSafeRawArgs = (execute, initialToolCall, options2) => {
      return async (ctx, interactionHandler, argsStream, meta) => {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const onStreamingChunk = options2?.onStreamingChunk();
          const onStreamingDelta = options2?.onStreamingDelta?.();
          const onArgPreservationChunk = options2?.onArgPreservationChunk?.();
          interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, initialToolCall);
          let rawText = "";
          for await (const chunk of argsStream) {
            rawText += chunk;
            if (onStreamingChunk) {
              const streamingToolCall = onStreamingChunk(rawText);
              if (streamingToolCall) {
                logger29.info(ctx, "sending partial tool call for raw arg", {
                  streamingToolCall
                });
                interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, streamingToolCall);
              }
            }
            if (onArgPreservationChunk) {
              const preservedToolCall = onArgPreservationChunk(rawText);
              if (preservedToolCall) {
                interactionHandler.rememberToolCallForArgPreservation(meta.toolCallId, preservedToolCall);
              }
            }
            if (onStreamingDelta) {
              const delta = onStreamingDelta(chunk);
              if (delta) {
                void interactionHandler.emitToolCallDelta(ctx, meta.toolCallId, delta);
              }
            }
          }
          const toolName = initialToolCall.tool?.case ?? "unknown";
          rawText = stripDsv3TokensFromArgs({
            ctx,
            args: rawText,
            toolName,
            isDsv3Model: isDsv3FromMeta(meta)
          });
          const coreExecuteSpan = __addDisposableResource11(env_3, createSpan(ctx.withName("coreExecute")), false);
          const coreExecuteCtx = coreExecuteSpan.ctx;
          return await execute(coreExecuteCtx, interactionHandler, rawText, meta);
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources11(env_3);
        }
      };
    };
    MACHINE_ID_DESCRIPTION = "Registered machine identifier.";
    CODEX_PROMPT_VERSIONS = ["gpt5-codex", "codex-cloud"];
  }
});
function getAgentLoopRuntime(ctx) {
  return ctx.get(agentLoopRuntimeKey);
}
var agentLoopRuntimeKey;
var init_agent_loop_runtime = __esm({
  "../agent/dist/utils/agent-loop-runtime.js"() {
    "use strict";

    init_dist();
    agentLoopRuntimeKey = createKey(Symbol.for("@anysphere/agent/loopRuntime"), "nal");
  }
});
function isUserAbortErrorShape(error3) {
  if (error3 instanceof ConnectError) {
    return (error3.code === Code.Aborted || error3.code === Code.Canceled) && error3.rawMessage === USER_ABORTED_REQUEST_MESSAGE;
  }
  return error3 instanceof Error && (error3.name === "UserAbortedError" || error3.message === USER_ABORTED_REQUEST_MESSAGE);
}
function mcpSuccessOf(toolCall) {
  if (toolCall.tool.case !== "mcpToolCall") {
    return void 0;
  }
  const result = toolCall.tool.value.result?.result;
  return result?.case === "success" ? result.value : void 0;
}
function cloneSharingStructuredContent(toolCall) {
  const success = mcpSuccessOf(toolCall);
  const structuredContent = success?.structuredContent;
  if (success === void 0 || structuredContent === void 0) {
    return toolCall.clone();
  }
  success.structuredContent = void 0;
  try {
    const copy = toolCall.clone();
    const copiedSuccess = mcpSuccessOf(copy);
    if (copiedSuccess !== void 0) {
      copiedSuccess.structuredContent = structuredContent;
    }
    return copy;
  } finally {
    success.structuredContent = structuredContent;
  }
}
function argsOf(toolCall) {
  return toolCall.tool.value?.args;
}
function withArgs(toolCall, args) {
  const merged = toolCall.clone();
  merged.tool.value.args = args.clone();
  return merged;
}
function fillEditArgs(args) {
  const {
    incoming,
    streamed
  } = args;
  if (streamed === void 0) {
    return void 0;
  }
  if (incoming === void 0) {
    return streamed;
  }
  const path57 = incoming.path.length > 0 ? incoming.path : streamed.path;
  const streamContent = incoming.streamContent ?? streamed.streamContent;
  if (path57 === incoming.path && streamContent === incoming.streamContent) {
    return void 0;
  }
  const filled = incoming.clone();
  filled.path = path57;
  filled.streamContent = streamContent;
  return filled;
}
var __addDisposableResource12, __disposeResources12, toolExecutionDisabledKey, logger30, USER_ABORTED_REQUEST_MESSAGE, THINKING_RELATED_CHUNK_TYPES, toolCallLatency, toolCallCount, toolCallOutputTokens, toolCallResultTokens, InteractionHandler;