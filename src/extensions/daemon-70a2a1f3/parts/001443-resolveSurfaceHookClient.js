function resolveSurfaceHookClient(options2) {
  const target = options2.hub.resolveCallbackTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId)
  });
  if (target === void 0 || target.length === 0) {
    return void 0;
  }
  return target;
}
function shouldHopSurfaceHook(hub, clientInstanceId) {
  return hub.canHopKind(clientInstanceId, "hook") || hub.isKindBound(clientInstanceId, "hook");
}
function remotedToolStepArgs(step, request3) {
  const conversationId = stringProperty(request3, "conversation_id");
  const generationId = stringProperty(request3, "generation_id");
  const model = stringProperty(request3, "model");
  const modelId = optionalStringProperty(request3, "model_id");
  const toolName = stringProperty(request3, "tool_name");
  const toolUseId = stringProperty(request3, "tool_use_id");
  const cwd = optionalStringProperty(request3, "cwd");
  const toolInput = toolInputStruct(request3);
  const toolInputFields = toolInput === void 0 ? {} : {
    toolInput
  };
  if (step === "preToolUse") {
    return new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "preToolUse",
          value: new PreToolUseRequestQuery({
            conversationId,
            generationId,
            model,
            ...(modelId === void 0 ? {} : {
              modelId
            }),
            toolName,
            toolUseId,
            ...(cwd === void 0 ? {} : {
              cwd
            }),
            ...toolInputFields
          })
        }
      })
    });
  }
  if (step === "postToolUse") {
    return new ExecuteHookArgs({
      request: new ExecuteHookRequest({
        request: {
          case: "postToolUse",
          value: new PostToolUseRequestQuery({
            conversationId,
            generationId,
            model,
            ...(modelId === void 0 ? {} : {
              modelId
            }),
            toolName,
            toolUseId,
            ...(cwd === void 0 ? {} : {
              cwd
            }),
            ...toolInputFields,
            toolOutput: stringProperty(request3, "tool_output"),
            durationMs: durationMs(request3)
          })
        }
      })
    });
  }
  return new ExecuteHookArgs({
    request: new ExecuteHookRequest({
      request: {
        case: "postToolUseFailure",
        value: new PostToolUseFailureRequestQuery({
          conversationId,
          generationId,
          model,
          ...(modelId === void 0 ? {} : {
            modelId
          }),
          toolName,
          toolUseId,
          ...toolInputFields,
          errorMessage: stringProperty(request3, "error_message"),
          failureType: stringProperty(request3, "failure_type") || "error",
          durationMs: durationMs(request3),
          isInterrupt: booleanProperty(request3, "is_interrupt")
        })
      }
    })
  });
}
function createSurfaceHookExecutor(options2) {
  const executor = {
    async execute(ctx, args) {
      const fallThrough = () => runWithHookAbortSignal(ctx.signal, () => options2.inner.execute(ctx, args));
      const target = resolveSurfaceHookClient(options2);
      if (target === void 0 || !shouldHopSurfaceHook(options2.hub, target)) {
        return fallThrough();
      }
      const startedBound = options2.hub.isKindBound(target, "hook");
      const request3 = args.request;
      const result = await options2.hub.invokeKind({
        kind: "hook",
        sessionId: options2.sessionId,
        targetClientInstanceId: target,
        signal: ctx.signal,
        hook: new AgentHostSurfaceHookRequest({
          step: request3?.request.case ?? "",
          ...(request3 === void 0 ? {} : {
            request: request3
          })
        })
      });
      const hopped = pickBoundKindResult(options2.hub, target, "hook", result, hoppedHookResponse, startedBound);
      if (hopped !== void 0) {
        return new ExecuteHookResult({
          response: hopped
        });
      }
      if (result.status === "accepted" && result.result?.case === "error") {
        throw new SurfaceHookHopError("error");
      }
      if (result.status === "unimplemented" || result.status === "accepted" && !options2.hub.isKindProven(target, "hook") || result.status === "timeout" && result.probe === true || (result.status === "denied" || result.status === "aborted") && !startedBound && ctx.signal.aborted !== true) {
        return fallThrough();
      }
      throw new SurfaceHookHopError(result.status);
    },
    async executeHookForStep(step, request3, signal) {
      const hookStep = step;
      if (!isRemotedToolHookStep(step)) {
        return options2.stepInner?.executeHookForStep(hookStep, request3);
      }
      const hop = attachHopAbortContext(signal ?? currentHookAbortSignal());
      let hopped;
      try {
        hopped = await executor.execute(hop.ctx, remotedToolStepArgs(step, request3));
      } finally {
        hop.detach();
      }
      const raw = remotedStepRawResponse(hopped);
      if (raw === void 0) {
        return void 0;
      }
      const parsed = validateAndParseHookResponse(hookStep, raw);
      return parsed.success ? parsed.data : void 0;
    }
  };
  executor.hasFailClosedHooksForStep = (step, toolName) => {
    if (options2.inner.hasFailClosedHooksForStep?.(step, toolName) === true) {
      return true;
    }
    if (step === "preToolUse" && options2.stepInner?.hasFailClosedHooksForStep?.("preToolUse", toolName) === true) {
      return true;
    }
    if (step !== "preToolUse") {
      return false;
    }
    const target = resolveSurfaceHookClient(options2);
    return target !== void 0 && options2.hub.isKindProven(target, "hook");
  };
  if (options2.stepInner?.hasHooksForStep !== void 0) {
    executor.hasHooksForStep = step => options2.stepInner?.hasHooksForStep?.(step) === true;
  }
  return executor;
}
var NOOP_HEADLESS_HOOK_EXECUTOR, SurfaceHookHopError;
var init_surface_hook = __esm({
  "src/surface-hook.ts"() {
    "use strict";

    init_dist8();
    init_node2();
    init_dist();
    init_agent_host_surface_pb();
    init_exec_pb();
    init_hooks_pb();
    init_esm2();
    init_surface_channel_hub();
    NOOP_HEADLESS_HOOK_EXECUTOR = {
      executeHookForStep: async () => void 0,
      hasHooksForStep: () => false
    };
    SurfaceHookHopError = class extends Error {
      constructor(reason) {
        super(`surface hook hop failed: ${reason}`);
        this.reason = reason;
        this.name = "SurfaceHookHopError";
      }
    };
  }
});
function createSurfaceMcpExecutor(options2) {
  return {
    execute: withExecIdCache(async (ctx, args, execOptions) => settleMcpWriterHop({
      options: options2,
      ctx,
      request: {
        operation: {
          case: "mcp",
          value: args
        }
      },
      extract: writer => writer.result.case === "mcp" ? writer.result.value : void 0,
      fallback: () => options2.inner.execute(ctx, args, execOptions),
      reject: message => new McpResult({
        result: {
          case: "error",
          value: new McpError({
            error: message
          })
        }
      })
    })),
    ...(typeof options2.inner.isBackendRouted === "function" ? {
      isBackendRouted: providerIdentifier => options2.inner.isBackendRouted?.(providerIdentifier) === true
    } : {})
  };
}
function createSurfaceListMcpResourcesExecutor(options2) {
  return {
    execute: withExecIdCache(async (ctx, args, execOptions) => settleMcpWriterHop({
      options: options2,
      ctx,
      request: {
        operation: {
          case: "listMcpResources",
          value: args
        }
      },
      extract: writer => writer.result.case === "listMcpResources" ? writer.result.value : void 0,
      fallback: () => options2.inner.execute(ctx, args, execOptions),
      reject: message => new ListMcpResourcesExecResult({
        result: {
          case: "error",
          value: new ListMcpResourcesError({
            error: message
          })
        }
      })
    }))
  };
}
function createSurfaceReadMcpResourceExecutor(options2) {
  return {
    execute: withExecIdCache(async (ctx, args, execOptions) => settleMcpWriterHop({
      options: options2,
      ctx,
      request: {
        operation: {
          case: "readMcpResource",
          value: args
        }
      },
      extract: writer => writer.result.case === "readMcpResource" ? writer.result.value : void 0,
      fallback: () => options2.inner.execute(ctx, args, execOptions),
      reject: message => new ReadMcpResourceExecResult({
        result: {
          case: "error",
          value: new ReadMcpResourceError({
            uri: args.uri,
            error: message
          })
        }
      })
    }))
  };
}
function createSurfaceMcpAllowlistPrecheckExecutor(options2) {
  return {
    execute: withExecIdCache(async (ctx, args, execOptions) => settleMcpWriterHop({
      options: options2,
      ctx,
      request: {
        operation: {
          case: "mcpAllowlistPrecheck",
          value: args
        }
      },
      extract: writer => writer.result.case === "mcpAllowlistPrecheck" ? writer.result.value : void 0,
      fallback: () => options2.inner.execute(ctx, args, execOptions),
      reject: _message => new McpAllowlistPrecheckResult({
        allowlisted: false
      })
    }))
  };
}
function createSurfaceMcpStateExecutor(options2) {
  return {
    execute: withExecIdCache(async (ctx, args, execOptions) => settleMcpWriterHop({
      options: options2,
      ctx,
      request: {
        operation: {
          case: "mcpState",
          value: args
        }
      },
      extract: writer => writer.result.case === "mcpState" ? writer.result.value : void 0,
      fallback: () => options2.inner.execute(ctx, args, execOptions),
      reject: message => new McpStateExecResult({
        result: {
          case: "error",
          value: new McpStateError({
            error: message
          })
        }
      })
    }))
  };
}
function withExecIdCache(execute) {
  const cache2 = new Map();
  return async (ctx, args, execOptions) => {
    const cacheKey2 = execIdCacheKey(args, execOptions);
    if (cacheKey2 !== void 0) {
      const cached2 = cache2.get(cacheKey2);
      if (cached2 !== void 0) {
        return cached2;
      }
    }
    const result = await execute(ctx, args, execOptions);
    if (cacheKey2 !== void 0) {
      cache2.set(cacheKey2, result);
    }
    return result;
  };
}
function execIdCacheKey(args, execOptions) {
  if (execOptions?.execId === void 0 || execOptions.execId.length === 0) {
    return void 0;
  }
  const argsHash = (0, import_node_crypto59.createHash)("sha256").update(args.toBinary()).digest("hex");
  return `${execOptions.execId}:${argsHash}`;
}
async function settleMcpWriterHop(args) {
  const hopped = await hopMcpWriter(args.options, args.request, args.ctx.signal);
  const decision = decideMcpWriterHop(hopped, args.extract);
  if (decision.action === "fallback") {
    return await args.fallback();
  }
  if (decision.action === "use") {
    return decision.value;
  }
  return args.reject(decision.message);
}
function decideMcpWriterHop(hopped, extract) {
  if (hopped === void 0) {
    return {
      action: "fallback"
    };
  }
  switch (hopped.status) {
    case "unimplemented":
    case "denied":
      return {
        action: "fallback"
      };
    case "timeout":
      return {
        action: "reject",
        message: MCP_WRITER_DELIVERED_HOP_TIMEOUT
      };
    case "aborted":
      return {
        action: "reject",
        message: MCP_WRITER_DELIVERED_HOP_ABORTED
      };
    case "accepted":
      {
        if (hopped.result?.case === "mcpWriter") {
          const value = extract(hopped.result.value);
          if (value !== void 0) {
            return {
              action: "use",
              value
            };
          }
        }
        return {
          action: "reject",
          message: MCP_WRITER_WRONG_ARM_RESPONSE
        };
      }
    default:
      {
        const exhaustive = hopped;
        return exhaustive;
      }
  }
}
async function hopMcpWriter(options2, request3, signal) {
  const target = options2.hub.resolveHopTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId),
    kind: "mcp_writer"
  });
  if (target === void 0) {
    return void 0;
  }
  return options2.hub.invokeKind({
    kind: "mcp_writer",
    sessionId: options2.sessionId,
    targetClientInstanceId: target,
    signal,
    mcpWriter: new AgentHostSurfaceMcpWriterRequest(request3)
  });
}
var import_node_crypto59, MCP_WRITER_DELIVERED_HOP_TIMEOUT, MCP_WRITER_DELIVERED_HOP_ABORTED, MCP_WRITER_WRONG_ARM_RESPONSE;
var init_surface_mcp_writer = __esm({
  "src/surface-mcp-writer.ts"() {
    "use strict";

    import_node_crypto59 = require("node:crypto");
    init_agent_host_surface_pb();
    init_mcp_allowlist_precheck_exec_pb();
    init_mcp_exec_pb();
    MCP_WRITER_DELIVERED_HOP_TIMEOUT = "mcp_writer hop timed out after the hop was delivered";
    MCP_WRITER_DELIVERED_HOP_ABORTED = "mcp_writer hop aborted after the hop was delivered";
    MCP_WRITER_WRONG_ARM_RESPONSE = "mcp_writer hop returned a malformed or wrong-arm response";
  }
});
function successResult2(requestContext) {
  return new RequestContextResult({
    result: {
      case: "success",
      value: new RequestContextSuccess({
        requestContext
      })
    }
  });
}
function requestContextFromInner(result) {
  if (result.result.case !== "success" || result.result.value.requestContext === void 0) {
    return void 0;
  }
  return result.result.value.requestContext;
}
function fillHeadlessRequestContext(requestContext, options2) {
  if (requestContext.env === void 0) {
    requestContext.env = new RequestContextEnv();
  }
  const env = requestContext.env;
  if (env.osVersion.length === 0) {
    env.osVersion = `${process.platform} ${process.arch}`;
  }
  if (env.workspacePaths.length === 0) {
    env.workspacePaths = [...options2.workspacePaths];
  }
  const shell = options2.env.SHELL;
  if (env.shell.length === 0 && shell !== void 0 && shell.length > 0) {
    env.shell = shell;
  }
  if (requestContext.hooksConfig === void 0 && options2.hooksConfig !== void 0) {
    requestContext.hooksConfig = options2.hooksConfig;
  }
  return requestContext;
}
function overlayRequestContextEnv(args) {
  const native = args.native;
  const surface = args.surface;
  if (surface === void 0) {
    return native;
  }
  if (native === void 0) {
    const cloned = surface.clone();
    cloned.workspacePaths = [];
    cloned.sandboxEnabled = false;
    cloned.sandboxSupported = false;
    return cloned;
  }
  const merged = native.clone();
  if (surface.osVersion.length > 0) {
    merged.osVersion = surface.osVersion;
  }
  if (surface.shell.length > 0) {
    merged.shell = surface.shell;
  }
  if (surface.sandboxNetworkHasDefaults !== void 0) {
    merged.sandboxNetworkHasDefaults = surface.sandboxNetworkHasDefaults;
  }
  if (surface.sandboxNetworkExplicitAllowlist.length > 0) {
    merged.sandboxNetworkExplicitAllowlist = [...surface.sandboxNetworkExplicitAllowlist];
  }
  merged.smartModeClassifierAutoModeEnabled = surface.smartModeClassifierAutoModeEnabled;
  merged.mountedAgentStores = surface.mountedAgentStores.map(store => store.clone());
  return merged;
}
function overlayRequestContext(args) {
  const native = args.native;
  const surface = args.surface;
  const merged = native.clone();
  merged.env = overlayRequestContextEnv({
    native: native.env,
    surface: surface.env
  });
  merged.adminCommandDenylist = [...surface.adminCommandDenylist];
  merged.hooksConfig = surface.hooksConfig?.clone();
  merged.hooksAdditionalContext = surface.hooksAdditionalContext;
  merged.commitAttributionMessage = surface.commitAttributionMessage;
  merged.prAttributionMessage = surface.prAttributionMessage;
  merged.fileContents = {
    ...surface.fileContents
  };
  merged.precomputedHumanChanges = surface.precomputedHumanChanges.map(change => change.clone());
  merged.repositoryInfo = surface.repositoryInfo.map(info2 => info2.clone());
  merged.repositoryInfoComplete = surface.repositoryInfoComplete;
  merged.repositoryInfoShouldQueryProd = surface.repositoryInfoShouldQueryProd;
  merged.webSearchEnabled = surface.webSearchEnabled;
  merged.webFetchEnabled = surface.webFetchEnabled;
  merged.searchConversationsEnabled = surface.searchConversationsEnabled;
  merged.userPermissionsAutoRun = surface.userPermissionsAutoRun?.clone();
  merged.projectPermissionsAutoRun = surface.projectPermissionsAutoRun?.clone();
  merged.adminPermissionsAutoRun = surface.adminPermissionsAutoRun?.clone();
  return merged;
}
function resolveSurfaceRequestContextClient(options2) {
  const target = options2.hub.resolveCallbackTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId)
  });
  if (target === void 0 || target.length === 0) {
    return void 0;
  }
  return target;
}
function shouldHopSurfaceRequestContext(hub, clientInstanceId) {
  return hub.canHopKind(clientInstanceId, "request_context") || hub.isKindBound(clientInstanceId, "request_context");
}
function createSurfaceRequestContextExecutor(options2) {
  const fill = requestContext => fillHeadlessRequestContext(requestContext, {
    workspacePaths: options2.workspacePaths,
    env: process.env,
    ...(options2.hooksConfig === void 0 ? {} : {
      hooksConfig: options2.hooksConfig
    })
  });
  return {
    async execute(ctx, args, execOptions) {
      const target = resolveSurfaceRequestContextClient(options2);
      const innerPromise = options2.inner.execute(ctx, args, execOptions);
      if (target === void 0 || !shouldHopSurfaceRequestContext(options2.hub, target)) {
        const innerResult2 = await innerPromise;
        const native2 = requestContextFromInner(innerResult2);
        if (native2 === void 0) {
          return innerResult2;
        }
        return successResult2(fill(native2));
      }
      const startedBound = options2.hub.isKindBound(target, "request_context");
      const [innerResult, hopped] = await Promise.all([innerPromise, options2.hub.invokeKind({
        kind: "request_context",
        sessionId: options2.sessionId,
        targetClientInstanceId: target,
        requestContext: new AgentHostSurfaceRequestContextRequest({
          args
        }),
        signal: ctx.signal
      })]);
      const native = requestContextFromInner(innerResult);
      if (native === void 0) {
        return innerResult;
      }
      const filled = fill(native);
      const surface = pickBoundKindResult(options2.hub, target, "request_context", hopped, result => result.case === "requestContext" ? result.value.requestContext : void 0, startedBound);
      if (surface !== void 0) {
        return successResult2(overlayRequestContext({
          native: filled,
          surface
        }));
      }
      return successResult2(filled);
    }
  };
}
var init_surface_request_context = __esm({
  "src/surface-request-context.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_request_context_exec_pb();
    init_surface_channel_hub();
  }
});
function wrapSurfaceResources(options2) {
  const sessionId = options2.context.args.sessionId;
  const provider = options2.context.provider;
  provider.register(conversationSearchExecutorResource, createSurfaceConversationSearchExecutor({
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(gitDiffExecutorResource, createSurfaceGitDiffExecutor({
    inner: provider.get(gitDiffExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  const workspacePath = options2.workspacePaths[0];
  const createHookExecutor = options2.createHookExecutor ?? createHeadlessDiskHookExecutor;
  const hooks = workspacePath === void 0 ? void 0 : createHookExecutor({
    sessionId,
    workspacePath,
    workspaceTrusted: isHeadlessWorkspaceTrusted({
      workspacePath,
      ...(options2.workspaceTrusted === void 0 ? {} : {
        workspaceTrusted: options2.workspaceTrusted
      })
    })
  });
  const hookExecutor = hooks?.hookExecutor ?? NOOP_HEADLESS_HOOK_EXECUTOR;
  const hooksConfig = hooks?.hooksConfig;
  provider.register(requestContextExecutorResource, createSurfaceRequestContextExecutor({
    inner: provider.get(requestContextExecutorResource),
    hub: options2.hub,
    sessionId,
    workspacePaths: options2.workspacePaths,
    resolveOwner: options2.resolveOwner,
    ...(hooksConfig === void 0 ? {} : {
      hooksConfig
    })
  }));
  const surfaceHook = createSurfaceHookExecutor({
    inner: new LocalHookExecutorImpl(hookExecutor),
    stepInner: hookExecutor,
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  });
  provider.register(agentStoreConflictNoticeExecutorResource, createSurfaceAgentStoreConflictNoticeExecutor({
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(canvasDiagnosticsExecutorResource, createSurfaceCanvasExecutor({
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(mcpExecutorResource, createSurfaceMcpExecutor({
    inner: provider.get(mcpExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(listMcpResourcesExecutorResource, createSurfaceListMcpResourcesExecutor({
    inner: provider.get(listMcpResourcesExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(readMcpResourceExecutorResource, createSurfaceReadMcpResourceExecutor({
    inner: provider.get(readMcpResourceExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(mcpAllowlistPrecheckExecutorResource, createSurfaceMcpAllowlistPrecheckExecutor({
    inner: provider.get(mcpAllowlistPrecheckExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  provider.register(mcpStateExecutorResource, createSurfaceMcpStateExecutor({
    inner: provider.get(mcpStateExecutorResource),
    hub: options2.hub,
    sessionId,
    resolveOwner: options2.resolveOwner
  }));
  const hooksOverlay = createHeadlessHooksOverlay({
    provider,
    hookExecutor: surfaceHook,
    mcpLease: options2.context.args.mcpLease,
    context: {
      conversation_id: sessionId,
      generation_id: options2.context.args.rootSessionId,
      model: "headless",
      model_id: "headless",
      model_params: []
    }
  });
  return {
    accessor: new ListableCombinedResourceAccessor(hooksOverlay.accessor, [resourceEntry(hookExecutorResource, surfaceHook)]),
    dispose: async () => {
      try {
        await hooks?.dispose?.();
      } finally {
        await options2.onDispose?.();
      }
    }
  };
}
var init_surface_resources = __esm({
  "src/surface-resources.ts"() {
    "use strict";

    init_dist8();
    init_dist40();
    init_surface_agent_store();
    init_surface_canvas();
    init_surface_conversation_search();
    init_surface_git();
    init_surface_hook();
    init_surface_mcp_writer();
    init_surface_request_context();
  }
});
function cursorRequestIdOf(message) {
  const requestId = message.providerOptions?.cursor?.requestId;
  return message.role === "user" && typeof requestId === "string" ? requestId : "";
}
function createManagedLocalTurnLabeling(client) {
  return input => {
    const {
      ctx,
      requestId,
      conversationId
    } = input;
    let executorRef;
    let modelName;
    let followupScheduled = false;
    const recordFollowup = async (executor, attemptModelName) => {
      if (conversationId === "") {
        return;
      }
      const messages = executor.getMessages();
      if (messages.length === 0) {
        return;
      }
      const replyingToRequestId = await extractPreviousRequestId(ctx, input.blobStore, input.conversationState.turns);
      await client.recordAgentFollowupClassification(new AgentFollowupCategorizationRequest({
        requestId,
        replyingToRequestId: replyingToRequestId ?? "",
        messages: messages.map(message => coreMessageToProto(message)),
        messageRequestIds: messages.map(cursorRequestIdOf),
        conversationId,
        agentMode: MANAGED_LOCAL_AGENT_MODE,
        turnAgentMode: labelingAgentMode(input.conversationState),
        modelName: attemptModelName
      }));
    };
    const recordPostTurn = async (executor, finalState) => {
      const messages = executor.getMessages();
      if (messages.length === 0) {
        return;
      }
      await client.recordAgentPostTurnLabeling(new AgentPostTurnLabelingRequest({
        requestId,
        messages: messages.map(message => coreMessageToProto(message)),
        conversationId,
        agentMode: MANAGED_LOCAL_AGENT_MODE,
        turnAgentMode: labelingAgentMode(finalState),
        modelName
      }));
    };
    const scheduleFollowupOnce = executor => {
      if (followupScheduled) {
        return;
      }
      followupScheduled = true;
      void recordFollowup(executor, modelName).catch(error3 => {
        logger154.warn(ctx, "Managed local follow-up classification failed", {
          requestId,
          error: error3
        });
      });
    };
    const wrapExecutor = executor => {
      executorRef = executor;
      const runWithToolCallEventRecorder = executor.runWithToolCallEventRecorder;
      return {
        appendMessages(messages) {
          executor.appendMessages(messages);
          return this;
        },
        getState: () => executor.getState(),
        getMessages: () => executor.getMessages(),
        clearMessages: () => executor.clearMessages(),
        executeToolStream: (...args) => {
          scheduleFollowupOnce(executor);
          return executor.executeToolStream(...args);
        },
        executeModelStreamOnly: (...args) => {
          scheduleFollowupOnce(executor);
          return executor.executeModelStreamOnly(...args);
        },
        stream: (...args) => {
          scheduleFollowupOnce(executor);
          return executor.stream(...args);
        },
        ...(runWithToolCallEventRecorder === void 0 ? {} : {
          runWithToolCallEventRecorder: runWithToolCallEventRecorder.bind(executor)
        })
      };
    };
    return {
      wrapPromptToolSession: (session, attempt) => {
        modelName = attempt.resolvedModelId;
        return {
          getExecutor: state => wrapExecutor(session.getExecutor(state))
        };
      },
      onRunFinished: (status, finalState) => {
        if (status !== "success" || executorRef === void 0 || conversationId === "") {
          return;
        }
        void recordPostTurn(executorRef, finalState ?? input.conversationState).catch(error3 => {
          logger154.warn(ctx, "Managed local post-turn labeling failed", {
            requestId,
            error: error3
          });
        });
      }
    };
  };
}
var MANAGED_LOCAL_AGENT_MODE, logger154;
var init_managed_local_labeling = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-labeling.js"() {
    "use strict";

    init_dist18();
    init_dist36();
    init_dist();
    init_inference_pb();
    init_labeling_agent_mode();
    MANAGED_LOCAL_AGENT_MODE = "managed-local-agent";
    logger154 = createLogger("@anysphere/agent-host:managed-local-labeling");
  }
});
function createManagedLocalConversationBlobUploader(client) {
  return {
    upload: async (_ctx, batch) => {
      await client.uploadConversationBlobs(new UploadConversationBlobsRequest({
        conversationId: batch.conversationId,
        blobs: batch.blobs.map(blob => new BlobEntry({
          id: toUint8Array(blob.id),
          value: toUint8Array(blob.value)
        })),
        chunkIndex: batch.sequenceNumber
      }), {
        headers: {
          "x-request-id": batch.attemptRequestId
        }
      });
    }
  };
}
var init_managed_local_conversation_blobs = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-conversation-blobs.js"() {
    "use strict";

    init_dist5();
    init_agent_service_pb();
  }
});
function createWebToolCallSignatureLedger(capacity = WEB_TOOL_CALL_SIGNATURE_LEDGER_CAPACITY) {
  const signatures = new Map();
  return {
    record: ({
      toolCallId,
      callSignature
    }) => {
      if (toolCallId.length === 0 || callSignature.length === 0) {
        return;
      }
      signatures.delete(toolCallId);
      signatures.set(toolCallId, callSignature);
      evictOldest2(signatures, capacity);
    },
    lookup: toolCallId => signatures.get(toolCallId)
  };
}
function createWebToolCallSignatureLedgers(options2 = {}) {
  const conversationCapacity = options2.conversationCapacity ?? WEB_TOOL_CALL_SIGNATURE_CONVERSATION_CAPACITY;
  const ledgerCapacity = options2.ledgerCapacity ?? WEB_TOOL_CALL_SIGNATURE_LEDGER_CAPACITY;
  const ledgers = new Map();
  const held = conversationId => {
    const ledger = ledgers.get(conversationId);
    if (ledger !== void 0) {
      ledgers.delete(conversationId);
      ledgers.set(conversationId, ledger);
    }
    return ledger;
  };
  return {
    record: ({
      conversationId,
      ...call
    }) => {
      let ledger = held(conversationId);
      if (ledger === void 0) {
        ledger = createWebToolCallSignatureLedger(ledgerCapacity);
        ledgers.set(conversationId, ledger);
        evictOldest2(ledgers, conversationCapacity);
      }
      ledger.record(call);
    },
    forConversation: conversationId => ({
      lookup: toolCallId => held(conversationId)?.lookup(toolCallId)
    })
  };
}
function evictOldest2(entries, capacity) {
  while (entries.size > capacity) {
    const oldest = entries.keys().next();
    if (oldest.done === true) {
      break;
    }
    entries.delete(oldest.value);
  }
}
var WEB_TOOL_CALL_SIGNATURE_LEDGER_CAPACITY, WEB_TOOL_CALL_SIGNATURE_CONVERSATION_CAPACITY;
var init_ledger = __esm({
  "../agent-host/dist/agentAdapter/shared/ledger.js"() {
    "use strict";

    WEB_TOOL_CALL_SIGNATURE_LEDGER_CAPACITY = 256;
    WEB_TOOL_CALL_SIGNATURE_CONVERSATION_CAPACITY = 128;
  }
});
function createManagedLocalAgentClient(options2) {
  const toolAvailability = options2.hostContinuesGoals === true ? {
    goalTools: true
  } : {};
  const webToolCallSignatures = createWebToolCallSignatureLedgers();
  return new LocalLoopAgentClient({
    createAgentConfig: async input => {
      const built = createManagedLocalAgentConfig(input, options2.agentToolsClient, {
        webToolCallSignatures: webToolCallSignatures.forConversation(input.runOptions.conversationId)
      }, toolAvailability);
      return {
        ...built,
        config: withClientReplaceRe2js({
          ...built.config,
          bindConversationMessageInputs: true
        }, input.runOptions.replaceRe2js, input.ctx)
      };
    },
    createPromptSession: createRunInferencePromptSessionFactory(options2.inferenceClient, options2.agentModule, {
      onSignedToolCall: call => webToolCallSignatures.record(call)
    }),
    getPrivacyMode: () => parseAgentHostPrivacyMode(options2.getPrivacyModeEnum()),
    agentEvents: {
      source: "attempt"
    },
    retryLogging: options2.retryLogging ?? {
      tag: MANAGED_LOCAL_RETRY_IDENTITY.logTag
    },
    reconnectEndpoint: MANAGED_LOCAL_RETRY_IDENTITY.reconnectEndpoint,
    prepareAttemptContext: composeManagedLocalPrepareAttemptContext(options2.attachAttemptContext, options2.metricTags),
    createTurnLabeling: createManagedLocalTurnLabeling(options2.inferenceClient),
    ...(options2.conversationBlobClient === void 0 ? {} : {
      conversationBlobUploader: createManagedLocalConversationBlobUploader(options2.conversationBlobClient)
    })
  });
}
var init_managed_local_agent_client = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-agent-client.js"() {
    "use strict";

    init_local_loop_agent_client();
    init_managed_inference_session();
    init_managed_local_agent_config();
    init_managed_local_labeling();
    init_managed_local_conversation_blobs();
    init_managed_local_prepare_attempt_context();
    init_managed_local_retry_identity();
    init_ledger();
    init_privacy_mode2();
  }
});
function wireChannel(channel) {
  if (channel === void 0) {
    return "unknown";
  }
  return WIRE_CHANNELS.includes(channel) ? channel : "other";
}
function runInferenceAgentModule(build2, channel) {
  return new RunInferenceAgentModule({
    generation: build2.generation,
    source: WIRE_SOURCE[build2.source],
    channel: wireChannel(channel),
    ...(build2.commit !== void 0 && /^[0-9a-f]{40}$/.test(build2.commit) ? {
      commit: build2.commit
    } : {}),
    interfaceRevision: HARNESS_INTERFACE_REVISION,
    promptVersions: [...KNOWN_PROMPT_VERSIONS]
  });
}
function hostModuleChannel(hostServices) {
  return hostServices.spanAttributes?.module_channel;
}
var WIRE_SOURCE, WIRE_CHANNELS, STATICALLY_LINKED_AGENT_MODULE_BUILD;
var init_run_inference_agent_module = __esm({
  "../agent-host/dist/agentAdapter/local/run-inference-agent-module.js"() {
    "use strict";

    init_inference_pb();
    init_api_constants();
    init_managed_local_model();
    WIRE_SOURCE = {
      installed: RunInferenceAgentModuleSource.INSTALLED,
      floor: RunInferenceAgentModuleSource.FLOOR,
      static: RunInferenceAgentModuleSource.STATIC
    };
    WIRE_CHANNELS = ["dogfood", "candidate", "stable", "local", "unknown"];
    STATICALLY_LINKED_AGENT_MODULE_BUILD = {
      generation: "static",
      commit: void 0,
      source: "static"
    };
  }
});
function asOwnMessage(method, message, onForeign) {
  if (message instanceof method.O) {
    return message;
  }
  onForeign();
  return method.O.fromBinary(message.toBinary());
}
function logRunInferenceInvocations(input, log5) {
  return {
    async *[Symbol.asyncIterator]() {
      for await (const message of input) {
        if (message instanceof RunInferenceClientMessage && message.message.case === "invokeModel") {
          log5(`RunInference invocation=${message.message.value.invocationId}`);
        }
        yield message;
      }
    }
  };
}
function wrapBackendTransport(transport, log5, ConnectErrorClass, onForeignResponse = () => {}) {
  const foreignOnce = method => {
    let told = false;
    return () => {
      if (told) {
        return;
      }
      told = true;
      log5(`${method.name}: response decoded by the host's ${method.O.typeName} class; decoded again with this generation's`);
      try {
        onForeignResponse(method.name);
      } catch (error3) {
        log5(`${method.name}: foreign response not counted: ${errorMessage(error3)}`);
      }
    };
  };
  const ownMessages = (method, source) => ({
    async *[Symbol.asyncIterator]() {
      const onForeign = foreignOnce(method);
      for await (const message of source) {
        yield asOwnMessage(method, message, onForeign);
      }
    }
  });
  const remint = error3 => {
    const foreign = readForeignConnectError(error3, ConnectErrorClass);
    if (foreign === void 0) {
      return error3;
    }
    const reminted = new ConnectErrorClass(foreign.rawMessage ?? foreign.message, foreign.code, foreign.metadata, void 0, foreign.cause ?? error3);
    reminted.details = foreign.details;
    return reminted;
  };
  const remintIterable = source => ({
    async *[Symbol.asyncIterator]() {
      try {
        yield* source;
      } catch (error3) {
        throw remint(error3);
      }
    }
  });
  const wrapped = {
    async unary(...args) {
      const method = args[1];
      try {
        const response = await transport.unary(...args);
        return {
          ...response,
          message: asOwnMessage(method, response.message, foreignOnce(method))
        };
      } catch (error3) {
        throw remint(error3);
      }
    },
    async stream(...args) {
      const [service, method] = args;
      if (service.typeName === RUN_INFERENCE.service && method.name === RUN_INFERENCE.method) {
        args[5] = logRunInferenceInvocations(args[5], log5);
      }
      try {
        const response = await transport.stream(...args);
        return {
          ...response,
          message: ownMessages(method, remintIterable(response.message))
        };
      } catch (error3) {
        throw remint(error3);
      }
    }
  };
  return wrapped;
}
function isRawErrorDetail(detail) {
  return typeof detail === "object" && detail !== null && "type" in detail && typeof detail.type === "string" && "value" in detail && detail.value instanceof Uint8Array;
}