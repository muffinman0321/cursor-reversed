function toProtoRunResult(outcome) {
  if (outcome.status === "completed") {
    return new AgentHostSurfaceCloudSubagentRunResult({
      outcome: {
        case: "completed",
        value: new AgentHostSurfaceCloudSubagentCompleted({
          ...(outcome.finalMessage === void 0 ? {} : {
            finalMessage: outcome.finalMessage
          }),
          ...(outcome.toolCallCount === void 0 ? {} : {
            toolCallCount: outcome.toolCallCount
          })
        })
      }
    });
  }
  return new AgentHostSurfaceCloudSubagentRunResult({
    outcome: {
      case: "background",
      value: new AgentHostSurfaceCloudSubagentBackground({
        backgroundReason: outcome.backgroundReason,
        ...(outcome.transcriptPath === void 0 ? {} : {
          transcriptPath: outcome.transcriptPath
        }),
        ...(outcome.finalMessage === void 0 ? {} : {
          finalMessage: outcome.finalMessage
        }),
        ...(outcome.toolCallCount === void 0 ? {} : {
          toolCallCount: outcome.toolCallCount
        })
      })
    }
  });
}
function toHostRunOutcome(result) {
  switch (result.outcome.case) {
    case "completed":
      return {
        status: "completed",
        ...(result.outcome.value.finalMessage === void 0 ? {} : {
          finalMessage: result.outcome.value.finalMessage
        }),
        ...(result.outcome.value.toolCallCount === void 0 ? {} : {
          toolCallCount: result.outcome.value.toolCallCount
        })
      };
    case "background":
      return {
        status: "background",
        backgroundReason: result.outcome.value.backgroundReason,
        ...(result.outcome.value.transcriptPath === void 0 ? {} : {
          transcriptPath: result.outcome.value.transcriptPath
        }),
        ...(result.outcome.value.finalMessage === void 0 ? {} : {
          finalMessage: result.outcome.value.finalMessage
        }),
        ...(result.outcome.value.toolCallCount === void 0 ? {} : {
          toolCallCount: result.outcome.value.toolCallCount
        })
      };
    case "aborted":
      return {
        status: "aborted",
        ...(result.outcome.value.error === void 0 ? {} : {
          error: result.outcome.value.error
        })
      };
    case "failed":
      return {
        status: "error",
        error: result.outcome.value.error
      };
    default:
      return {
        status: "error",
        error: "cloud_subagent run result missing outcome"
      };
  }
}
function toHostCompletedOutcome(result) {
  if (result === void 0) {
    return {
      status: "completed"
    };
  }
  const mapped = toHostRunOutcome(result);
  if (mapped.status === "completed" || mapped.status === "background") {
    return mapped;
  }
  return {
    status: "completed"
  };
}
var init_durable_subagent_invocation_store = __esm({
  "src/durable-subagent-invocation-store.ts"() {
    "use strict";

    init_agent_host_surface_pb();
  }
});
function fixtureCanvasRequest() {
  return new AgentHostSurfaceCanvasRequest({
    args: new CanvasDiagnosticsArgs({
      path: DEBUG_CANVAS_PATH,
      toolCallId: "debug-canvas-fixture"
    })
  });
}
function fixtureMcpWriterRequest() {
  return new AgentHostSurfaceMcpWriterRequest({
    operation: {
      case: "mcpAllowlistPrecheck",
      value: new McpAllowlistPrecheckArgs({
        providerIdentifier: "debug-mcp",
        toolName: "list",
        toolCallId: "debug-mcp-writer-fixture"
      })
    }
  });
}
var DEBUG_CANVAS_PATH;
var init_surface_canvas_mcp_writer_fixtures = __esm({
  "src/surface-canvas-mcp-writer-fixtures.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_canvas_diagnostics_exec_pb();
    init_mcp_allowlist_precheck_exec_pb();
    DEBUG_CANVAS_PATH = "/tmp/debug-canvas/.cursor/projects/ws/canvases/demo.canvas.tsx";
  }
});
function fixtureCloudSubagentRequest() {
  return new AgentHostSurfaceCloudSubagentRequest({
    operation: {
      case: "createOrResume",
      value: new AgentHostSurfaceCloudSubagentCreateOrResume({
        args: new SubagentArgs({
          toolCallId: "debug-cloud-subagent",
          subagentType: "generalPurpose",
          modelId: "headless",
          prompt: "cloud_subagent fixture"
        })
      })
    }
  });
}
function fixtureSavedModelParametersRequest() {
  return new AgentHostSurfaceSavedModelParametersRequest({
    modelId: "headless",
    maxMode: false
  });
}
function fixtureRequiredGlobalCommandsRequest() {
  return new AgentHostSurfaceRequiredGlobalCommandsRequest({
    subagentType: "generalPurpose"
  });
}
var init_surface_cloud_subagent_fixtures = __esm({
  "src/surface-cloud-subagent-fixtures.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_subagent_exec_pb();
  }
});
function fixtureFileChangeNotify() {
  return new AgentHostSurfaceFileChangeNotify({
    path: "/tmp/debug-file-notify.ts",
    after: "export const fileNotify = true;\n",
    toolCallId: "debug-file-notify-fixture"
  });
}
function fixtureHookRequest() {
  return new AgentHostSurfaceHookRequest({
    step: "preToolUse",
    request: new ExecuteHookRequest({
      request: {
        case: "preToolUse",
        value: new PreToolUseRequestQuery({
          toolName: "Read",
          conversationId: "debug-session",
          generationId: "debug-root",
          model: "headless",
          modelId: "headless"
        })
      }
    })
  });
}
function fixtureGitRequest() {
  return new AgentHostSurfaceGitRequest({
    request: {
      case: "gitDiff",
      value: new GetDiffRequest({
        cwd: "/tmp",
        ref: "HEAD"
      })
    }
  });
}
function fixtureConversationSearchRequest() {
  return new AgentHostSurfaceConversationSearchRequest({
    args: new ConversationSearchArgs({
      query: "conversation search",
      toolCallId: "debug-search-fixture"
    })
  });
}
function fixtureRequestContextRequest() {
  return new AgentHostSurfaceRequestContextRequest({
    args: new RequestContextArgs({})
  });
}
function createSurfaceTestHooks(args) {
  return {
    emitAuthRefreshForSession(refreshArgs) {
      return emitAuthRefreshForOwningClient({
        hub: args.hub,
        sessionId: refreshArgs.sessionId,
        persistedOwner: args.resolveOwningClientInstanceId(refreshArgs.sessionId.trim()),
        reason: refreshArgs.reason
      });
    },
    async invokeKind(invokeArgs) {
      const parsed = parseSurfaceCallbackKind(invokeArgs.kind);
      if (parsed === void 0) {
        return {
          denied: true,
          errorCode: SURFACE_CALLBACK_ERROR_UNIMPLEMENTED_KIND,
          errorMessage: `unimplemented surface kind: ${invokeArgs.kind}`
        };
      }
      const owner = args.resolveOwningClientInstanceId(invokeArgs.sessionId.trim());
      const target = args.hub.resolveCallbackTarget({
        sessionId: invokeArgs.sessionId.trim(),
        persistedOwner: owner
      });
      const result = await args.hub.invokeKind({
        kind: parsed,
        sessionId: invokeArgs.sessionId.trim(),
        ...(target === void 0 || target.length === 0 ? {} : {
          targetClientInstanceId: target
        }),
        ...(parsed === "file_change_notify" ? {
          fileChangeNotify: fixtureFileChangeNotify()
        } : {}),
        ...(parsed === "hook" ? {
          hook: fixtureHookRequest()
        } : {}),
        ...(parsed === "git" ? {
          git: fixtureGitRequest()
        } : {}),
        ...(parsed === "conversation_search" ? {
          conversationSearch: fixtureConversationSearchRequest()
        } : {}),
        ...(parsed === "request_context" ? {
          requestContext: fixtureRequestContextRequest()
        } : {}),
        ...(parsed === "cloud_subagent" ? {
          cloudSubagent: fixtureCloudSubagentRequest()
        } : {}),
        ...(parsed === "saved_model_parameters" ? {
          savedModelParameters: fixtureSavedModelParametersRequest()
        } : {}),
        ...(parsed === "required_global_commands" ? {
          requiredGlobalCommands: fixtureRequiredGlobalCommandsRequest()
        } : {}),
        ...(parsed === "canvas" ? {
          canvas: fixtureCanvasRequest()
        } : {}),
        ...(parsed === "mcp_writer" ? {
          mcpWriter: fixtureMcpWriterRequest()
        } : {}),
        ...(parsed === "agent_host_plugins" ? {
          agentHostPlugins: new AgentHostSurfacePluginsRequest({
            operation: {
              case: "snapshot",
              value: new AgentHostPluginsSnapshotArgs()
            }
          })
        } : {})
      });
      if (result.status === "unimplemented") {
        return {
          denied: true,
          errorCode: result.code,
          errorMessage: `unimplemented surface kind: ${parsed}`
        };
      }
      if (result.status === "denied") {
        return {
          denied: true
        };
      }
      if (result.status === "timeout") {
        return {
          denied: true,
          errorCode: result.code,
          errorMessage: "surface callback timed out"
        };
      }
      if (result.status === "aborted") {
        return {
          denied: true,
          errorMessage: "surface callback aborted"
        };
      }
      if (result.result?.case === "error") {
        const code = result.result.value.code;
        const message = result.result.value.message;
        return {
          denied: true,
          ...(code.length === 0 ? {} : {
            errorCode: code
          }),
          ...(message.length === 0 ? {} : {
            errorMessage: message
          })
        };
      }
      return {
        denied: false
      };
    },
    async spawnDemoShell(spawnArgs) {
      if (args.spawnDemoShell === void 0) {
        return {
          accepted: false,
          shellId: "",
          error: "session exec is not bound"
        };
      }
      return await args.spawnDemoShell(spawnArgs);
    },
    async claimDurableSubagentInvocation(claimArgs) {
      if (args.sessionStorage === void 0) {
        return {
          claimKind: "",
          childSessionId: "",
          invocationKind: "",
          error: "invocation store is not bound"
        };
      }
      const claim = await createDaemonDurableSubagentInvocationStore(args.sessionStorage.records).claim({
        parentSessionId: claimArgs.parentSessionId.trim(),
        rootSessionId: claimArgs.rootSessionId.trim(),
        parentToolCallId: claimArgs.parentToolCallId.trim(),
        proposedChildSessionId: claimArgs.proposedChildSessionId.trim()
      });
      return {
        claimKind: claim.kind,
        childSessionId: claim.invocation.childSessionId,
        invocationKind: claim.invocation.kind
      };
    },
    async readDurableSubagentInvocation(readArgs) {
      if (args.sessionStorage === void 0) {
        return {
          found: false,
          childSessionId: "",
          invocationKind: ""
        };
      }
      const record3 = readDaemonDurableSubagentInvocation(args.sessionStorage.records, {
        parentSessionId: readArgs.parentSessionId.trim(),
        rootSessionId: readArgs.rootSessionId.trim(),
        parentToolCallId: readArgs.parentToolCallId.trim()
      });
      if (record3 === void 0) {
        return {
          found: false,
          childSessionId: "",
          invocationKind: ""
        };
      }
      return {
        found: true,
        childSessionId: record3.childSessionId,
        invocationKind: invocationKindName(record3.kind)
      };
    }
  };
}
function invocationKindName(kind) {
  switch (kind) {
    case AgentHostDurableSubagentInvocationKind.CHECKPOINTED:
      return "checkpointed";
    case AgentHostDurableSubagentInvocationKind.COMPLETED:
      return "completed";
    case AgentHostDurableSubagentInvocationKind.STARTED:
      return "started";
    default:
      return "unspecified";
  }
}
function createSurfaceTestHooksService(args) {
  const hooks = createSurfaceTestHooks(args);
  return {
    emitAuthRefresh(req) {
      const result = hooks.emitAuthRefreshForSession({
        sessionId: req.sessionId,
        reason: req.reason.length > 0 ? req.reason : void 0
      });
      return new DebugEmitAgentHostSurfaceAuthRefreshResponse({
        delivered: result.delivered
      });
    },
    async invokeKind(req) {
      const result = await hooks.invokeKind({
        sessionId: req.sessionId,
        kind: req.kind
      });
      return new DebugInvokeAgentHostSurfaceKindResponse({
        denied: result.denied,
        ...(result.errorCode === void 0 ? {} : {
          errorCode: result.errorCode
        }),
        ...(result.errorMessage === void 0 ? {} : {
          errorMessage: result.errorMessage
        })
      });
    },
    async claimDurableSubagentInvocation(req) {
      const result = await hooks.claimDurableSubagentInvocation({
        parentSessionId: req.parentSessionId,
        rootSessionId: req.rootSessionId,
        parentToolCallId: req.parentToolCallId,
        proposedChildSessionId: req.proposedChildSessionId
      });
      return new DebugClaimDurableSubagentInvocationResponse({
        claimKind: result.claimKind,
        childSessionId: result.childSessionId,
        invocationKind: result.invocationKind,
        ...(result.error === void 0 ? {} : {
          error: result.error
        })
      });
    },
    async readDurableSubagentInvocation(req) {
      const result = await hooks.readDurableSubagentInvocation({
        parentSessionId: req.parentSessionId,
        rootSessionId: req.rootSessionId,
        parentToolCallId: req.parentToolCallId
      });
      return new DebugReadDurableSubagentInvocationResponse({
        found: result.found,
        childSessionId: result.childSessionId,
        invocationKind: result.invocationKind
      });
    }
  };
}
function createDebugShellHooksService(args) {
  return {
    async spawnDemoShell(req) {
      const result = await args.spawnDemoShell({
        sessionId: req.sessionId,
        ...(req.command.trim().length === 0 ? {} : {
          command: req.command
        })
      });
      return new DebugSpawnDemoShellResponse({
        accepted: result.accepted,
        shellId: result.shellId,
        ...(result.error === void 0 ? {} : {
          error: result.error
        })
      });
    }
  };
}
function parseSurfaceCallbackKind(value) {
  const normalized = value.trim();
  for (const kind of RESERVED_SURFACE_CALLBACK_KINDS) {
    if (kind === normalized) {
      return kind;
    }
  }
  return void 0;
}
function owningClientInstanceIdFromHost(host, sessionId) {
  if (!("owningClientInstanceId" in host) || typeof host.owningClientInstanceId !== "function") {
    return void 0;
  }
  const owner = host.owningClientInstanceId(sessionId);
  return typeof owner === "string" && owner.length > 0 ? owner : void 0;
}
var DebugEmitAgentHostSurfaceAuthRefreshRequest, DebugEmitAgentHostSurfaceAuthRefreshResponse, DebugInvokeAgentHostSurfaceKindRequest, DebugInvokeAgentHostSurfaceKindResponse, DebugSpawnDemoShellRequest, DebugSpawnDemoShellResponse, DebugClaimDurableSubagentInvocationRequest, DebugClaimDurableSubagentInvocationResponse, DebugReadDurableSubagentInvocationRequest, DebugReadDurableSubagentInvocationResponse, AgentHostSurfaceTestHooksService, AgentHostDebugShellHooksService;
var init_surface_test_hooks = __esm({
  "src/surface-test-hooks.ts"() {
    "use strict";

    init_agent_host_plugins_pb();
    init_agent_host_surface_pb();
    init_conversation_search_exec_pb();
    init_exec_pb();
    init_hooks_pb();
    init_request_context_exec_pb();
    init_utils_pb2();
    init_esm2();
    init_durable_subagent_invocation_store();
    init_product_auth_refresh();
    init_surface_canvas_mcp_writer_fixtures();
    init_surface_channel_hub();
    init_surface_cloud_subagent_fixtures();
    DebugEmitAgentHostSurfaceAuthRefreshRequest = proto3.makeMessageType("agent.v1.DebugEmitAgentHostSurfaceAuthRefreshRequest", () => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    DebugEmitAgentHostSurfaceAuthRefreshResponse = proto3.makeMessageType("agent.v1.DebugEmitAgentHostSurfaceAuthRefreshResponse", () => [{
      no: 1,
      name: "delivered",
      kind: "scalar",
      T: ScalarType.BOOL
    }]);
    DebugInvokeAgentHostSurfaceKindRequest = proto3.makeMessageType("agent.v1.DebugInvokeAgentHostSurfaceKindRequest", () => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    DebugInvokeAgentHostSurfaceKindResponse = proto3.makeMessageType("agent.v1.DebugInvokeAgentHostSurfaceKindResponse", () => [{
      no: 1,
      name: "denied",
      kind: "scalar",
      T: ScalarType.BOOL
    }, {
      no: 2,
      name: "error_code",
      kind: "scalar",
      T: ScalarType.STRING,
      opt: true
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: ScalarType.STRING,
      opt: true
    }]);
    DebugSpawnDemoShellRequest = proto3.makeMessageType("agent.v1.DebugSpawnDemoShellRequest", () => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "command",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    DebugSpawnDemoShellResponse = proto3.makeMessageType("agent.v1.DebugSpawnDemoShellResponse", () => [{
      no: 1,
      name: "accepted",
      kind: "scalar",
      T: ScalarType.BOOL
    }, {
      no: 2,
      name: "shell_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 3,
      name: "error",
      kind: "scalar",
      T: ScalarType.STRING,
      opt: true
    }]);
    DebugClaimDurableSubagentInvocationRequest = proto3.makeMessageType("agent.v1.DebugClaimDurableSubagentInvocationRequest", () => [{
      no: 1,
      name: "parent_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "root_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 3,
      name: "parent_tool_call_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 4,
      name: "proposed_child_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    DebugClaimDurableSubagentInvocationResponse = proto3.makeMessageType("agent.v1.DebugClaimDurableSubagentInvocationResponse", () => [{
      no: 1,
      name: "claim_kind",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "child_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 3,
      name: "invocation_kind",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 4,
      name: "error",
      kind: "scalar",
      T: ScalarType.STRING,
      opt: true
    }]);
    DebugReadDurableSubagentInvocationRequest = proto3.makeMessageType("agent.v1.DebugReadDurableSubagentInvocationRequest", () => [{
      no: 1,
      name: "parent_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 2,
      name: "root_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 3,
      name: "parent_tool_call_id",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    DebugReadDurableSubagentInvocationResponse = proto3.makeMessageType("agent.v1.DebugReadDurableSubagentInvocationResponse", () => [{
      no: 1,
      name: "found",
      kind: "scalar",
      T: ScalarType.BOOL
    }, {
      no: 2,
      name: "child_session_id",
      kind: "scalar",
      T: ScalarType.STRING
    }, {
      no: 3,
      name: "invocation_kind",
      kind: "scalar",
      T: ScalarType.STRING
    }]);
    AgentHostSurfaceTestHooksService = {
      typeName: "agent.v1.AgentHostSurfaceTestHooks",
      methods: {
        emitAuthRefresh: {
          name: "EmitAuthRefresh",
          I: DebugEmitAgentHostSurfaceAuthRefreshRequest,
          O: DebugEmitAgentHostSurfaceAuthRefreshResponse,
          kind: MethodKind.Unary
        },
        invokeKind: {
          name: "InvokeKind",
          I: DebugInvokeAgentHostSurfaceKindRequest,
          O: DebugInvokeAgentHostSurfaceKindResponse,
          kind: MethodKind.Unary
        },
        claimDurableSubagentInvocation: {
          name: "ClaimDurableSubagentInvocation",
          I: DebugClaimDurableSubagentInvocationRequest,
          O: DebugClaimDurableSubagentInvocationResponse,
          kind: MethodKind.Unary
        },
        readDurableSubagentInvocation: {
          name: "ReadDurableSubagentInvocation",
          I: DebugReadDurableSubagentInvocationRequest,
          O: DebugReadDurableSubagentInvocationResponse,
          kind: MethodKind.Unary
        }
      }
    };
    AgentHostDebugShellHooksService = {
      typeName: "agent.v1.AgentHostDebugShellHooks",
      methods: {
        spawnDemoShell: {
          name: "SpawnDemoShell",
          I: DebugSpawnDemoShellRequest,
          O: DebugSpawnDemoShellResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
function createAgentHostService(host, sessionStorage, daemon, auth2) {
  const defaults2 = defaultDaemonInfoFields();
  const listenAddress = daemon?.listenAddress ?? "";
  const localLoopEnabled = daemon?.localLoopEnabled === true;
  const processPid = daemon?.processPid ?? process.pid;
  const daemonVersion = daemon?.daemonVersion ?? defaults2.daemonVersion;
  const apiSchemaRevision = daemon?.apiSchemaRevision ?? defaults2.apiSchemaRevision;
  const buildIdentity = daemon?.buildIdentity ?? defaults2.buildIdentity;
  const capabilities = daemon?.capabilities ?? defaults2.capabilities;
  const daemonAuth = auth2 ?? createStandaloneDaemonAuthHandle();
  const surfaceHub = daemon?.surfaceHub ?? new SurfaceChannelHub();
  const resolveOwningClientInstanceId = daemon?.resolveOwningClientInstanceId ?? (sessionId => owningClientInstanceIdFromHost(host, sessionId));
  return {
    createSession: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      await host.createSession(ctx, toCreateSessionRequest(req));
      return toCreateSessionResponse();
    }),
    forkSession: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toForkSessionResponse(await host.forkSession(ctx, toForkSessionRequest(req)))),
    listSessions: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toListSessionsResponse(await host.listSessions(ctx, toListSessionsRequest(req)))),
    watchSessions: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.watchSessions(ctx, toWatchSessionsRequest(req)), toWatchSessionsEvent),
    listWorkspaces: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toListWorkspacesResponse(await host.listWorkspaces(ctx, toListWorkspacesRequest(req)))),
    listSkills: (_req, handlerCtx) => unaryRpc(handlerCtx, async () => {
      throw new ConnectError("ListSkills is not supported on this host", Code.Unimplemented);
    }),
    hasSession: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      const request3 = toHasSessionRequest(req);
      const hosted = host.hasHostedSession?.(request3.sessionId) === true || (typeof host.hasSession === "function" ? (await host.hasSession(ctx, request3)).exists : false);
      return new HasAgentHostSessionResponse({
        exists: hosted || sessionStorage?.hasDurableSession(request3.sessionId) === true
      });
    }),
    listModels: (req, handlerCtx) => unaryRpc(handlerCtx, async () => toListModelsResponse(await requireModels(daemon, "ListModels").list({
      refresh: req.refresh
    }))),
    resolveModel: (req, handlerCtx) => unaryRpc(handlerCtx, async () => toResolveModelResponse(runnableAgentModels((await requireModels(daemon, "ResolveModel").list()).models), req)),
    sendMessage: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toSendMessageResponse(await host.sendMessage(ctx, toSendMessageRequest(req)))),
    sendAction: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toSendActionResponse(await host.sendAction(ctx, toSendActionRequest(req)))),
    deleteSession: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      const request3 = toDeleteSessionRequest(req);
      await host.deleteSession(ctx, request3);
      daemon?.shellOutput?.abortAll({
        sessionId: request3.sessionId,
        reason: "session_deleted"
      });
      daemon?.shellOutput?.clearSession(request3.sessionId);
      return toDeleteSessionResponse();
    }),
    interruptTurn: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toInterruptTurnResponse(await host.interruptTurn(ctx, toInterruptTurnRequest(req)))),
    cancelQueuedTurn: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toCancelQueuedTurnResponse(await host.cancelQueuedTurn(ctx, toCancelQueuedTurnRequest(req)))),
    reorderQueuedTurns: async () => {
      throw new ConnectError("reorderQueuedTurns is not supported on this host", Code.Unimplemented);
    },
    editQueuedTurn: async () => {
      throw new ConnectError("editQueuedTurn is not supported on this host", Code.Unimplemented);
    },
    respondToInteraction: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => toRespondToInteractionResponse(await host.respondToInteraction(ctx, toRespondToInteractionRequest(req)))),
    watchSessionInteractions: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.watchSessionInteractions(ctx, toWatchInteractionsRequest(req)), toWatchInteractionsEvent),
    watchSessionBackgroundWork: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.watchSessionBackgroundWork(ctx, toWatchBackgroundWorkRequest(req)), toWatchBackgroundWorkEvent),
    watchSessionTurnLifecycle: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.watchSessionTurnLifecycle(ctx, toWatchTurnLifecycleRequest(req)), toWatchTurnLifecycleEvent),
    watchTurns: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.watchTurns(ctx, toWatchTurnsRequest(req)), toWatchTurnsEvent),
    abortBackgroundWork: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      const request3 = toAbortBackgroundWorkRequest(req);
      const canonicalWorkId = daemon?.shellOutput?.resolve({
        sessionId: request3.sessionId,
        shellId: request3.workId
      })?.shellId ?? request3.workId;
      const ref = {
        sessionId: request3.sessionId,
        shellId: canonicalWorkId
      };
      daemon?.shellOutput?.markAborting(ref);
      try {
        const response = await host.abortBackgroundWork(ctx, {
          ...request3,
          workId: canonicalWorkId
        });
        if (response.aborted) {
          daemon?.shellOutput?.abort({
            ...ref,
            reason: "abort_background_work"
          });
        }
        return toAbortBackgroundWorkResponse(response);
      } finally {
        daemon?.shellOutput?.clearAborting(ref);
      }
    }),
    abortAllBackgroundWork: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      const request3 = toAbortAllBackgroundWorkRequest(req);
      const filter3 = toShellAbortFilter(request3.kind, request3.state, request3.ownerId);
      const marked = daemon?.shellOutput?.markAbortingMatching(request3.sessionId, filter3) ?? 0;
      try {
        const response = await host.abortAllBackgroundWork(ctx, request3);
        if (marked > 0 && response.abortedCount > 0) {
          daemon?.shellOutput?.abortMarkedMatching({
            sessionId: request3.sessionId,
            reason: "abort_all_background_work",
            filter: filter3
          });
        }
        return toAbortAllBackgroundWorkResponse(response);
      } finally {
        daemon?.shellOutput?.clearAbortingMatching(request3.sessionId, filter3);
      }
    }),
    watchAgentHostSessionShellOutput: (req, handlerCtx) => streamRpc(handlerCtx, ctx => {
      const registry2 = daemon?.shellOutput;
      if (registry2 === void 0) {
        throw new ConnectError("shell output is not available", Code.FailedPrecondition);
      }
      return registry2.watch(ctx, toWatchShellOutputRequest(req));
    }, toWatchShellOutputEvent),
    writeAgentHostSessionShellInput: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      const registry2 = daemon?.shellOutput;
      if (registry2 === void 0) {
        throw new ConnectError("shell output is not available", Code.FailedPrecondition);
      }
      return toWriteShellInputResponse(await registry2.write(ctx, toWriteShellInputRequest(req)));
    }),
    attachSession: (req, handlerCtx) => {
      const sessionId = req.sessionId.trim();
      const attachClientInstanceId = req.clientInstanceId.trim();
      return streamRpc(handlerCtx, async function* attachWithEphemeralRoute(ctx) {
        const attachGeneration = sessionId.length > 0 && attachClientInstanceId.length > 0 ? surfaceHub.setAttachRoute({
          sessionId,
          clientInstanceId: attachClientInstanceId
        }) : 0;
        try {
          for await (const event of host.attachSession(ctx, toAttachSessionRequest(req))) {
            emitAuthRefreshFromSessionEvent({
              hub: surfaceHub,
              sessionId,
              persistedOwner: resolveOwningClientInstanceId(sessionId),
              event
            });
            yield event;
          }
        } finally {
          if (attachGeneration !== 0) {
            surfaceHub.clearAttachRoute(sessionId, attachGeneration);
          }
        }
      }, toSessionEvent);
    },
    getSessionBlobs: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => new GetAgentHostSessionBlobsResponse(await host.getSessionBlobs(ctx, toGetSessionBlobsRequest(req)))),
    readFile: (req, handlerCtx) => streamRpc(handlerCtx, ctx => host.readFile(ctx, toReadFileRequest(req)), toReadFileResponse),
    getDaemonInfo: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      assertDaemonHandshake({
        expectedApiSchemaRevision: req.expectedApiSchemaRevision,
        desiredLocalLoopEnabled: req.desiredLocalLoopEnabled,
        allowNewerSchema: req.allowNewerSchema,
        daemonApiSchemaRevision: apiSchemaRevision,
        localLoopEnabled
      });
      return new GetAgentHostDaemonInfoResponse({
        daemonVersion,
        apiSchemaRevision,
        localLoopEnabled,
        listenAddress,
        processPid,
        runningSessionCount: await resolveRunningSessionCount(host, ctx),
        buildIdentity,
        capabilities: [...capabilities]
      });
    }),
    shutdownDaemon: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      assertShutdownDaemonIdle(req.onlyIfIdle, await resolveRunningSessionCount(host, ctx));
      daemon?.scheduleShutdown?.(req.reason);
      return new ShutdownAgentHostDaemonResponse({
        shutdownScheduled: true
      });
    }),
    updateDaemonAuth: (req, handlerCtx) => unaryRpc(handlerCtx, async () => {
      const result = daemonAuth.store.apply({
        accessToken: req.accessToken,
        issuedAtMs: req.issuedAtMs,
        expiresAtMs: req.expiresAtMs,
        clientInstanceId: req.clientInstanceId,
        signedOut: req.signedOut
      });
      const installed = result.accepted ? await daemonAuth.applyToCredentials() : void 0;
      return new UpdateAgentHostDaemonAuthResponse({
        accepted: result.accepted,
        ...(result.accepted ? {} : {
          rejectionReason: result.rejectionReason
        }),
        privacyMode: installed?.accessToken === req.accessToken ? installed.privacyMode : void 0
      });
    }),
    setSessionTitle: (req, handlerCtx) => unaryRpc(handlerCtx, async ctx => {
      if (host.setSessionTitle === void 0) {
        throw new ConnectError("setSessionTitle is not supported on this host", Code.Unimplemented);
      }
      await host.setSessionTitle(ctx, {
        sessionId: req.sessionId,
        ...(req.title !== void 0 ? {
          title: req.title
        } : {})
      });
      return new SetAgentHostSessionTitleResponse();
    }),
    pauseGoal: (req, handlerCtx) => unaryRpc(handlerCtx, async () => new PauseAgentHostGoalResponse({
      paused: (await host.pauseGoal?.(req.sessionId)) === true
    })),
    resumeGoal: (req, handlerCtx) => unaryRpc(handlerCtx, async () => new ResumeAgentHostGoalResponse({
      resumed: (await host.resumeGoal?.(req.sessionId)) === true
    })),
    openAgentHostSurfaceChannel: (req, handlerCtx) => streamRpc(handlerCtx, ctx => surfaceHub.openChannel({
      clientInstanceId: req.clientInstanceId,
      workspacePaths: req.workspacePaths
    }, ctx.signal), toSurfaceChannelEvent),
    respondAgentHostSurfaceCallback: (req, handlerCtx) => unaryRpc(handlerCtx, async () => {
      const accepted = surfaceHub.respond({
        callbackId: req.callbackId,
        result: req.result,
        clientInstanceId: req.clientInstanceId ?? ""
      }).accepted;
      return new RespondAgentHostSurfaceCallbackResponse({
        accepted
      });
    }),
    pushAgentHostSessionPermissions: (req, handlerCtx) => unaryRpc(handlerCtx, async () => {
      const sessionId = req.sessionId.trim();
      const clientInstanceId = req.clientInstanceId.trim();
      if (sessionId.length === 0 || clientInstanceId.length === 0) {
        return new PushAgentHostSessionPermissionsResponse({
          accepted: false
        });
      }
      const owner = resolveOwningClientInstanceId(sessionId);
      const ownerMatched = owner !== void 0 && owner === clientInstanceId;
      if (!ownerMatched) {
        return new PushAgentHostSessionPermissionsResponse({
          accepted: false
        });
      }
      const applier = daemon?.applySessionPermissions;
      if (applier === void 0) {
        return new PushAgentHostSessionPermissionsResponse({
          accepted: false
        });
      }
      return new PushAgentHostSessionPermissionsResponse({
        accepted: applier(sessionId, req.permissions) !== false
      });
    })
  };
}
function toAbortFilterKind(kind) {
  if (kind === AgentHostBackgroundWorkKind.SHELL) {
    return "shell";
  }
  if (kind === AgentHostBackgroundWorkKind.SUBAGENT) {
    return "subagent";
  }
  return void 0;
}
function toAbortFilterState(state) {
  if (state === AgentHostBackgroundWorkState.RUNNING) {
    return "running";
  }
  if (state === AgentHostBackgroundWorkState.QUEUED) {
    return "queued";
  }
  return void 0;
}
function toShellAbortFilter(kind, state, ownerId) {
  const mappedKind = toAbortFilterKind(kind);
  const mappedState = toAbortFilterState(state);
  const mappedOwner = ownerId !== void 0 && ownerId.length > 0 ? ownerId : void 0;
  return {
    kind: mappedKind,
    state: mappedState,
    ownerId: mappedOwner,
    backgroundOnly: true
  };
}
function requireModels(daemon, rpc) {
  if (daemon?.models === void 0) {
    throw new ConnectError(`${rpc} is not supported on this host`, Code.Unimplemented);
  }
  return daemon.models;
}
var init_service = __esm({
  "src/service.ts"() {
    "use strict";

    init_agent_host_pb();
    init_agent_host_surface_pb();
    init_esm3();
    init_daemon_auth();
    init_daemon_info();
    init_map_request();
    init_map_response();
    init_map_models();
    init_model_resolution();
    init_product_auth_refresh();
    init_rpc();
    init_surface_channel_hub();
    init_surface_test_hooks();
  }
});