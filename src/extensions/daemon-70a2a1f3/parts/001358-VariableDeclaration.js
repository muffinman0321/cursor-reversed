var init_native_cloud_subagent = __esm({
  "../agent-host/dist/engine/cloud-subagent/native-cloud-subagent.js"() {
    "use strict";

    import_node_crypto52 = require("node:crypto");
    init_cloud_subagent();
    init_dist2();
    init_dist();
    init_agent_pb();
    init_requested_model_pb();
    init_background_composer_pb();
    init_dist3();
    init_esm3();
    init_error_message();
    init_background_composer_rpc();
    init_repository_resolver();
    AGENT_HOST_CLOUD_CREATE_OUTCOME_UNKNOWN_ERROR_NAME = "AgentHostCloudCreateOutcomeUnknownError";
    CLOUD_TERMINAL_STREAM_BASE_RETRY_MS = 1e3;
    CLOUD_TERMINAL_STREAM_MAX_RETRY_MS = 3e4;
    CLOUD_TERMINAL_STREAM_MAX_RETRIES_WITHOUT_PROGRESS = 8;
    CLOUD_TERMINAL_SUMMARY_MAX_PENDING_ATTEMPTS = 8;
    CLOUD_TERMINAL_STREAM_INACTIVITY_MS = 75e3;
    CLOUD_ENVIRONMENT_REPO_PREFERENCE_TTL_MS = 6e4;
    CLOUD_ENVIRONMENT_LIST_TIMEOUT_MS = 5e3;
    CloudTerminalStateError = class extends Error {};
    CloudFollowupSubmitError = class extends Error {};
    CloudSummaryPendingError = class extends Error {};
    CloudSummaryUnavailableError = class extends Error {};
    NativeCloudSubagentCreatorImpl = class {
      constructor(options2) {
        this.options = options2;
        this.creationByIdentity = new Map();
        this.createInFlight = new Map();
      }
      async resolveCloudEnvironmentRepoPreference(ctx) {
        const cached2 = this.cloudEnvironmentRepoPreferenceCache;
        if (cached2 !== void 0 && Date.now() < cached2.expiresAtMs) {
          return cached2.preference;
        }
        const inFlight = this.cloudEnvironmentRepoPreferenceInFlight;
        if (inFlight !== void 0) {
          return waitForCaller(inFlight, ctx);
        }
        const fetchPromise = this.fetchCloudEnvironmentRepoPreference().finally(() => {
          if (this.cloudEnvironmentRepoPreferenceInFlight === fetchPromise) {
            this.cloudEnvironmentRepoPreferenceInFlight = void 0;
          }
        });
        this.cloudEnvironmentRepoPreferenceInFlight = fetchPromise;
        return waitForCaller(fetchPromise, ctx);
      }
      async fetchCloudEnvironmentRepoPreference() {
        const now2 = Date.now();
        let preference;
        const [rpcCtx, cancelRpc] = createContext().withTimeoutAndCancel(CLOUD_ENVIRONMENT_LIST_TIMEOUT_MS);
        try {
          const client = await this.options.backend.backgroundComposerClientProvider();
          const environments = [];
          let pageToken;
          do {
            const response = await client.listEnvironments(new ListEnvironmentsRequest({
              includeEnvironmentJson: false,
              ...(pageToken === void 0 ? {} : {
                pageToken
              })
            }), {
              signal: rpcCtx.signal
            });
            environments.push(...response.environments);
            pageToken = response.hasMore && response.nextPageToken ? response.nextPageToken : void 0;
          } while (pageToken !== void 0);
          preference = cloudEnvironmentRepoPreference(environments);
        } catch (error3) {
          this.options.nativeCloudSubagents.logWarning?.(`Cloud environment lookup failed; resolving repositories without environment preference: ${String(error3)}`);
          preference = void 0;
        } finally {
          cancelRpc();
        }
        this.cloudEnvironmentRepoPreferenceCache = {
          preference,
          expiresAtMs: now2 + CLOUD_ENVIRONMENT_REPO_PREFERENCE_TTL_MS
        };
        return preference;
      }
      async create(ctx, args) {
        if (args.resumeAgentId !== void 0 || args.forkAgentId !== void 0 || args.continuationConfig !== void 0) {
          throw new Error("Native cloud subagent creator only handles fresh creations.");
        }
        const parentConversationId = args.parentConversationId?.trim();
        const toolCallId = args.toolCallId.trim();
        if (!parentConversationId || !toolCallId) {
          throw new Error("Cloud subagent creation requires parent conversation and tool call IDs.");
        }
        const identity = `${parentConversationId}\0${toolCallId}`;
        const bcId = deriveLocalTaskSubagentComposerBcId({
          parentConversationId,
          parentToolCallId: toolCallId
        });
        const existing = this.creationByIdentity.get(identity);
        if (existing?.status === "created") {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: existing.status,
            agentId: existing.bcId,
            toolCallId
          });
          return existing.bcId;
        }
        if (existing?.status === "uncertain") {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: existing.status,
            agentId: existing.bcId,
            toolCallId
          });
          throw existing.error;
        }
        const inFlight = this.createInFlight.get(identity);
        if (inFlight !== void 0) {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "create-replay", {
            status: "in-flight",
            toolCallId
          });
          return waitForCaller(inFlight, ctx);
        }
        this.creationByIdentity.set(identity, {
          status: "reserved",
          bcId
        });
        const maxMode = this.options.backend.getParentEffectiveMaxMode(parentConversationId);
        const createPromise = this.start(ctx, args, parentConversationId, toolCallId, bcId, maxMode).then(agentId => {
          this.creationByIdentity.set(identity, {
            status: "created",
            bcId: agentId
          });
          return agentId;
        }).catch(error3 => {
          if (error3 instanceof CloudCreateOutcomeUnknownError) {
            this.creationByIdentity.set(identity, {
              status: "uncertain",
              bcId,
              error: error3
            });
          } else {
            this.creationByIdentity.delete(identity);
          }
          throw error3;
        });
        this.createInFlight.set(identity, createPromise);
        try {
          return await createPromise;
        } finally {
          if (this.createInFlight.get(identity) === createPromise) {
            this.createInFlight.delete(identity);
          }
        }
      }
      async start(ctx, args, parentConversationId, toolCallId, bcId, maxMode) {
        throwIfCancelled(ctx);
        const sessionOptions = this.options.resolveSessionOptions(parentConversationId);
        if (sessionOptions === void 0) {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: "missing-session-options",
            agentId: bcId,
            toolCallId
          });
          throw new Error(`No agent-host session options for cloud subagent parent ${parentConversationId}.`);
        }
        const workspacePaths = sessionOptions.workspacePaths ?? [];
        if (workspacePaths.length === 0 || workspacePaths.some(workspacePath => workspacePath.trim().length === 0)) {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: "missing-workspace-roots",
            agentId: bcId,
            toolCallId
          });
          throw new Error(`No non-empty workspace roots for cloud subagent parent ${parentConversationId}.`);
        }
        const preferredRepos = await this.resolveCloudEnvironmentRepoPreference(ctx);
        throwIfCancelled(ctx);
        const repository = await resolveCloudSubagentRepositoryBinding({
          gitExecutor: this.options.gitExecutor,
          workspacePaths,
          requestedBaseBranch: args.cloudBaseBranch,
          ...(preferredRepos === void 0 ? {} : {
            preferredRepos
          })
        });
        throwIfCancelled(ctx);
        if (repository.kind === "fallback") {
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "preflight-error", {
            reason: repository.reason,
            agentId: bcId,
            toolCallId
          });
          throw new Error(describeCloudRepositoryPreflightFailure(repository.reason));
        }
        const owningProject = sessionOptions.owningProject;
        const owningProjectAgentId = owningProject?.projectAgentId.trim() || void 0;
        const preparedStoreIds = await prepareCloudSubagentStores({
          ctx,
          parentStoreId: parentConversationId,
          additionalStoreIds: owningProjectAgentId === void 0 ? [] : [owningProjectAgentId],
          preparer: this.options.resolveCloudSubagentStorePreparer?.(),
          logWarning: this.options.nativeCloudSubagents.logWarning
        });
        throwIfCancelled(ctx);
        const projectDetails = owningProject === void 0 ? void 0 : new ProjectDetails({
          ...(owningProject.projectName?.trim() ? {
            name: owningProject.projectName.trim()
          } : {}),
          subagent: new ProjectSubagentDetails({
            ...(owningProjectAgentId !== void 0 && preparedStoreIds.includes(owningProjectAgentId) ? {
              storeDir: `${AGENT_STORE_MOUNT_ROOT}/${owningProjectAgentId}`
            } : {})
          })
        });
        const teamId = this.options.backend.getTeamId();
        const resolvedModelParameters = await resolveEffectiveModelParameters({
          ctx,
          backend: this.options.backend,
          parentSessionId: parentConversationId,
          maxMode,
          args,
          logWarning: this.options.nativeCloudSubagents.logWarning
        });
        const request3 = new StartBackgroundComposerFromSnapshotRequest({
          bcId,
          snapshotNameOrId: repository.binding.repoUrl,
          devcontainerStartingPoint: new DevcontainerStartingPoint({
            url: repository.binding.fullRepoUrl,
            ref: repository.binding.baseBranch
          }),
          snapshotWorkspaceRootPath: CLOUD_AGENT_SINGLE_REPO_WORKSPACE_ROOT,
          returnImmediately: true,
          repoUrl: repository.binding.fullRepoUrl,
          source: BackgroundComposerSource.AS_SUBAGENT_FROM_LOCAL,
          autoBranch: true,
          baseBranch: repository.binding.baseBranch,
          conversationAction: buildNativeCloudUserMessageAction({
            prompt: args.prompt,
            messageId: toolCallId,
            selectedContext: args.selectedContext
          }),
          startingMessageType: StartingMessageType.USER_MESSAGE,
          addInitialMessageToResponses: true,
          repositoryInfo: {
            pathEncryptionKey: "",
            shouldSyncIndex: false
          },
          requestedModels: [buildNativeCloudRequestedModel(args, maxMode, resolvedModelParameters)],
          ...(teamId === void 0 ? {} : {
            teamId
          }),
          cloudSubagentParent: new CloudSubagentParentReference({
            parentAgentId: parentConversationId,
            parentToolCallId: toolCallId,
            parentAgentType: CloudSubagentParentAgentType.LOCAL,
            subagentTypeName: args.subagentType
          }),
          requestedAdditionalStoreIds: preparedStoreIds,
          projectDetails,
          skills: []
        });
        const requestId = (0, import_node_crypto52.randomUUID)();
        traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "native-start", {
          agentId: bcId,
          requestId,
          toolCallId,
          runInBackground: args.runInBackground
        });
        try {
          const response = await (await this.options.backend.backgroundComposerClientProvider()).startBackgroundComposerFromSnapshot(request3, cloudRequestOptions(ctx, requestId));
          const responseBcId = response.composer?.bcId || bcId;
          if (responseBcId !== bcId) {
            throw new CloudCreateOutcomeUnknownError(`Cloud subagent returned unexpected agent id: ${responseBcId}`);
          }
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "native-created", {
            agentId: bcId,
            requestId,
            toolCallId
          });
          return bcId;
        } catch (error3) {
          const connectError = normalizeConnectError(error3);
          traceCloudSubagent(this.options.nativeCloudSubagents.logTrace, "native-start-error", {
            agentId: bcId,
            requestId,
            errorName: error3 instanceof Error ? error3.name : typeof error3,
            code: Code[connectError.code],
            message: connectError.rawMessage.slice(0, 200)
          });
          if (error3 instanceof CloudCreateOutcomeUnknownError) {
            throw error3;
          }
          if (isDefinitiveCloudStartRejection(connectError)) {
            throw new Error(`Cloud subagent start was rejected by the server: ${connectError.rawMessage} (${Code[connectError.code]}; bcId ${bcId}, request ID ${requestId})`, {
              cause: error3
            });
          }
          throw new CloudCreateOutcomeUnknownError(`Cloud subagent start outcome is unknown (${Code[connectError.code]}: ${connectError.rawMessage}; bcId ${bcId}, request ID ${requestId})`, error3);
        }
      }
    };
    CloudCreateOutcomeUnknownError = class extends Error {
      constructor(message, cause) {
        super(message, cause === void 0 ? void 0 : {
          cause
        });
        this.name = AGENT_HOST_CLOUD_CREATE_OUTCOME_UNKNOWN_ERROR_NAME;
      }
    };
  }
});
function createDefaultModelDetails(modelId = DEFAULT_MODEL_ID) {
  return new ModelDetails2({
    modelId,
    displayModelId: modelId,
    displayName: modelId,
    displayNameShort: modelId,
    aliases: []
  });
}
var DEFAULT_MODEL_ID;
var init_default_model = __esm({
  "../agent-host/dist/engine/default-model.js"() {
    "use strict";

    init_agent_pb();
    DEFAULT_MODEL_ID = "composer-2.5-fast";
  }
});
var RequestContextOverlayMailbox;
var init_request_context_overlay_mailbox = __esm({
  "../agent-host/dist/engine/request-context-overlay-mailbox.js"() {
    "use strict";

    init_dist();
    RequestContextOverlayMailbox = class {
      constructor() {
        this.entries = new Map();
        this.lastByComposer = new Map();
      }
      expect(requestId) {
        const entry = this.entry(requestId);
        entry.expected = true;
      }
      isExpected(requestId) {
        return this.entries.get(requestId)?.expected === true;
      }
      offer(requestId, overlay2) {
        const entry = this.entry(requestId);
        entry.overlay = overlay2;
        const waiters = entry.waiters.splice(0);
        for (const waiter of waiters) {
          waiter.resolve(overlay2);
        }
      }
      peek(requestId) {
        return this.entries.get(requestId)?.overlay;
      }
      recordLast(composerId, overlay2) {
        this.lastByComposer.set(composerId, overlay2);
      }
      last(composerId) {
        return this.lastByComposer.get(composerId);
      }
      awaitOverlay(requestId, timeoutMs) {
        const existing = this.entries.get(requestId)?.overlay;
        if (existing !== void 0) {
          return Promise.resolve(existing);
        }
        if (timeoutMs !== void 0 && timeoutMs <= 0) {
          return Promise.resolve(void 0);
        }
        const entry = this.entry(requestId);
        return new Promise(resolve31 => {
          let settled = false;
          let cancelDeadline;
          const finish = overlay2 => {
            if (settled) {
              return;
            }
            settled = true;
            cancelDeadline?.();
            resolve31(overlay2);
          };
          const waiter = {
            resolve: finish
          };
          entry.waiters.push(waiter);
          if (timeoutMs === void 0) {
            return;
          }
          const [deadline, cancel] = createContext().withTimeoutAndCancel(timeoutMs);
          cancelDeadline = cancel;
          deadline.signal.addEventListener("abort", () => {
            const index = entry.waiters.indexOf(waiter);
            if (index >= 0) {
              entry.waiters.splice(index, 1);
            }
            finish(void 0);
          }, {
            once: true
          });
        });
      }
      forget(requestId) {
        const entry = this.entries.get(requestId);
        if (entry === void 0) {
          return;
        }
        this.entries.delete(requestId);
        for (const waiter of entry.waiters) {
          waiter.resolve(void 0);
        }
      }
      entry(requestId) {
        const existing = this.entries.get(requestId);
        if (existing !== void 0) {
          return existing;
        }
        const created = {
          expected: false,
          overlay: void 0,
          waiters: []
        };
        this.entries.set(requestId, created);
        return created;
      }
    };
  }
});
var DEFAULT_LOCAL_SUBAGENT_MAX_RUNNING, LocalSubagentRunSlots;
var init_subagent_run_settings = __esm({
  "../agent-host/dist/engine/subagent-run-settings.js"() {
    "use strict";

    DEFAULT_LOCAL_SUBAGENT_MAX_RUNNING = 32;
    LocalSubagentRunSlots = class {
      constructor() {
        this.runningCount = 0;
      }
      tryAcquire(maxRunning) {
        if (this.runningCount >= maxRunning) {
          return void 0;
        }
        this.runningCount += 1;
        let released = false;
        return () => {
          if (released) {
            return;
          }
          released = true;
          this.runningCount -= 1;
        };
      }
    };
  }
});
var MANAGED_LOCAL_RETRY_IDENTITY;
var init_managed_local_retry_identity = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-retry-identity.js"() {
    "use strict";

    MANAGED_LOCAL_RETRY_IDENTITY = {
      logTag: "managed_local_agent_retries",
      reconnectEndpoint: "InferenceService.RunInference"
    };
  }
});
function withoutCodePrefix(message, code) {
  const prefix = `[${codeToString(code)}]`;
  if (message === prefix) {
    return "";
  }
  return message.startsWith(`${prefix} `) ? message.slice(prefix.length + 1) : message;
}
var init_connect_code_prefix = __esm({
  "../agent-host/dist/harness/connect-code-prefix.js"() {
    "use strict";

    init_protocol_connect();
  }
});
var MAX_SEAM_FRAME_BYTES;
var init_seam_frame_bytes = __esm({
  "../agent-host/dist/harness/seam-frame-bytes.js"() {
    "use strict";

    MAX_SEAM_FRAME_BYTES = 4294967295;
  }
});
function lendSeamRunOptions(attempt, options2) {
  const {
    action
  } = attempt;
  const advisory = toUint32StallDetectorTimeoutMs(options2.stallDetectorConfig?.advisoryTimeoutMs);
  const fail2 = toUint32StallDetectorTimeoutMs(options2.stallDetectorConfig?.failTimeoutMs);
  const turnedOffModelIds = options2.privateInferenceTurnedOffModelIds ?? [];
  const headers = {
    ...Object.fromEntries(Object.entries(attempt.headers).filter(([name17]) => !SEAM_HEADERS.has(name17.toLowerCase()))),
    ...(advisory === void 0 ? {} : {
      [SEAM_STALL_ADVISORY_TIMEOUT_HEADER]: String(advisory)
    }),
    ...(fail2 === void 0 ? {} : {
      [SEAM_STALL_FAIL_TIMEOUT_HEADER]: String(fail2)
    }),
    ...(options2.replaceRe2js === true ? {
      [SEAM_AGENT_REPLACE_RE2JS_HEADER]: "1"
    } : {}),
    ...(turnedOffModelIds.length === 0 ? {} : {
      [SEAM_PRIVATE_INFERENCE_TURNED_OFF_MODELS_HEADER]: turnedOffModelIds.map(encodeURIComponent).join(",")
    })
  };
  if (!isSubagentRun(options2)) {
    return {
      action,
      headers
    };
  }
  const copy = action.clone();
  const target = getRequestContextAction(copy);
  if (target === void 0) {
    return {
      action,
      headers
    };
  }
  copy.requestContextParts = void 0;
  target.requestContext = new RequestContext({
    customSubagents: options2.customSubagents ?? [],
    customSubagentsInfoComplete: true,
    ...(options2.projectFolder === void 0 ? {} : {
      env: new RequestContextEnv({
        projectFolder: options2.projectFolder
      })
    })
  });
  return {
    action: copy,
    headers: {
      ...headers,
      [SEAM_LENT_CONTEXT_HEADER]: "1"
    }
  };
}
function takeSeamRunOptions(request3, header) {
  const target = header.has(SEAM_LENT_CONTEXT_HEADER) && request3.action !== void 0 ? getRequestContextAction(request3.action) : void 0;
  const lent = target?.requestContext;
  if (target !== void 0) {
    target.requestContext = void 0;
  }
  const customSubagents = lent === void 0 || lent.customSubagentsInfoComplete === false || lent.customSubagents.length === 0 ? void 0 : lent.customSubagents;
  const projectFolder = lent?.env?.projectFolder || void 0;
  const advisoryTimeoutMs = headerTimeoutMs(header, SEAM_STALL_ADVISORY_TIMEOUT_HEADER);
  const failTimeoutMs = headerTimeoutMs(header, SEAM_STALL_FAIL_TIMEOUT_HEADER);
  const stallDetectorConfig = {
    ...(advisoryTimeoutMs === void 0 ? {} : {
      advisoryTimeoutMs
    }),
    ...(failTimeoutMs === void 0 ? {} : {
      failTimeoutMs
    })
  };
  const turnedOffModelIds = headerModelIds(header, SEAM_PRIVATE_INFERENCE_TURNED_OFF_MODELS_HEADER);
  return {
    ...(customSubagents === void 0 ? {} : {
      customSubagents
    }),
    ...(projectFolder === void 0 ? {} : {
      projectFolder
    }),
    ...(Object.keys(stallDetectorConfig).length === 0 ? {} : {
      stallDetectorConfig
    }),
    ...(header.get(SEAM_AGENT_REPLACE_RE2JS_HEADER) === "1" ? {
      replaceRe2js: true
    } : {}),
    ...(turnedOffModelIds.length === 0 ? {} : {
      privateInferenceTurnedOffModelIds: turnedOffModelIds
    })
  };
}
function headerTimeoutMs(header, name17) {
  const value = header.get(name17);
  return value !== null && /^\d{1,10}$/.test(value) ? Number(value) : void 0;
}
function headerModelIds(header, name17) {
  const value = header.get(name17);
  if (value === null || value === "") {
    return [];
  }
  return value.split(",").flatMap(encoded => {
    try {
      const modelId = decodeURIComponent(encoded);
      return modelId === "" ? [] : [modelId];
    } catch {
      return [];
    }
  });
}
var SEAM_LENT_CONTEXT_HEADER, SEAM_STALL_ADVISORY_TIMEOUT_HEADER, SEAM_STALL_FAIL_TIMEOUT_HEADER, SEAM_AGENT_REPLACE_RE2JS_HEADER, SEAM_PRIVATE_INFERENCE_TURNED_OFF_MODELS_HEADER, SEAM_HEADERS;
var init_seam_run_options = __esm({
  "../agent-host/dist/harness/seam-run-options.js"() {
    "use strict";

    init_dist9();
    init_request_context_exec_pb();
    SEAM_LENT_CONTEXT_HEADER = "x-local-loop-lent-context";
    SEAM_STALL_ADVISORY_TIMEOUT_HEADER = "x-local-loop-stall-advisory-ms";
    SEAM_STALL_FAIL_TIMEOUT_HEADER = "x-local-loop-stall-fail-ms";
    SEAM_AGENT_REPLACE_RE2JS_HEADER = "x-local-loop-agent-replace-re2js";
    SEAM_PRIVATE_INFERENCE_TURNED_OFF_MODELS_HEADER = "x-local-loop-private-inference-turned-off-models";
    SEAM_HEADERS = new Set([SEAM_LENT_CONTEXT_HEADER, SEAM_STALL_ADVISORY_TIMEOUT_HEADER, SEAM_STALL_FAIL_TIMEOUT_HEADER, SEAM_AGENT_REPLACE_RE2JS_HEADER, SEAM_PRIVATE_INFERENCE_TURNED_OFF_MODELS_HEADER]);
  }
});
function replaceFile(target, text4) {
  fs22.mkdirSync(path47.dirname(target), {
    recursive: true
  });
  const temp = `${target}.${process.pid}.${Date.now().toString(36)}`;
  try {
    fs22.writeFileSync(temp, text4);
    fs22.renameSync(temp, target);
  } catch (error3) {
    fs22.rmSync(temp, {
      force: true
    });
    throw error3;
  }
}
function readFileIfPresent(file) {
  try {
    return fs22.readFileSync(file, "utf8");
  } catch (error3) {
    if (isErrnoCode(error3, "ENOENT")) {
      return void 0;
    }
    throw error3;
  }
}
var fs22, path47;
var init_replace_file = __esm({
  "../agent-host/dist/harness/replace-file.js"() {
    "use strict";

    fs22 = __toESM(require("node:fs"), 1);
    path47 = __toESM(require("node:path"), 1);
    init_errno();
  }
});
function parseSidecar(schema2, value, {
  where,
  noun
}) {
  const result = schema2.safeParse(value);
  if (!result.success) {
    const issue2 = result.error.issues[0];
    const at2 = issue2 === void 0 ? "" : ` at ${issue2.path.join(".") || "<root>"}`;
    throw new Error(`${where}: invalid ${noun}${at2}: ${issue2?.message ?? "unknown"}`);
  }
  return result.data;
}
function readSidecarIfPresent(file, parse10) {
  const text4 = readFileIfPresent(file);
  return text4 === void 0 ? void 0 : parse10(JSON.parse(text4), file);
}
function replaceJsonFile(file, value) {
  replaceFile(file, `${JSON.stringify(value, null, 2)}
`);
}
var sha256HexString;
var init_sidecar_codec = __esm({
  "../agent-host/dist/harness/sidecar-codec.js"() {
    "use strict";

    init_zod();
    init_replace_file();
    sha256HexString = external_exports.string().regex(/^[0-9a-f]{64}$/, "is not a sha256 hex digest");
  }
});
function parseLastServed(parsed, where) {
  return parseSidecar(lastServedSchema, parsed, {
    where,
    noun: "last-served record"
  });
}
function lastServedPath(rootDir) {
  return path48.join(rootDir, LAST_SERVED_FILE);
}
function writeLastServed(rootDir, record3) {
  replaceJsonFile(lastServedPath(rootDir), record3);
}
function readLastServed(rootDir) {
  return readSidecarIfPresent(lastServedPath(rootDir), parseLastServed);
}
function clearLastServed(rootDir) {
  fs23.rmSync(lastServedPath(rootDir), {
    force: true
  });
}
var fs23, path48, LAST_SERVED_FILE, LAST_SERVED_SCHEMA, lastServedSchema;
var init_last_served = __esm({
  "../agent-host/dist/harness/last-served.js"() {
    "use strict";

    fs23 = __toESM(require("node:fs"), 1);
    path48 = __toESM(require("node:path"), 1);
    init_zod();
    init_sidecar_codec();
    LAST_SERVED_FILE = "last-served.json";
    LAST_SERVED_SCHEMA = 1;
    lastServedSchema = external_exports.object({
      schema: external_exports.literal(LAST_SERVED_SCHEMA),
      generation: sha256HexString,
      label: external_exports.string(),
      builtAt: external_exports.string().optional(),
      servedAt: external_exports.string(),
      pid: external_exports.number().int().nonnegative()
    });
  }
});
function hostDescriptorPath(rootDir, pid = process.pid) {
  return path49.join(rootDir, HOSTS_DIR, `${pid}.json`);
}
function writeHostDescriptor(rootDir, descriptor) {
  replaceJsonFile(hostDescriptorPath(rootDir, descriptor.pid), descriptor);
}
function removeHostDescriptor(rootDir) {
  try {
    fs24.rmSync(hostDescriptorPath(rootDir));
    return true;
  } catch (error3) {
    if (isErrnoCode(error3, "ENOENT")) {
      return false;
    }
    throw error3;
  }
}
var fs24, path49, HOSTS_DIR, HOST_DESCRIPTOR_SCHEMA, hostDescriptorSchema;
var init_host_descriptor = __esm({
  "../agent-host/dist/harness/host-descriptor.js"() {
    "use strict";

    fs24 = __toESM(require("node:fs"), 1);
    path49 = __toESM(require("node:path"), 1);
    init_zod();
    init_errno();
    init_sidecar_codec();
    HOSTS_DIR = "hosts";
    HOST_DESCRIPTOR_SCHEMA = 1;
    hostDescriptorSchema = external_exports.object({
      schema: external_exports.literal(HOST_DESCRIPTOR_SCHEMA),
      pid: external_exports.number().int().nonnegative(),
      writtenAt: external_exports.string(),
      enabledBy: external_exports.enum(["gate", "env"]),
      interfaceRevision: external_exports.number().int(),
      requiredCapabilities: external_exports.array(external_exports.string()),
      natives: external_exports.array(external_exports.string()),
      clientVersion: external_exports.string().optional(),
      floor: external_exports.object({
        generation: external_exports.string(),
        label: external_exports.string(),
        builtAt: external_exports.string().optional(),
        commit: external_exports.string().optional(),
        source: external_exports.enum(["floor", "static"])
      }),
      timing: external_exports.object({
        pollIntervalMs: external_exports.number().nullable(),
        requestIdleTimeoutMs: external_exports.number().nullable()
      }).optional()
    });
  }
});
function attemptsDir(rootDir) {
  return path50.join(rootDir, ATTEMPTS_DIR);
}
function attemptsPath(rootDir, pid) {
  return path50.join(attemptsDir(rootDir), `${pid}.json`);
}
function writeAttempts(rootDir, record3) {
  if (record3.attempts.length === 0) {
    removeAttempts(rootDir, record3.pid);
    return;
  }
  replaceJsonFile(attemptsPath(rootDir, record3.pid), record3);
}
function removeAttempts(rootDir, pid) {
  fs25.rmSync(attemptsPath(rootDir, pid), {
    force: true
  });
}
function readAllAttempts(rootDir) {
  let names3;
  try {
    names3 = fs25.readdirSync(attemptsDir(rootDir));
  } catch (error3) {
    if (isErrnoCode(error3, "ENOENT")) {
      return {
        records: [],
        unreadable: []
      };
    }
    throw error3;
  }
  const records2 = [];
  const unreadable = [];
  for (const name17 of names3) {
    if (!/^\d+\.json$/.test(name17)) {
      continue;
    }
    const file = path50.join(attemptsDir(rootDir), name17);
    try {
      const text4 = readFileIfPresent(file);
      if (text4 === void 0) {
        continue;
      }
      const result = attemptsSchema.safeParse(JSON.parse(text4));
      if (!result.success || `${result.data.pid}.json` !== name17) {
        unreadable.push(`${file}: not an attempts record for its pid`);
        continue;
      }
      const {
        reportedBy,
        ...rest
      } = result.data;
      records2.push({
        ...rest,
        ...(reportedBy === void 0 ? {} : {
          reportedBy
        })
      });
    } catch (error3) {
      unreadable.push(`${file}: ${errorMessage(error3)}`);
    }
  }
  return {
    records: records2,
    unreadable
  };
}
function isProcessAlive(pid) {
  if (pid === process.pid) {
    return true;
  }
  try {
    process.kill(pid, 0);
    return true;
  } catch (error3) {
    return !isErrnoCode(error3, "ESRCH");
  }
}
var fs25, path50, ATTEMPTS_DIR, ATTEMPTS_SCHEMA, attemptsSchema;
var init_attempts = __esm({
  "../agent-host/dist/harness/attempts.js"() {
    "use strict";

    fs25 = __toESM(require("node:fs"), 1);
    path50 = __toESM(require("node:path"), 1);
    init_zod();
    init_errno();
    init_error_message();
    init_replace_file();
    init_sidecar_codec();
    ATTEMPTS_DIR = "attempts";
    ATTEMPTS_SCHEMA = 1;
    attemptsSchema = external_exports.object({
      schema: external_exports.literal(ATTEMPTS_SCHEMA),
      pid: external_exports.number().int().positive(),
      attempts: external_exports.array(external_exports.object({
        generation: sha256HexString,
        install: external_exports.string(),
        phase: external_exports.enum(["evaluate", "turn"]),
        since: external_exports.string()
      })),
      reportedBy: external_exports.number().int().positive().optional()
    });
  }
});
function servingDir(rootDir) {
  return path51.join(rootDir, SERVING_DIR);
}
function servingPath(rootDir, pid) {
  return path51.join(servingDir(rootDir), `${pid}.json`);
}
function writeServing(rootDir, generations) {
  const record3 = {
    schema: SERVING_SCHEMA,
    pid: process.pid,
    writtenAt: new Date().toISOString(),
    generations: [...generations].sort()
  };
  replaceJsonFile(servingPath(rootDir, process.pid), record3);
}
function removeServing(rootDir) {
  fs26.rmSync(servingPath(rootDir, process.pid), {
    force: true
  });
}
var fs26, path51, SERVING_DIR, SERVING_SCHEMA, servingSchema;
var init_serving = __esm({
  "../agent-host/dist/harness/serving.js"() {
    "use strict";

    fs26 = __toESM(require("node:fs"), 1);
    path51 = __toESM(require("node:path"), 1);
    init_zod();
    init_sidecar_codec();
    SERVING_DIR = "serving";
    SERVING_SCHEMA = 1;
    servingSchema = external_exports.object({
      schema: external_exports.literal(SERVING_SCHEMA),
      pid: external_exports.number().int().nonnegative(),
      writtenAt: external_exports.string(),
      generations: external_exports.array(sha256HexString)
    });
  }
});
function selectionModuleOf(manifest) {
  return {
    mainVersion: manifest.mainVersion,
    builtAt: manifest.builtAt,
    rollback: manifest.kind === "rollback"
  };
}
function lastServedModule({
  versionsDir,
  generation
}) {
  if (generation === void 0 || !/^[A-Za-z0-9._-]+$/.test(generation)) {
    return void 0;
  }
  try {
    return selectionModuleOf(readManifest3(path52.join(versionsDir, generation)));
  } catch {
    return void 0;
  }
}
function builtAfterCut(module2, client) {
  return module2.major > client.major || module2.major === client.major && module2.minor > client.minor;
}
function notOlder(module2, moduleVersion, client) {
  return module2.rollback === true || moduleVersion === void 0 || compareClientVersions(moduleVersion, client) >= 0;
}
function packedFresh(clientAt, module2, lastServed) {
  const packedAt2 = Date.parse(module2.builtAt);
  return packedAt2 >= clientAt && (lastServed === void 0 || packedAt2 >= Date.parse(lastServed.builtAt));
}
function selectionRefusal(client, module2, {
  lastServed
} = {}) {
  const clientAt = client.builtAt === void 0 ? Number.NaN : Date.parse(client.builtAt);
  if (Number.isNaN(clientAt)) {
    return void 0;
  }
  const floorProblem = floorOrderProblem({
    candidateBuiltAt: module2.builtAt,
    floorBuiltAt: client.builtAt
  });
  const clientVersion = client.version === void 0 ? void 0 : parseClientVersion(client.version);
  if (clientVersion === void 0) {
    return floorProblem === void 0 ? void 0 : {
      check: "floor",
      message: floorProblem
    };
  }
  const moduleVersion = module2.mainVersion === void 0 ? void 0 : parseClientVersion(module2.mainVersion);
  if (packedFresh(clientAt, module2, lastServed) && notOlder(module2, moduleVersion, clientVersion)) {
    return void 0;
  }
  if (clientVersion.pre !== void 0) {
    if (floorProblem !== void 0) {
      return {
        check: "floor",
        message: floorProblem
      };
    }
    if (!notOlder(module2, moduleVersion, clientVersion)) {
      return {
        check: "older",
        message: `records ${module2.mainVersion}, older than this client's ${client.version}, and is not a rollback`
      };
    }
    return void 0;
  }
  if (moduleVersion === void 0) {
    return {
      check: "floor",
      message: floorProblem ?? `packed ${module2.builtAt}, before the module this client last served (packed ${lastServed?.builtAt})`
    };
  }
  if (!builtAfterCut(moduleVersion, clientVersion)) {
    return {
      check: "before_cut",
      message: `records ${module2.mainVersion}, from before the ${clientVersion.major}.${clientVersion.minor} release branch was cut; this client's built-in module already has that code`
    };
  }
  return void 0;
}
var path52, CLOCK_SKEW_MINUTES, CLOCK_SKEW_MS;
var init_module_selection = __esm({
  "../agent-host/dist/harness/module-selection.js"() {
    "use strict";

    path52 = __toESM(require("node:path"), 1);
    init_manifest();
    CLOCK_SKEW_MINUTES = 5;
    CLOCK_SKEW_MS = CLOCK_SKEW_MINUTES * 6e4;
  }
});
function revertedPath(rootDir) {
  return path53.join(rootDir, REVERTED_FILE);
}
function readReverted(rootDir) {
  return readSidecarIfPresent(revertedPath(rootDir), (value, file) => parseSidecar(revertedSchema, value, {
    where: file,
    noun: "reverted record"
  }));
}
function holds(revert, now2) {
  const at2 = Date.parse(revert.revertedAt);
  return !Number.isNaN(at2) && at2 <= now2 && now2 - at2 < REVERT_HOLD_MS;
}
function recordRevert(rootDir, earlier, revert, now2) {
  const reverts = [...earlier.filter(each => each.generation !== revert.generation && holds(each, now2)), revert].slice(-REVERTS_KEPT);
  const record3 = {
    schema: REVERTED_SCHEMA,
    reverts
  };
  replaceJsonFile(revertedPath(rootDir), record3);
}
function heldBy(record3, {
  install,
  clientVersion,
  now: now2
}) {
  return record3?.reverts.find(revert => revert.install === install && revert.clientVersion === clientVersion && holds(revert, now2));
}
var path53, REVERTED_FILE, REVERTED_SCHEMA, REVERT_HOLD_MS, REVERTS_KEPT, revertSchema, revertedSchema;
var init_reverted = __esm({
  "../agent-host/dist/harness/reverted.js"() {
    "use strict";

    path53 = __toESM(require("node:path"), 1);
    init_zod();
    init_sidecar_codec();
    REVERTED_FILE = "reverted.json";
    REVERTED_SCHEMA = 1;
    REVERT_HOLD_MS = 24 * 60 * 60 * 1e3;
    REVERTS_KEPT = 16;
    revertSchema = external_exports.object({
      generation: sha256HexString,
      label: external_exports.string(),
      install: external_exports.string(),
      clientVersion: external_exports.string().optional(),
      revertedAt: external_exports.string(),
      trigger: external_exports.string(),
      pid: external_exports.number().int().nonnegative()
    });
    revertedSchema = external_exports.object({
      schema: external_exports.literal(REVERTED_SCHEMA),
      reverts: external_exports.array(revertSchema)
    });
  }
});
var CRASH_LOOP_WINDOW_MS, CRASH_LOOP_ATTEMPTS, HarnessCrashGuard;