var init_dist39 = __esm({
  "../placement-routing-mcp/dist/index.js"() {
    "use strict";

    init_call_mcp_tool();
    init_call_observability();
    init_errors9();
    init_grant_migration();
    init_mcp_auth_tool();
    init_placement_routing_mcp_provider();
    init_placement_snapshot();
    init_server_placed_client();
  }
});
function nonEmpty5(value) {
  const trimmed = value?.trim();
  return trimmed === void 0 || trimmed === "" ? void 0 : trimmed;
}
function clientIdentityFromEnv(env = process.env) {
  const clientType = nonEmpty5(env[AGENT_HOST_DAEMON_CLIENT_TYPE]);
  const hostAppName = nonEmpty5(env[AGENT_HOST_DAEMON_HOST_APP_NAME]);
  if (clientType === void 0 && hostAppName === void 0) {
    return void 0;
  }
  const clientVersionHeader = clientType === void 0 ? void 0 : nonEmpty5(env[AGENT_HOST_DAEMON_CLIENT_VERSION]);
  const hostAppVersion = hostAppName === void 0 ? void 0 : nonEmpty5(env[AGENT_HOST_DAEMON_HOST_APP_VERSION]);
  return {
    ...(clientType === void 0 ? {} : {
      clientType
    }),
    ...(clientVersionHeader === void 0 ? {} : {
      clientVersionHeader
    }),
    ...(hostAppName === void 0 ? {} : {
      hostAppName
    }),
    ...(hostAppVersion === void 0 ? {} : {
      hostAppVersion
    })
  };
}
var AGENT_HOST_DAEMON_CLIENT_TYPE, AGENT_HOST_DAEMON_CLIENT_VERSION, AGENT_HOST_DAEMON_HOST_APP_NAME, AGENT_HOST_DAEMON_HOST_APP_VERSION;
var init_client_identity = __esm({
  "src/client-identity.ts"() {
    "use strict";

    AGENT_HOST_DAEMON_CLIENT_TYPE = "AGENT_HOST_DAEMON_CLIENT_TYPE";
    AGENT_HOST_DAEMON_CLIENT_VERSION = "AGENT_HOST_DAEMON_CLIENT_VERSION";
    AGENT_HOST_DAEMON_HOST_APP_NAME = "AGENT_HOST_DAEMON_HOST_APP_NAME";
    AGENT_HOST_DAEMON_HOST_APP_VERSION = "AGENT_HOST_DAEMON_HOST_APP_VERSION";
  }
});
function createHostQuestionDecisionProvider(options2) {
  const approve = createInteractionApprovalHandler(options2.askHostQuestion);
  const ask = async operation => options2.hasPushedPermissions() ? approve(operation) : {
    approved: false,
    reason: "session has no pushed permissions"
  };
  return {
    requestApproval: async operation => ask(operation),
    get requestReadApproval() {
      return options2.hasPushedPermissions() ? ask : void 0;
    }
  };
}
function createHostQuestionElicitationFactory(askHostQuestion) {
  const elicit = createInteractionElicitationHandler(askHostQuestion);
  return {
    createProvider(serverName, toolName, toolCallId) {
      return {
        async elicit(request3, options2) {
          const answered = await elicit(serverName, toolName, toolCallId, request3, options2?.signal);
          if (answered.action === "accept" && !hasRequiredFields(request3.requestedSchema.required, answered.content ?? null)) {
            return {
              action: "cancel"
            };
          }
          return answered;
        }
      };
    }
  };
}
function hasRequiredFields(required2, json2) {
  if (required2 === void 0 || required2.length === 0) {
    return true;
  }
  if (typeof json2 !== "object" || json2 === null || Array.isArray(json2)) {
    return false;
  }
  return required2.every(key => key in json2);
}
var init_exec_host_questions = __esm({
  "src/exec-host-questions.ts"() {
    "use strict";

    init_runtime();
  }
});
function createAvailableModelsCatalog(options2) {
  const now2 = options2.now ?? Date.now;
  const fetchTimeoutMs = options2.fetchTimeoutMs ?? FETCH_TIMEOUT_MS;
  let current;
  const fetchEntry = key => {
    const entry = {
      key,
      response: withFetchDeadline(signal => options2.client.availableModels(new AvailableModelsRequest({
        useModelParameters: true,
        doNotUseMarkdown: true
      }), {
        timeoutMs: fetchTimeoutMs,
        signal
      }), fetchTimeoutMs).then(response => {
        entry.fetchedAtMs = now2();
        return response;
      }, error3 => {
        throw toCatalogError(error3);
      })
    };
    return entry;
  };
  const replace = (entry, fetchedAtMs) => {
    if (entry.successor === void 0) {
      const next = fetchEntry(entry.key);
      entry.successor = next.response;
      void next.response.then(() => {
        if (current === entry) {
          current = next;
        }
      }, error3 => {
        entry.successor = void 0;
        if (isRejectedToken(error3)) {
          entry.authRejected = true;
        } else {
          entry.retryAfterMs = now2() + MODEL_LIST_REPLACE_BACKOFF_MS;
        }
        const ageSeconds = Math.round((now2() - fetchedAtMs) / 1e3);
        options2.log(`[agent-host-daemon] keeping the ${ageSeconds}s-old model list: ${ConnectError.from(error3).message}`);
      });
    }
    return entry.successor;
  };
  return {
    async list(listOptions) {
      if (options2.privateInference) {
        throw new ConnectError("the model list is not available under private inference", Code.FailedPrecondition);
      }
      const key = options2.authToken();
      if (key === void 0 || key.length === 0) {
        throw new ConnectError("listing models needs an access token", Code.FailedPrecondition);
      }
      const entry = current;
      if (entry?.key !== key) {
        const next = fetchEntry(key);
        current = next;
        void next.response.catch(() => {
          if (current === next) {
            current = void 0;
          }
        });
        return next.response;
      }
      if (entry.fetchedAtMs === void 0) {
        return entry.response;
      }
      if (listOptions?.refresh === true) {
        if (entry.authRejected === true) {
          throw new ConnectError("the access token was rejected", Code.FailedPrecondition);
        }
        return replace(entry, entry.fetchedAtMs);
      }
      if (now2() - entry.fetchedAtMs >= MAX_AGE_MS && entry.authRejected !== true && (entry.retryAfterMs === void 0 || now2() >= entry.retryAfterMs)) {
        void replace(entry, entry.fetchedAtMs);
      }
      return entry.response;
    }
  };
}
function withFetchDeadline(call, timeoutMs) {
  const controller = new AbortController();
  let timer2;
  const deadline = new Promise((_resolve, reject2) => {
    timer2 = setTimeout(() => {
      controller.abort();
      reject2(new ConnectError("deadline exceeded", Code.DeadlineExceeded));
    }, timeoutMs);
    timer2.unref();
  });
  return Promise.race([call(controller.signal), deadline]).finally(() => {
    if (timer2 !== void 0) {
      clearTimeout(timer2);
    }
  });
}
function isRejectedToken(error3) {
  return ConnectError.from(error3).code === Code.FailedPrecondition;
}
function toCatalogError(error3) {
  const {
    code,
    rawMessage
  } = ConnectError.from(error3);
  const rejected = code === Code.Unauthenticated || code === Code.PermissionDenied;
  return new ConnectError(`${rejected ? "the access token was rejected" : "fetching the model list failed"}: ${rawMessage}`, rejected ? Code.FailedPrecondition : Code.Unavailable, void 0, void 0, error3);
}
var MAX_AGE_MS, FETCH_TIMEOUT_MS, MODEL_LIST_REPLACE_BACKOFF_MS;
var init_available_models_catalog = __esm({
  "src/models/available-models-catalog.ts"() {
    "use strict";

    init_aiserver_pb();
    init_esm3();
    MAX_AGE_MS = 10 * 6e4;
    FETCH_TIMEOUT_MS = 1e4;
    MODEL_LIST_REPLACE_BACKOFF_MS = 3e4;
  }
});
function hostedModelCatalogDisabled(options2) {
  return options2.hostedModelCatalog === false || options2.createAgentHost !== void 0 && isPrivateInferenceCreateAgentHost(options2.createAgentHost);
}
function createDaemonModels(network, deferred, piOptions, log5, catalogOptions) {
  if (network.kind !== "builtin" || deferred === void 0) {
    return {
      network
    };
  }
  const createNetworkHost = network.createNetworkHost ?? createDefaultNetworkHost;
  let host;
  return {
    network: {
      ...network,
      createNetworkHost: args => {
        const runtime = createNetworkHost(args);
        host = hasAuthToken(runtime) ? runtime : void 0;
        return runtime;
      }
    },
    catalog: createAvailableModelsCatalog({
      client: createClient(AiService, deferred.transport),
      authToken: () => host?.getCursorAuthToken(),
      privateInference: piOptions !== void 0 || catalogOptions?.hostedModelCatalog === false,
      log: log5
    })
  };
}
function createDefaultNetworkHost(args) {
  return createPlatformAgentHostNetworkHost(createHeadlessAgentHostNetworkPlatform(args), {
    clientIdentity: args.clientIdentity
  });
}
function hasAuthToken(runtime) {
  return "getCursorAuthToken" in runtime;
}
var init_daemon_models = __esm({
  "src/models/daemon-models.ts"() {
    "use strict";

    init_runtime();
    init_aiserver_connect();
    init_esm3();
    init_available_models_catalog();
  }
});
function createDaemonSessionPersistence(sessionStorage, sessionExecRegistry) {
  const {
    registry: registry2,
    records: records2
  } = sessionStorage;
  const createSessionStore = args => {
    const store = registry2.consumePreparedSessionStore(args.sessionId);
    return store === void 0 ? void 0 : withRegistryHeldForks(store, args.sessionId);
  };
  const pendingForks = new Map();
  let hasLiveSession = _sessionId => false;
  const withRegistryHeldForks = (store, sessionId) => ({
    getConversationState: () => store.getConversationState(),
    handleCheckpoint: (ctx, checkpoint) => store.handleCheckpoint(ctx, checkpoint),
    getBlobStore: () => store.getBlobStore(),
    markLive: () => {
      pendingForks.delete(sessionId);
      store.markLive?.();
    },
    dispose: () => {
      if (pendingForks.delete(sessionId)) {
        try {
          const parent = sessionExecRegistry.peekOrPersistedExecConfig(sessionId)?.parent;
          if (parent !== void 0) {
            records2.deleteSubagentChildSessionId({
              parentSessionId: parent.parentSessionId,
              parentToolCallId: parent.parentToolCallId,
              childSessionId: sessionId
            });
          }
          records2.deleteSessionExecConfig(sessionId);
          records2.deleteSessionRequestedModel(sessionId);
          sessionExecRegistry.forget(sessionId);
        } finally {
          registry2.cleanupFailedSessionCreate(sessionId);
        }
        return;
      }
      return store.dispose?.();
    },
    createFork: async (ctx, args) => {
      assertPathSafeSessionId(args.sessionId);
      const call = ctx.get(FORK_SESSION_CALL);
      const explicit = call?.sourceSessionId === sessionId;
      const parentBlobs = store.getBlobStore();
      const ownership = sessionStorage.acquireSessionCreate(args.sessionId);
      if (ownership === void 0) {
        throw new Error(`session ${args.sessionId} has a pending delete; retry after startup reconciliation`);
      }
      let prepared;
      let forkExec;
      let seeding = false;
      try {
        if (explicit) {
          sessionExecRegistry.registerFork({
            destinationSessionId: args.sessionId,
            sourceSessionId: sessionId,
            ...(args.workspace === void 0 ? {} : {
              workspace: args.workspace
            })
          });
          const requestedModel = records2.readSessionRequestedModelLenient(sessionId);
          if (requestedModel !== void 0) {
            records2.writeSessionRequestedModel(args.sessionId, requestedModel);
          }
          forkExec = sessionExecRegistry.peekExecConfig(args.sessionId);
        }
        seeding = true;
        prepared = await registry2.prepareSession({
          sessionId: args.sessionId,
          allowCreate: true,
          initialHistory: (args.initialHistory ?? store.getConversationState()).toBinary(),
          legacyGetBlob: blobId => parentBlobs.getBlob(ctx, blobId),
          ...(forkExec === void 0 ? {} : {
            workspacePaths: forkExec.workspacePaths
          }),
          ctx
        });
      } catch (error3) {
        if (explicit) {
          try {
            if (!seeding) {
              records2.deleteSessionExecConfig(args.sessionId);
              records2.deleteSessionRequestedModel(args.sessionId);
            }
          } finally {
            sessionExecRegistry.forget(args.sessionId);
          }
        }
        throw error3;
      } finally {
        ownership.dispose();
      }
      const forgetExplicitFork = () => {
        if (explicit) {
          records2.deleteSessionExecConfig(args.sessionId);
          records2.deleteSessionRequestedModel(args.sessionId);
          sessionExecRegistry.forget(args.sessionId);
        }
      };
      if (prepared === void 0) {
        forgetExplicitFork();
        throw new AgentHostForkNotSeededError({
          forkSessionId: args.sessionId,
          sourceSessionId: sessionId
        });
      }
      const forkStore = registry2.consumePreparedSessionStore(args.sessionId);
      if (forkStore === void 0) {
        forgetExplicitFork();
        throw new Error(`host-owned storage for fork ${args.sessionId} was seeded but is no longer held`);
      }
      pendingForks.set(args.sessionId, call);
      return withRegistryHeldForks(forkStore, args.sessionId);
    }
  });
  const sessionTurns = new Map();
  const inSessionTurn = async (sessionId, run) => {
    const prior = sessionTurns.get(sessionId) ?? Promise.resolve();
    const turn = prior.then(run, run);
    sessionTurns.set(sessionId, turn);
    try {
      return await turn;
    } finally {
      if (sessionTurns.get(sessionId) === turn) {
        sessionTurns.delete(sessionId);
      }
    }
  };
  const prepareSession = async args => {
    assertPathSafeSessionId(args.sessionId);
    const ownership = args.allowCreate === true ? sessionStorage.acquireSessionCreate(args.sessionId) : void 0;
    if (args.allowCreate && ownership === void 0) {
      throw new Error(`session ${args.sessionId} has a pending delete; retry after startup reconciliation`);
    }
    let prepared;
    try {
      prepared = await registry2.prepareSession({
        sessionId: args.sessionId,
        allowCreate: args.allowCreate,
        ...(args.workspacePaths === void 0 ? {} : {
          workspacePaths: args.workspacePaths
        }),
        ...(args.ctx === void 0 ? {} : {
          ctx: args.ctx
        })
      });
    } finally {
      ownership?.dispose();
    }
    if (prepared === void 0 && args.allowCreate) {
      throw new Error(`host-owned storage could not be seeded for session ${args.sessionId}`);
    }
    return prepared;
  };
  let hydrateSession;
  const withExecMetadata = entry => {
    const exec2 = sessionExecRegistry.peekOrPersistedExecConfig(entry.sessionId);
    if (exec2 === void 0) {
      return entry;
    }
    return {
      ...entry,
      workspace: {
        workspacePaths: exec2.workspacePaths,
        ...(exec2.worktreeMainPath === void 0 ? {} : {
          worktreeMainPath: exec2.worktreeMainPath
        })
      },
      ...(exec2.owningClientInstanceId === void 0 ? {} : {
        owningClientInstanceId: exec2.owningClientInstanceId
      }),
      ...(exec2.parent === void 0 ? {} : {
        parent: exec2.parent
      })
    };
  };
  const sessionCatalog = {
    async listSessions(ctx, request3, matches) {
      return registry2.listNativeCatalogEntries(request3?.limit ?? AGENT_HOST_SESSION_LIST_MAX_LIMIT, ctx, matches === void 0 ? void 0 : entry => {
        const catalogEntry = withExecMetadata(entry);
        return matches(catalogEntry) ? catalogEntry : void 0;
      }).map(entry => {
        const catalogEntry = withExecMetadata(entry);
        const requestedModel = records2.readSessionRequestedModelLenient(entry.sessionId);
        return requestedModel === void 0 ? catalogEntry : {
          ...catalogEntry,
          requestedModel
        };
      });
    },
    async ensureLoaded(ctx, sessionId) {
      if (hydrateSession === void 0) {
        throw new Error("agent host is not ready");
      }
      return hydrateSession(ctx, sessionId);
    },
    async hasSession(_ctx, sessionId) {
      return registry2.getNativeCatalogEntry(sessionId) !== void 0 || sessionStorage.hasDurableSession(sessionId);
    },
    async setTitle(_ctx, sessionId, title) {
      registry2.noteTitleChanged(sessionId, title);
    },
    onTitleChanged: listener => registry2.onPeerTitleChanged(listener),
    async setRequestedModel(_ctx, sessionId, requestedModel) {
      if (requestedModel === void 0) {
        records2.deleteSessionRequestedModel(sessionId);
      } else {
        records2.writeSessionRequestedModel(sessionId, requestedModel);
      }
    },
    async getRequestedModel(_ctx, sessionId) {
      return records2.readSessionRequestedModelLenient(sessionId);
    }
  };
  return {
    createSessionStore,
    sessionCatalog,
    async findExistingSubagentSessionId({
      parentSessionId,
      parentToolCallId
    }) {
      const childSessionId = records2.readSubagentChildSessionId({
        parentSessionId,
        parentToolCallId
      });
      if (childSessionId === void 0) {
        return void 0;
      }
      return inSessionTurn(childSessionId, async () => {
        if (!sessionStorage.hasDurableSession(childSessionId)) {
          return void 0;
        }
        return childSessionId;
      });
    },
    wrapHost(host, hooks) {
      hasLiveSession = sessionId => host.hasLiveSession?.(sessionId) ?? false;
      hydrateSession = wrapHostCreateSession(host, prepareSession, inSessionTurn, sessionStorage, sessionExecRegistry, hasLiveSession);
      wrapHostForkSession(host, pendingForks);
      wrapHostDeleteSession(host, inSessionTurn, sessionStorage, sessionExecRegistry, hooks?.onSessionForgotten);
    }
  };
}
function wrapHostCreateSession(host, prepareSession, inSessionTurn, sessionStorage, sessionExecRegistry, hasLiveSession) {
  const {
    registry: registry2,
    records: records2
  } = sessionStorage;
  const originalCreateSession = host.createSession.bind(host);
  const createPrepared = async (ctx, request3, options2, prepared, cleanupOnFailure) => {
    const {
      initialHistory,
      ...withoutHistory
    } = request3;
    const forwarded = initialHistory !== void 0 && prepared.store.getConversationState().toBinary().byteLength > 0 ? withoutHistory : request3;
    let response;
    try {
      response = await originalCreateSession(ctx, forwarded, options2);
    } catch (error3) {
      if (isErrorWithMessage(error3, SESSION_ALREADY_EXISTS_SNIPPET)) {
        registry2.rollbackDanglingPreparedSession(request3.sessionId);
      } else if (cleanupOnFailure) {
        const live = hasLiveSession(request3.sessionId);
        if (live) {
          records2.reportPostKernelMetadataPersistenceFailure();
        } else {
          registry2.cleanupFailedSessionCreate(request3.sessionId);
        }
      }
      throw error3;
    }
    const parent = options2?.parent;
    if (parent !== void 0 && parent.parentSessionId.length > 0 && parent.parentToolCallId.length > 0) {
      records2.writeSubagentChildSessionId({
        parentSessionId: parent.parentSessionId,
        parentToolCallId: parent.parentToolCallId,
        childSessionId: request3.sessionId
      });
      sessionExecRegistry.stampParent(request3.sessionId, parent);
    }
    return response;
  };
  host.createSession = (ctx, request3, options2) => inSessionTurn(request3.sessionId, async () => {
    const cleanupOnFailure = !registry2.hasPreparedSession(request3.sessionId);
    const prepared = await prepareSession({
      sessionId: request3.sessionId,
      allowCreate: true,
      ...(request3.sessionOptions?.workspacePaths === void 0 ? {} : {
        workspacePaths: request3.sessionOptions.workspacePaths
      }),
      ctx
    });
    if (prepared === void 0) {
      throw new Error(`host-owned storage could not be seeded for session ${request3.sessionId}`);
    }
    return createPrepared(ctx, request3, options2, prepared, cleanupOnFailure);
  });
  return (ctx, sessionId) => inSessionTurn(sessionId, async () => {
    if (hasLiveSession(sessionId)) {
      return true;
    }
    const persistedExec = records2.readSessionExecConfig(sessionId);
    const cleanupOnFailure = !registry2.hasPreparedSession(sessionId);
    const prepared = await prepareSession({
      sessionId,
      allowCreate: false,
      ctx
    });
    if (prepared === void 0) {
      return false;
    }
    const nativeEntry = registry2.getNativeCatalogEntry(sessionId);
    let request3 = {
      sessionId
    };
    if (persistedExec === void 0) {
      const workspacePaths = nativeEntry?.workspace?.workspacePaths;
      if (workspacePaths === void 0) {
        registry2.rollbackDanglingPreparedSession(sessionId);
        return false;
      }
      request3 = {
        sessionId,
        sessionOptions: {
          workspacePaths: [...workspacePaths]
        }
      };
    }
    try {
      await createPrepared(ctx, request3, persistedExec?.parent === void 0 ? void 0 : {
        parent: persistedExec.parent
      }, prepared, cleanupOnFailure);
    } catch (error3) {
      if (!isErrorWithMessage(error3, SESSION_ALREADY_EXISTS_SNIPPET)) {
        throw error3;
      }
      if (!hasLiveSession(sessionId)) {
        return false;
      }
    }
    const title = nativeEntry?.title;
    if (title !== void 0 && typeof host.setSessionTitle === "function") {
      await host.setSessionTitle(ctx, {
        sessionId,
        title
      });
    }
    return true;
  });
}
function wrapHostForkSession(host, pendingForks) {
  const originalForkSession = host.forkSession?.bind(host);
  if (originalForkSession === void 0) {
    return;
  }
  registerImplementedDaemonCapability(DAEMON_CAPABILITY_FORK_SESSION_WORKSPACE_V1);
  host.forkSession = async (ctx, request3) => {
    const call = {
      sourceSessionId: request3.sessionId
    };
    try {
      return await originalForkSession(ctx.with(FORK_SESSION_CALL, call), request3);
    } finally {
      for (const [forkSessionId, forkCall] of pendingForks) {
        if (forkCall === call) {
          pendingForks.delete(forkSessionId);
        }
      }
    }
  };
}
function wrapHostDeleteSession(host, inSessionTurn, sessionStorage, sessionExecRegistry, onSessionForgotten) {
  const {
    registry: registry2,
    records: records2
  } = sessionStorage;
  const originalDeleteSession = host.deleteSession.bind(host);
  const forgetDurableSession = sessionId => {
    records2.markSessionDeletePending(sessionId);
    if (!registry2.deleteSessionStorage(sessionId)) {
      records2.reportDeletePending("storage_delete_failed");
      throw new Error(`failed to delete host-owned storage for session ${sessionId}`);
    }
    try {
      records2.finishSessionDeleteRecords(sessionId);
    } catch (error3) {
      records2.reportDeletePending("metadata_cleanup_failed");
      throw error3;
    }
    sessionExecRegistry.forget(sessionId);
    onSessionForgotten?.(sessionId);
  };
  const forgetTree = async (ctx, sessionId, forgotten) => {
    const descendants = sessionExecRegistry.listDescendantSessionIds(sessionId);
    forgotten.add(sessionId);
    for (const childId of descendants) {
      if (forgotten.has(childId)) {
        continue;
      }
      await inSessionTurn(childId, async () => {
        try {
          await originalDeleteSession(ctx, {
            sessionId: childId
          });
        } catch (error3) {
          if (!isErrorWithMessage(error3, SESSION_NOT_FOUND_SNIPPET)) {
            throw error3;
          }
        }
        await forgetTree(ctx, childId, forgotten);
      });
    }
    forgetDurableSession(sessionId);
  };
  const deleteWithDescendants = async (ctx, request3) => {
    let response;
    try {
      response = await originalDeleteSession(ctx, request3);
    } catch (error3) {
      if (!(isErrorWithMessage(error3, SESSION_NOT_FOUND_SNIPPET) && (sessionStorage.hasDurableSession(request3.sessionId) || records2.hasSessionDeletePending(request3.sessionId)))) {
        throw error3;
      }
      response = {};
    }
    await forgetTree(ctx, request3.sessionId, new Set());
    return response;
  };
  host.deleteSession = (ctx, request3) => inSessionTurn(request3.sessionId, () => deleteWithDescendants(ctx, request3));
}
function isErrorWithMessage(error3, snippet2) {
  return error3 instanceof Error && error3.message.includes(snippet2);
}
var FORK_SESSION_CALL, SESSION_ALREADY_EXISTS_SNIPPET, SESSION_NOT_FOUND_SNIPPET, AgentHostForkNotSeededError;
var init_session_persistence = __esm({
  "src/session-persistence.ts"() {
    "use strict";

    init_runtime();
    init_storage();
    init_dist();
    init_capabilities2();
    FORK_SESSION_CALL = createKey(Symbol("forkSessionCall"), void 0);
    SESSION_ALREADY_EXISTS_SNIPPET = "Agent host session already exists:";
    SESSION_NOT_FOUND_SNIPPET = "Agent host session not found:";
    AgentHostForkNotSeededError = class extends Error {
      constructor(args) {
        super(`fork ${args.forkSessionId} was not created: storage could not be seeded; nothing was saved (see the daemon log)`);
        this.code = "FORK_NOT_SEEDED";
        this.name = "AgentHostForkNotSeededError";
        this.forkSessionId = args.forkSessionId;
        this.sourceSessionId = args.sourceSessionId;
      }
    };
  }
});
function copyBytes(data) {
  return new Uint8Array(data);
}
function isTerminal2(state) {
  return state === "exited" || state === "aborted";
}
function releaseHandles(entry) {
  entry.abort = void 0;
  entry.writeStdin = void 0;
}
function sliceWatchChunkFrom(chunk, fromOffset) {
  const chunkEnd = chunk.outputOffset + BigInt(chunk.data.byteLength);
  if (chunkEnd <= fromOffset) {
    return void 0;
  }
  if (chunk.outputOffset >= fromOffset) {
    return chunk;
  }
  const skip = Number(fromOffset - chunk.outputOffset);
  return {
    ...chunk,
    outputOffset: fromOffset,
    data: chunk.data.subarray(skip)
  };
}
function sessionKey(sessionId) {
  return sessionId;
}
function aliasKey(sessionId, shellId) {
  return `${sessionId}\0${shellId}`;
}
function pickRekeyKeeper(from2, to3) {
  if (isTerminal2(to3.state) !== isTerminal2(from2.state)) {
    return isTerminal2(to3.state) ? to3 : from2;
  }
  if (to3.ring.nextOutputOffset !== from2.ring.nextOutputOffset) {
    return to3.ring.nextOutputOffset > from2.ring.nextOutputOffset ? to3 : from2;
  }
  return to3;
}
function matchesAbortFilter(entry, filter3) {
  if (filter3 === void 0) {
    return true;
  }
  if (filter3.backgroundOnly === true && entry.background !== true) {
    return false;
  }
  if (filter3.kind !== void 0 && filter3.kind !== "shell") {
    return false;
  }
  if (filter3.ownerId !== void 0 && entry.ownerId !== filter3.ownerId) {
    return false;
  }
  if (filter3.state === "queued") {
    return false;
  }
  if (filter3.state === "running") {
    return entry.state === "running" || entry.state === "starting";
  }
  return true;
}
function parseNumericShellId(shellId) {
  if (!/^\d+$/.test(shellId)) {
    return void 0;
  }
  const value = Number(shellId);
  if (!Number.isInteger(value) || value < 0 || value > 4294967295) {
    return void 0;
  }
  return value;
}
function watchEventQueuedBytes(event) {
  return event.type === "chunk" ? event.chunk.data.byteLength : 0;
}
function isDroppableWatchEvent(event) {
  return event.type === "chunk";
}
var SESSION_SHELL_OUTPUT_RING_BYTES, BACKPRESSURE_RATIO, DEFAULT_DEMO_COMMAND, OutputRing, SessionShellOutputRegistry, EventQueue;