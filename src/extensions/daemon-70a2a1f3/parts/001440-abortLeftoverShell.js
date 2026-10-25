function abortLeftoverShell(args) {
  if (args.handedOffToBackground) {
    return;
  }
  if (isAdoptedLeftover(args)) {
    return;
  }
  if (args.toolCallId !== void 0 && args.toolCallId.length > 0) {
    args.registry.abortMatchingToolCall({
      sessionId: args.sessionId,
      toolCallId: args.toolCallId,
      reason: args.reason
    });
    return;
  }
  const leftover = args.registry.snapshot({
    sessionId: args.sessionId,
    shellId: args.shellId
  });
  if (leftover === void 0 || leftover.state === "exited" || leftover.state === "aborted") {
    return;
  }
  args.registry.abort({
    sessionId: args.sessionId,
    shellId: args.shellId,
    reason: args.reason
  });
}
function spawnFailureDetail(result) {
  if (result.case === "error") {
    return result.value?.error ?? "spawn failed";
  }
  if (result.case === "sandboxUnsupported") {
    return result.value?.reason ?? "sandbox unsupported";
  }
  if (result.case === "permissionDenied") {
    return "permission denied";
  }
  if (result.case === "rejected") {
    return "rejected";
  }
  return "spawn failed";
}
function wrapForceBackgroundShell(inner, sessionId, registry2) {
  return {
    async execute(ctx, args, options2) {
      const result = await inner.execute(ctx, args, options2);
      if (result.status === ForceBackgroundShellStatus.ACCEPTED) {
        adoptForceBackgroundedShell({
          registry: registry2,
          sessionId,
          toolCallId: args.toolCallId,
          result
        });
      }
      return result;
    }
  };
}
function adoptForceBackgroundedShell(args) {
  const adoptedId = adoptedShellIdFromForceResult(args.result) ?? (args.toolCallId.length > 0 ? args.registry.findFactoryShellId({
    sessionId: args.sessionId,
    toolCallId: args.toolCallId
  }) : void 0);
  if (adoptedId === void 0) {
    args.registry.markAdopted({
      sessionId: args.sessionId,
      shellId: args.toolCallId
    });
    args.registry.setState({
      sessionId: args.sessionId,
      shellId: args.toolCallId,
      state: "running"
    });
    return;
  }
  args.registry.rekey({
    sessionId: args.sessionId,
    fromId: args.toolCallId,
    toId: adoptedId
  });
  const success = args.result.shellResult?.result.case === "success" ? args.result.shellResult.result.value : void 0;
  args.registry.upsert({
    sessionId: args.sessionId,
    shellId: adoptedId,
    command: success?.command,
    cwd: success?.workingDirectory,
    toolCallId: args.toolCallId.length > 0 ? args.toolCallId : void 0,
    state: "running",
    background: true,
    adopted: true
  });
}
function adoptedShellIdFromForceResult(result) {
  const payload = result.shellResult?.result;
  if (payload?.case !== "success") {
    return void 0;
  }
  const shellId = payload.value.shellId;
  if (shellId === void 0 || shellId === 0) {
    return void 0;
  }
  return String(shellId);
}
function isAdoptedLeftover(args) {
  if (args.registry.resolve({
    sessionId: args.sessionId,
    shellId: args.shellId
  })?.adopted === true) {
    return true;
  }
  if (args.toolCallId === void 0 || args.toolCallId.length === 0 || args.toolCallId === args.shellId) {
    return false;
  }
  return args.registry.resolve({
    sessionId: args.sessionId,
    shellId: args.toolCallId
  })?.adopted === true;
}
var UTF8;
var init_session_shell_output_resources = __esm({
  "src/session-shell-output-resources.ts"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist30();
    init_background_shell_exec_pb();
    init_shell_exec_pb();
    init_esm3();
    UTF8 = new TextEncoder();
  }
});
function createSurfaceAgentStoreConflictNoticeExecutor(options2) {
  return {
    async execute(ctx, args) {
      const request3 = conflictNoticeRequestToProto(args);
      const hopped = await hopAgentStore(options2, request3, ctx.signal);
      if (hopped === void 0 || hopped.status === "denied") {
        return deniedConflictNotice(args);
      }
      if (hopped.status !== "accepted" || hopped.result?.case !== "agentHostAgentStore") {
        return {
          kind: "failed",
          error: `agent_store hop ${hopped.status}`
        };
      }
      const payload = hopped.result.value.result;
      if (payload.case !== "conflictNotice") {
        return {
          kind: "failed",
          error: "agent_store hop returned a wrong arm"
        };
      }
      return protoConflictNoticeToTs(payload.value, args);
    }
  };
}
async function hopAgentStoreExtraEnv(options2, args, signal) {
  const hopped = await hopAgentStore(options2, {
    operation: {
      case: "extraEnv",
      value: new AgentHostAgentStoreExtraEnvArgs({
        sessionId: options2.sessionId,
        ...(args.conversationId === void 0 ? {} : {
          conversationId: args.conversationId
        })
      })
    }
  }, signal);
  if (hopped?.status === "accepted" && hopped.result?.case === "agentHostAgentStore" && hopped.result.value.result.case === "extraEnv") {
    return {
      ...hopped.result.value.result.value.env
    };
  }
  return void 0;
}
async function hopAgentStoreSkillRoots(options2, signal) {
  const hopped = await hopAgentStore(options2, {
    operation: {
      case: "skillRoots",
      value: new AgentHostAgentStoreSkillRootsArgs()
    }
  }, signal);
  if (hopped?.status === "accepted" && hopped.result?.case === "agentHostAgentStore" && hopped.result.value.result.case === "skillRoots") {
    return hopped.result.value.result.value;
  }
  return new AgentHostAgentStoreSkillRootsResult({
    skillDirs: [],
    userHomeDirectory: ""
  });
}
async function hopAgentStore(options2, request3, signal) {
  const target = options2.hub.resolveHopTarget({
    sessionId: options2.sessionId,
    persistedOwner: options2.resolveOwner(options2.sessionId),
    kind: "agent_host_agent_store"
  });
  if (target === void 0) {
    return void 0;
  }
  return options2.hub.invokeKind({
    kind: "agent_host_agent_store",
    sessionId: options2.sessionId,
    targetClientInstanceId: target,
    ...(signal === void 0 ? {} : {
      signal
    }),
    agentHostAgentStore: new AgentHostSurfaceAgentStoreRequest(request3)
  });
}
function deniedConflictNotice(args) {
  if (args.op === "ack") {
    return {
      kind: "acked",
      count: 0
    };
  }
  if (args.op === "release") {
    return {
      kind: "released",
      count: 0
    };
  }
  if (args.op === "noteDeferredEagerWrittenPaths") {
    return {
      kind: "noted",
      count: 0
    };
  }
  return {
    kind: "not-applicable"
  };
}
function conflictNoticeRequestToProto(args) {
  switch (args.op) {
    case "syncAndPeek":
      return {
        operation: {
          case: "conflictNoticeSyncAndPeek",
          value: new AgentHostAgentStoreConflictNoticeSyncAndPeekArgs({
            ...(args.conversationId === void 0 ? {} : {
              conversationId: args.conversationId
            }),
            writtenPaths: [...(args.writtenPaths ?? [])],
            ...(args.timeoutMs === void 0 ? {} : {
              timeoutMs: args.timeoutMs
            }),
            ...(args.eager === void 0 ? {} : {
              eager: args.eager
            })
          })
        }
      };
    case "peek":
      return {
        operation: {
          case: "conflictNoticePeek",
          value: new AgentHostAgentStoreConflictNoticePeekArgs({
            ...(args.conversationId === void 0 ? {} : {
              conversationId: args.conversationId
            })
          })
        }
      };
    case "ack":
      return {
        operation: {
          case: "conflictNoticeAck",
          value: new AgentHostAgentStoreConflictNoticeAckArgs({
            eventIds: [...args.eventIds],
            ...(args.conversationId === void 0 ? {} : {
              conversationId: args.conversationId
            })
          })
        }
      };
    case "release":
      return {
        operation: {
          case: "conflictNoticeRelease",
          value: new AgentHostAgentStoreConflictNoticeReleaseArgs({
            eventIds: [...args.eventIds],
            ...(args.conversationId === void 0 ? {} : {
              conversationId: args.conversationId
            })
          })
        }
      };
    default:
      return {
        operation: {
          case: "conflictNoticeNoteDeferred",
          value: new AgentHostAgentStoreConflictNoticeNoteDeferredArgs({
            ...(args.conversationId === void 0 ? {} : {
              conversationId: args.conversationId
            }),
            writtenPaths: [...args.writtenPaths]
          })
        }
      };
  }
}
function protoConflictNoticeToTs(result, args) {
  switch (result.result.case) {
    case "completed":
      return {
        kind: "completed",
        events: result.result.value.events.map(protoEventToTs),
        ...(result.result.value.reminder === void 0 ? {} : {
          reminder: result.result.value.reminder
        }),
        ...(result.result.value.gap === void 0 ? {} : {
          gap: result.result.value.gap
        })
      };
    case "notApplicable":
      return {
        kind: "not-applicable"
      };
    case "mountPassive":
      return {
        kind: "mount-passive"
      };
    case "timedOut":
      return {
        kind: "timed-out",
        events: result.result.value.events.map(protoEventToTs),
        ...(result.result.value.reminder === void 0 ? {} : {
          reminder: result.result.value.reminder
        })
      };
    case "failed":
      return {
        kind: "failed",
        error: result.result.value.error
      };
    case "acked":
      return {
        kind: "acked",
        count: result.result.value.count
      };
    case "released":
      return {
        kind: "released",
        count: result.result.value.count
      };
    case "noted":
      return {
        kind: "noted",
        count: result.result.value.count
      };
    default:
      return deniedConflictNotice(args);
  }
}
function protoEventToTs(event) {
  return {
    v: event.v,
    eventId: event.eventId,
    journalEpoch: event.journalEpoch,
    seq: Number(event.seq),
    tsMs: Number(event.tsMs),
    kind: event.kind,
    ...(event.storeId === void 0 ? {} : {
      storeId: event.storeId
    }),
    ...(event.originalRelPath === void 0 ? {} : {
      originalRelPath: event.originalRelPath
    }),
    ...(event.conflictRelPath === void 0 ? {} : {
      conflictRelPath: event.conflictRelPath
    }),
    ...(event.originalAbsPath === void 0 ? {} : {
      originalAbsPath: event.originalAbsPath
    }),
    ...(event.conflictAbsPath === void 0 ? {} : {
      conflictAbsPath: event.conflictAbsPath
    }),
    ...(event.preservedBytes === void 0 ? {} : {
      preservedBytes: Number(event.preservedBytes)
    }),
    ...(event.scopeKind === void 0 ? {} : {
      scopeKind: event.scopeKind
    }),
    ...(event.limitBytes === void 0 ? {} : {
      limitBytes: Number(event.limitBytes)
    }),
    ...(event.usageBytes === void 0 ? {} : {
      usageBytes: Number(event.usageBytes)
    }),
    ...(event.source === "local_sync" ? {
      source: "local_sync"
    } : {}),
    ...(event.remoteOnly === void 0 ? {} : {
      remoteOnly: event.remoteOnly
    })
  };
}
var init_surface_agent_store = __esm({
  "src/agent-store/surface-agent-store.ts"() {
    "use strict";

    init_agent_host_agent_store_pb();
    init_agent_host_surface_pb();
  }
});
function mergeExtraEnv(sessionEnv, conversationEnv) {
  const merged = {
    ...(sessionEnv ?? {}),
    ...(conversationEnv ?? {})
  };
  return Object.keys(merged).length > 0 ? merged : void 0;
}
function createStitchedAgentStoreSession(options2, deps = defaultStitchedAgentStoreDeps()) {
  let sessionExtraEnv;
  let sessionHopGeneration = 0;
  let skillsContext = NO_AGENT_STORE_SKILLS;
  let skillsHopGeneration = 0;
  const conversationExtraEnv = new Map();
  const conversationHopGeneration = new Map();
  const startSessionExtraEnvHop = () => {
    const generation = ++sessionHopGeneration;
    void deps.hopExtraEnv(options2, {}).then(env => {
      if (generation !== sessionHopGeneration) {
        return;
      }
      if (env === void 0) {
        return;
      }
      sessionExtraEnv = env;
    });
  };
  const startConversationExtraEnvHop = conversationId => {
    const generation = (conversationHopGeneration.get(conversationId) ?? 0) + 1;
    conversationHopGeneration.set(conversationId, generation);
    void deps.hopExtraEnv(options2, {
      conversationId
    }).then(env => {
      if (generation !== conversationHopGeneration.get(conversationId)) {
        return;
      }
      if (env === void 0) {
        return;
      }
      conversationExtraEnv.set(conversationId, env);
    });
  };
  const refreshSkills = () => {
    const generation = ++skillsHopGeneration;
    void deps.hopSkillRoots(options2).then(result => {
      if (generation !== skillsHopGeneration) {
        return;
      }
      skillsContext = {
        agentStoreSkillsDirs: [...result.skillDirs],
        userHomeDirectory: result.userHomeDirectory
      };
    });
  };
  const refresh = () => {
    startSessionExtraEnvHop();
    refreshSkills();
  };
  refresh();
  return {
    extraEnvProvider: (_ctx, args) => {
      const conversationId = args.conversationId?.trim();
      if (conversationId !== void 0 && conversationId.length > 0) {
        startConversationExtraEnvHop(conversationId);
        return mergeExtraEnv(sessionExtraEnv, conversationExtraEnv.get(conversationId));
      }
      return sessionExtraEnv;
    },
    getAgentStoreSkillsContext: () => skillsContext,
    refresh
  };
}
var defaultStitchedAgentStoreDeps;
var init_stitch_agent_store = __esm({
  "src/agent-store/stitch-agent-store.ts"() {
    "use strict";

    init_dist30();
    init_capabilities2();
    init_surface_agent_store();
    registerImplementedDaemonCapability(DAEMON_CAPABILITY_AGENT_STORE_V1);
    defaultStitchedAgentStoreDeps = () => ({
      hopExtraEnv: hopAgentStoreExtraEnv,
      hopSkillRoots: hopAgentStoreSkillRoots
    });
  }
});
function resolveSurfaceOwner(args) {
  for (const sessionId of args.sessionIds) {
    const trimmed = sessionId.trim();
    if (trimmed.length === 0) {
      continue;
    }
    const owner = args.resolveOwner(trimmed);
    if (owner !== void 0 && owner.length > 0) {
      return owner;
    }
  }
  return void 0;
}
var init_surface_owner = __esm({
  "src/surface-owner.ts"() {
    "use strict";
  }
});
function createSurfaceCloudSubagentRunner(options2) {
  return {
    async createOrResumeCloudSubagent(ctx, args) {
      const result = await invokeCloudSubagent(options2, args, {
        operation: {
          case: "createOrResume",
          value: new AgentHostSurfaceCloudSubagentCreateOrResume({
            args
          })
        }
      }, ctx.signal);
      if (result.status === "aborted") {
        throw new Error("cloud_subagent create_or_resume aborted");
      }
      if (result.status === "accepted" && result.result?.case === "cloudSubagent" && result.result.value.result.case === "createOrResume") {
        const agentId = result.result.value.result.value.agentId.trim();
        if (agentId.length > 0) {
          return agentId;
        }
      }
      throw new Error(cloudSubagentHopError(result, "create_or_resume"));
    },
    async runCloudSubagent(ctx, agentId, args) {
      const result = await invokeCloudSubagent(options2, args, {
        operation: {
          case: "run",
          value: new AgentHostSurfaceCloudSubagentRun({
            agentId,
            args
          })
        }
      }, ctx.signal);
      if (result.status === "aborted") {
        return {
          status: "aborted"
        };
      }
      if (result.status === "accepted" && result.result?.case === "cloudSubagent" && result.result.value.result.case === "run") {
        return toHostRunOutcome(result.result.value.result.value);
      }
      return {
        status: "error",
        error: cloudSubagentHopError(result, "run")
      };
    }
  };
}
async function invokeCloudSubagent(options2, args, request3, signal) {
  const sessionId = args.parentConversationId?.trim() || args.rootParentConversationId?.trim() || "";
  const owner = resolveSurfaceOwner({
    resolveOwner: options2.resolveOwner,
    sessionIds: [args.parentConversationId ?? "", args.rootParentConversationId ?? ""]
  });
  if (owner === void 0) {
    return {
      status: "denied"
    };
  }
  const rootSessionId = args.rootParentConversationId?.trim() ?? "";
  return options2.hub.invokeKind({
    kind: "cloud_subagent",
    sessionId,
    ...(rootSessionId.length === 0 ? {} : {
      rootSessionId
    }),
    targetClientInstanceId: owner,
    ...(signal === void 0 ? {} : {
      signal
    }),
    cloudSubagent: new AgentHostSurfaceCloudSubagentRequest(request3)
  });
}
function cloudSubagentHopError(result, operation) {
  if (result.status === "denied") {
    return CLOUD_SUBAGENT_UNBOUND;
  }
  if (result.status === "timeout") {
    return `cloud_subagent ${operation} timed out`;
  }
  if (result.status === "unimplemented") {
    return `cloud_subagent ${operation} is unimplemented`;
  }
  if (result.status === "aborted") {
    return `cloud_subagent ${operation} aborted`;
  }
  return `cloud_subagent ${operation} returned no result`;
}
var CLOUD_SUBAGENT_UNBOUND;
var init_surface_cloud_subagent = __esm({
  "src/surface-cloud-subagent.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_durable_subagent_invocation_store();
    init_surface_owner();
    CLOUD_SUBAGENT_UNBOUND = "cloud_subagent surface is not bound";
  }
});
function createSurfaceRequiredGlobalCommandsResolver(options2) {
  return async query => {
    const owner = resolveSurfaceOwner({
      resolveOwner: options2.resolveOwner,
      sessionIds: [query.parentSessionId, query.rootSessionId]
    });
    if (owner === void 0) {
      return void 0;
    }
    const rootSessionId = query.rootSessionId.trim();
    const result = await options2.hub.invokeKind({
      kind: "required_global_commands",
      sessionId: query.parentSessionId.trim() || rootSessionId,
      ...(rootSessionId.length === 0 ? {} : {
        rootSessionId
      }),
      targetClientInstanceId: owner,
      ...(query.ctx.signal === void 0 ? {} : {
        signal: query.ctx.signal
      }),
      requiredGlobalCommands: new AgentHostSurfaceRequiredGlobalCommandsRequest({
        subagentType: query.subagentType,
        ...(rootSessionId.length === 0 ? {} : {
          rootSessionId
        })
      })
    });
    if (result.status !== "accepted" || result.result?.case !== "requiredGlobalCommands") {
      return void 0;
    }
    return result.result.value.commands.map(command => ({
      name: command.name,
      content: command.content
    }));
  };
}
var init_surface_required_global_commands = __esm({
  "src/surface-required-global-commands.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_surface_owner();
  }
});
function createSurfaceSavedModelParametersResolver(options2) {
  return async query => {
    const owner = resolveSurfaceOwner({
      resolveOwner: options2.resolveOwner,
      sessionIds: [query.parentSessionId, query.rootSessionId]
    });
    if (owner === void 0) {
      return void 0;
    }
    const rootSessionId = query.rootSessionId.trim();
    const result = await options2.hub.invokeKind({
      kind: "saved_model_parameters",
      sessionId: query.parentSessionId.trim() || rootSessionId,
      ...(rootSessionId.length === 0 ? {} : {
        rootSessionId
      }),
      targetClientInstanceId: owner,
      ...(query.ctx.signal === void 0 ? {} : {
        signal: query.ctx.signal
      }),
      savedModelParameters: new AgentHostSurfaceSavedModelParametersRequest({
        modelId: query.modelId,
        ...(query.maxMode === void 0 ? {} : {
          maxMode: query.maxMode
        }),
        ...(rootSessionId.length === 0 ? {} : {
          rootSessionId
        })
      })
    });
    if (result.status !== "accepted" || result.result?.case !== "savedModelParameters") {
      return void 0;
    }
    return result.result.value.parameters.map(parameter => ({
      id: parameter.id,
      value: parameter.value
    }));
  };
}
var init_surface_saved_model_parameters = __esm({
  "src/surface-saved-model-parameters.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_surface_owner();
  }
});
function bindCloudSubagentHostOptions(args) {
  const resolveOwner = args.resolveOwner;
  const placement = args.nativeCloudSubagents ? {
    nativeCloudSubagents: {}
  } : {
    cloudSubagentRunner: createSurfaceCloudSubagentRunner({
      hub: args.hub,
      resolveOwner
    })
  };
  return {
    ...placement,
    resolveSavedModelParameters: createSurfaceSavedModelParametersResolver({
      hub: args.hub,
      resolveOwner
    }),
    resolveRequiredGlobalCommands: createSurfaceRequiredGlobalCommandsResolver({
      hub: args.hub,
      resolveOwner
    }),
    ...(args.sessionStorage === void 0 ? {} : {
      durableSubagentInvocations: createDaemonDurableSubagentInvocationStore(args.sessionStorage.records)
    })
  };
}
var init_stitch_cloud_subagent = __esm({
  "src/stitch-cloud-subagent.ts"() {
    "use strict";

    init_durable_subagent_invocation_store();
    init_surface_cloud_subagent();
    init_surface_required_global_commands();
    init_surface_saved_model_parameters();
  }
});
function drainHopChainRejection(_error) {}
async function rebuildPluginContentFromDescriptor(descriptor) {
  const identifier2 = protoToPluginIdentifier(descriptor.identifier);
  const configuredVariables = {
    ...descriptor.configuredVariables
  };
  if (descriptor.loadError !== void 0 && descriptor.loadError.length > 0) {
    return emptyPluginContent(identifier2, descriptor);
  }
  try {
    if (identifier2.source === "claude-plugin") {
      const loaded2 = await loadClaudePluginFromPath(descriptor.installPath, identifier2.sourceInfo);
      return {
        ...loaded2,
        identifier: identifier2,
        installPath: descriptor.installPath
      };
    }
    const marketplaceInfo = identifier2.source === "cursor-first-party" || identifier2.source === "cursor-third-party" ? {
      ...identifier2.sourceInfo,
      configuredVariables
    } : void 0;
    const loaded = await loadPluginContentFromDir(descriptor.installPath, descriptor.displayName || pluginDisplayName(identifier2), marketplaceInfo, {
      configuredVariables
    });
    return {
      identifier: identifier2,
      installPath: descriptor.installPath,
      ...(descriptor.loadError === void 0 ? {} : {
        loadError: descriptor.loadError
      }),
      displayName: descriptor.displayName || loaded.displayName,
      description: descriptor.description || loaded.description,
      authorName: descriptor.authorName || loaded.authorName,
      version: descriptor.version || loaded.version,
      skills: loaded.skills,
      rules: loaded.rules,
      agents: loaded.agents,
      commands: loaded.commands,
      mcpConfig: loaded.mcpConfig ?? void 0,
      capabilities: loaded.capabilities,
      variablesSchema: loaded.variablesSchema,
      hooks: loaded.hooks
    };
  } catch (error3) {
    return {
      ...emptyPluginContent(identifier2, descriptor),
      loadError: error3 instanceof Error ? error3.message : String(error3)
    };
  }
}
function emptyPluginContent(identifier2, descriptor) {
  return {
    identifier: identifier2,
    installPath: descriptor.installPath,
    ...(descriptor.loadError === void 0 ? {} : {
      loadError: descriptor.loadError
    }),
    ...(descriptor.displayName === void 0 ? {} : {
      displayName: descriptor.displayName
    }),
    ...(descriptor.version === void 0 ? {} : {
      version: descriptor.version
    }),
    ...(descriptor.description === void 0 ? {} : {
      description: descriptor.description
    }),
    ...(descriptor.authorName === void 0 ? {} : {
      authorName: descriptor.authorName
    }),
    skills: [],
    rules: [],
    agents: [],
    commands: [],
    capabilities: []
  };
}
function pluginDisplayName(identifier2) {
  return identifier2.sourceInfo.name;
}
function protoToPluginIdentifier(proto) {
  if (proto === void 0) {
    return {
      source: "user-local",
      sourceInfo: {
        name: "unknown",
        localPath: ""
      }
    };
  }
  switch (proto.source) {
    case AgentHostPluginSource.CLAUDE_PLUGIN:
      {
        const info2 = proto.sourceInfo.case === "claudePlugin" ? proto.sourceInfo.value : void 0;
        const sourceInfo = {
          name: info2?.name ?? "",
          sourceType: protoCcSourceTypeToTs(info2?.sourceType),
          raw: info2?.raw ?? "",
          ...(info2?.marketplace === void 0 ? {} : {
            marketplace: info2.marketplace
          }),
          ...(info2?.githubRepo === void 0 ? {} : {
            githubRepo: info2.githubRepo
          }),
          ...(info2?.gitUrl === void 0 ? {} : {
            gitUrl: info2.gitUrl
          }),
          ...(info2?.localPath === void 0 ? {} : {
            localPath: info2.localPath
          }),
          ...(info2?.version === void 0 ? {} : {
            version: info2.version
          })
        };
        return {
          source: "claude-plugin",
          sourceInfo
        };
      }
    case AgentHostPluginSource.CURSOR_FIRST_PARTY:
    case AgentHostPluginSource.CURSOR_THIRD_PARTY:
      {
        const info2 = proto.sourceInfo.case === "cursorMarketplace" ? proto.sourceInfo.value : void 0;
        const sourceInfo = {
          name: info2?.name ?? "",
          version: info2?.version ?? "",
          ...(info2?.pluginDbId === void 0 ? {} : {
            pluginDbId: info2.pluginDbId
          }),
          configuredVariables: {
            ...(info2?.configuredVariables ?? {})
          },
          ...(info2?.marketplace === void 0 ? {} : {
            marketplace: info2.marketplace
          }),
          ...(info2?.marketplaceDbId === void 0 ? {} : {
            marketplaceDbId: info2.marketplaceDbId
          }),
          ...(info2?.isTeamRequired === void 0 ? {} : {
            isTeamRequired: info2.isTeamRequired
          })
        };
        return {
          source: proto.source === AgentHostPluginSource.CURSOR_FIRST_PARTY ? "cursor-first-party" : "cursor-third-party",
          sourceInfo
        };
      }
    case AgentHostPluginSource.EXTENSION:
      {
        const info2 = proto.sourceInfo.case === "extension" ? proto.sourceInfo.value : void 0;
        const sourceInfo = {
          name: info2?.name ?? "",
          localPath: info2?.localPath ?? "",
          extensionId: info2?.extensionId ?? ""
        };
        return {
          source: "extension",
          sourceInfo
        };
      }
    default:
      {
        const info2 = proto.sourceInfo.case === "userLocal" ? proto.sourceInfo.value : void 0;
        const sourceInfo = {
          name: info2?.name ?? "",
          localPath: info2?.localPath ?? ""
        };
        return {
          source: "user-local",
          sourceInfo
        };
      }
  }
}
function protoCcSourceTypeToTs(value) {
  switch (value) {
    case AgentHostCCPluginSourceType.AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_GITHUB:
      return "github";
    case AgentHostCCPluginSourceType.AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_URL:
      return "url";
    case AgentHostCCPluginSourceType.AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_LOCAL:
      return "local";
    default:
      return "marketplace";
  }
}
function protoToLoadFailure(failure2) {
  return {
    pluginName: failure2.pluginName,
    errorMessage: failure2.errorMessage,
    errorType: protoFailureTypeToTs(failure2.errorType),
    ...(failure2.pluginId === void 0 ? {} : {
      pluginId: failure2.pluginId
    }),
    ...(failure2.pluginDbId === void 0 ? {} : {
      pluginDbId: failure2.pluginDbId
    }),
    ...(failure2.marketplaceName === void 0 ? {} : {
      marketplaceName: failure2.marketplaceName
    })
  };
}
function protoFailureTypeToTs(value) {
  switch (value) {
    case AgentHostPluginLoadFailureErrorType.CLONE:
      return "clone";
    case AgentHostPluginLoadFailureErrorType.INSTALL:
      return "install";
    case AgentHostPluginLoadFailureErrorType.PARSE:
      return "parse";
    case AgentHostPluginLoadFailureErrorType.MANIFEST:
      return "manifest";
    case AgentHostPluginLoadFailureErrorType.TIMEOUT:
      return "timeout";
    default:
      return "unknown";
  }
}
var EMPTY_SNAPSHOT2, HopPluginsService;
var init_surface_plugins = __esm({
  "src/surface-plugins.ts"() {
    "use strict";

    init_dist24();
    init_agent_host_plugins_pb();
    init_agent_host_surface_pb();
    EMPTY_SNAPSHOT2 = new AgentHostPluginsSnapshotResult({
      plugins: [],
      incomplete: true,
      failures: []
    });
    HopPluginsService = class {
      constructor(options2) {
        this.options = options2;
        this.plugins = [];
        this.failures = [];
        this.incomplete = true;
        this.hopChain = Promise.resolve();
        this.surfaceHopsEnabled = false;
      }
      enableSurfaceHops() {
        this.surfaceHopsEnabled = true;
      }
      async getAllEnabledPlugins() {
        if (this.plugins.length > 0 || !this.incomplete) {
          return this.plugins;
        }
        if (!this.surfaceHopsEnabled) {
          return this.plugins;
        }
        await this.enqueueHop(async () => {
          if (this.plugins.length > 0 || !this.incomplete) {
            return;
          }
          await this.consumeHopOutcome(this.hopSnapshot({
            operation: {
              case: "snapshot",
              value: new AgentHostPluginsSnapshotArgs()
            }
          }), "initial");
        });
        return this.plugins;
      }
      getLoadFailures() {
        return this.failures;
      }
      isPluginSetIncomplete() {
        return this.incomplete;
      }
      async reload() {
        this.surfaceHopsEnabled = true;
        await this.enqueueHop(() => this.consumeHopOutcome(this.hopSnapshot({
          operation: {
            case: "reload",
            value: new AgentHostPluginsReloadArgs()
          }
        }), "reload"));
        return this.plugins;
      }
      enqueueHop(work) {
        const next = this.hopChain.then(work);
        this.hopChain = next.catch(drainHopChainRejection);
        return next;
      }
      async consumeHopOutcome(outcomePromise, mode) {
        const outcome = await outcomePromise;
        if (outcome.kind === "snapshot") {
          await this.applySnapshot(outcome.value);
          return;
        }
        if (mode === "initial" && this.plugins.length === 0 && this.incomplete) {
          await this.applySnapshot(EMPTY_SNAPSHOT2);
        }
      }
      async hopSnapshot(request3) {
        const target = this.options.hub.resolveHopTarget({
          sessionId: this.options.sessionId,
          persistedOwner: this.options.resolveOwner(this.options.sessionId),
          kind: "agent_host_plugins"
        });
        if (target === void 0) {
          return {
            kind: "hop-failed"
          };
        }
        const result = await this.options.hub.invokeKind({
          kind: "agent_host_plugins",
          sessionId: this.options.sessionId,
          targetClientInstanceId: target,
          agentHostPlugins: new AgentHostSurfacePluginsRequest(request3)
        });
        if (result.status === "denied" || result.status === "unimplemented") {
          return {
            kind: "hop-failed"
          };
        }
        if (result.status === "accepted" && result.result?.case === "agentHostPlugins") {
          const payload = result.result.value.result;
          if (payload.case === "snapshot") {
            return {
              kind: "snapshot",
              value: payload.value
            };
          }
          if (payload.case === "reload" && payload.value.snapshot !== void 0) {
            return {
              kind: "snapshot",
              value: payload.value.snapshot
            };
          }
        }
        return {
          kind: "hop-failed"
        };
      }
      async applySnapshot(snapshot) {
        this.incomplete = snapshot.incomplete;
        this.failures = snapshot.failures.map(protoToLoadFailure);
        const rebuild = this.options.rebuildPluginContent ?? rebuildPluginContentFromDescriptor;
        const rebuilt = [];
        for (const descriptor of snapshot.plugins) {
          rebuilt.push(await rebuild(descriptor));
        }
        this.plugins = rebuilt;
      }
    };
  }
});
function createStitchedPluginSources(options2) {
  const pluginsService = new HopPluginsService({
    hub: options2.hub,
    sessionId: options2.sessionId,
    resolveOwner: options2.resolveOwner
  });
  const pluginSkills = new CursorPluginsAgentSkillsService(createContext(), () => IMPORT_THIRD_PARTY, void 0, pluginsService);
  const pluginSubagents = new CursorPluginsSubagentsService(() => IMPORT_THIRD_PARTY, pluginsService);
  const getAgentStoreSkillsContext = options2.getAgentStoreSkillsContext ?? (() => NO_AGENT_STORE_SKILLS);
  const cursorRulesService = new MergedCursorRulesService([options2.diskRules, pluginSkills], getAgentStoreSkillsContext);
  const subagentsService = new MergedSubagentsService([options2.diskSubagents, pluginSubagents]);
  const agentSkillsService = new MergedAgentSkillsService([options2.diskSkills, pluginSkills], () => [], () => ({
    ...getAgentStoreSkillsContext(),
    workspacePaths: options2.workspacePaths ?? []
  }));
  return {
    pluginsService,
    cursorRulesService,
    subagentsService,
    agentSkillsService,
    getAgentSkills: ctx => agentSkillsService.getAllAgentSkills(ctx),
    reloadFromSurface(_ctx) {
      pluginsService.enableSurfaceHops();
    }
  };
}
var IMPORT_THIRD_PARTY;
var init_stitch_plugins = __esm({
  "src/stitch-plugins.ts"() {
    "use strict";

    init_dist();
    init_dist30();
    init_capabilities2();
    init_surface_plugins();
    registerImplementedDaemonCapability(DAEMON_CAPABILITY_PLUGINS_V1);
    IMPORT_THIRD_PARTY = {
      importThirdPartyPlugins: true
    };
  }
});
function createSurfaceFileChangeTracker(options2) {
  const tracker = new FileChangeTracker(options2.workspacePath);
  let disposed = false;
  const unsubscribe = tracker.subscribe(change => {
    if (change === void 0) {
      return;
    }
    const target = options2.hub.resolveCallbackTarget({
      sessionId: options2.sessionId,
      persistedOwner: options2.resolveOwner(options2.sessionId)
    });
    if (target === void 0 || target.length === 0) {
      return;
    }
    void options2.hub.invokeKind({
      kind: "file_change_notify",
      sessionId: options2.sessionId,
      rootSessionId: options2.rootSessionId,
      targetClientInstanceId: target,
      fileChangeNotify: new AgentHostSurfaceFileChangeNotify({
        path: change.path,
        ...(change.before === void 0 ? {} : {
          before: change.before
        }),
        ...(change.after === void 0 ? {} : {
          after: change.after
        }),
        toolCallId: change.metadata?.toolCallId ?? ""
      })
    });
  });
  return {
    tracker,
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      unsubscribe();
      tracker.dispose();
    }
  };
}
var init_surface_file_notify = __esm({
  "src/surface-file-notify.ts"() {
    "use strict";

    init_dist30();
    init_agent_host_surface_pb();
  }
});
async function runAgentDataCleanupIfDue(options2) {
  await (0, import_promises56.mkdir)(options2.projectsDir, {
    recursive: true
  });
  const projectsDir = await (0, import_promises56.realpath)(options2.projectsDir);
  const nowMs = Date.now();
  const day = new Date(nowMs).toISOString().slice(0, 10);
  const claimPath = (0, import_node_path102.join)(projectsDir, `.agent-data-cleanup-${day}`);
  try {
    const claim = await (0, import_promises56.open)(claimPath, "wx", 384);
    await claim.close();
  } catch (error3) {
    if (error3 instanceof Error && "code" in error3 && error3.code === "EEXIST") {
      return void 0;
    }
    throw error3;
  }
  return await cleanupOldAgentData({
    projectsDir,
    nowMs
  });
}