var init_private_inference_usage_outbox = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-usage-outbox.js"() {
    "use strict";

    import_node_crypto51 = require("node:crypto");
    init_dist();
    init_private_inference_pb();
    init_esm3();
    init_zod();
    PRIVATE_INFERENCE_USAGE_FLUSH_METRIC = "agent_host.private_inference.usage_flush";
    PREFIX = "private-inference-usage/v1/";
    BATCH_SIZE = 50;
    BATCH_BYTES = 512 * 1024;
    LEASE_MS = 6e4;
    REQUEST_MS = 2e4;
    POLL_MS = 3e4;
    RETRY_MS = 1e3;
    MAX_RETRY_MS = 3e5;
    coordinationSchema = external_exports.object({
      token: external_exports.string().min(1),
      expiresAt: external_exports.number().finite(),
      retryAt: external_exports.number().finite(),
      failures: external_exports.number().int().min(0).max(10)
    });
    TURN_SEGMENT = "~turn";
    PrivateInferenceUsageOutbox = class {
      constructor(options2) {
        this.options = options2;
        this.disposed = false;
        this.identityVersion = 0;
        this.flushAgain = false;
      }
      start() {
        if (this.disposed || this.identitySubscription !== void 0) {
          return;
        }
        this.identitySubscription = this.options.backend.onDidChangeIdentity(() => {
          this.identityVersion++;
          this.cancelRequest?.();
          this.schedule(0);
        });
        this.schedule(0);
      }
      enqueue(identity, invocation) {
        if (invocation.usageUuid.length === 0 || invocation.invocationId.length === 0) {
          throw new Error("Private inference usage requires a complete identity");
        }
        this.enqueueRecord(identity, {
          kind: "invocation",
          value: invocation
        });
      }
      enqueueTurn(identity, turn) {
        if (turn.usageUuid.length === 0) {
          throw new Error("Private inference turn outcome requires a usage id");
        }
        this.enqueueRecord(identity, {
          kind: "turn",
          value: turn
        });
      }
      enqueueRecord(identity, record3) {
        if (this.disposed) {
          throw new Error("Private inference usage outbox is disposed");
        }
        if (identity.authId.length === 0 || identity.backendUrl.length === 0) {
          throw new Error("Private inference usage requires a complete identity");
        }
        if (recordBytes(record3) > BATCH_BYTES) {
          throw new Error("Private inference usage record exceeds batch size");
        }
        const key = recordKey2(identity, record3);
        const json2 = record3.value.toJsonString();
        this.options.store.transaction(() => {
          const existing = this.options.store.items.get(key);
          if (existing !== void 0 && existing !== json2) {
            throw new Error(`Conflicting private inference usage ${record3.kind}`);
          }
          if (existing === void 0) {
            this.options.store.items.set(key, json2);
          }
        });
        this.start();
        this.schedule(0);
      }
      flush() {
        if (this.disposed) {
          return Promise.resolve();
        }
        if (this.inFlight !== void 0) {
          return this.inFlight;
        }
        this.start();
        this.cancelScheduled();
        this.flushAgain = false;
        let delay3 = RETRY_MS;
        this.inFlight = this.flushOnce().then(nextDelay => {
          delay3 = nextDelay;
        }).finally(() => {
          this.inFlight = void 0;
          this.schedule(this.flushAgain ? 0 : delay3);
        });
        return this.inFlight;
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.identitySubscription?.dispose();
        this.identitySubscription = void 0;
        this.cancelScheduled();
        this.cancelRequest?.();
        this.cancelRequest = void 0;
      }
      async flushOnce() {
        const [ctx, cancel] = createContext().withTimeoutAndCancel(REQUEST_MS);
        this.cancelRequest = cancel;
        const identityVersion = this.identityVersion;
        let lease;
        try {
          const identity = await runUntilCanceled(ctx, () => this.options.backend.getIdentity());
          if (ctx.canceled) {
            throw ctx.reason;
          }
          if (identity === void 0 || this.options.store.items.keys(partition("pending", identity)).length === 0) {
            return POLL_MS;
          }
          const claim = this.claimLease(identity);
          if ("waitMs" in claim) {
            return claim.waitMs;
          }
          lease = claim;
          const batch = this.readBatch(identity);
          if (ctx.canceled || Date.now() >= lease.expiresAt) {
            throw new Error("Private inference usage flush lease expired");
          }
          const sent = batch.length > 0;
          if (sent) {
            await runUntilCanceled(ctx, () => this.options.backend.reportUsage(identity, toRequest(batch), ctx.signal));
          }
          if (ctx.canceled) {
            throw ctx.reason;
          }
          this.settleLease(lease, batch);
          if (sent) {
            this.countFlush("sent");
          }
          return sent ? 0 : POLL_MS;
        } catch (error3) {
          if (this.disposed) {
            return POLL_MS;
          }
          let delay3 = RETRY_MS;
          if (lease !== void 0) {
            try {
              delay3 = this.settleLease(lease);
            } catch (storeError) {
              this.options.onError(storeError);
            }
          }
          if (identityVersion !== this.identityVersion) {
            this.countFlush("superseded");
            return 0;
          }
          this.countFlush("failed", flushFailureReason(error3));
          this.options.onError(error3);
          return delay3;
        } finally {
          cancel();
          this.cancelRequest = void 0;
        }
      }
      readCoordination(key) {
        return coordinationSchema.optional().parse(this.options.store.items.get(key));
      }
      claimLease(identity) {
        const key = partition("coordination", identity);
        return this.options.store.transaction(() => {
          const previous = this.readCoordination(key);
          const now2 = Date.now();
          const availableAt = Math.max(previous?.expiresAt ?? 0, previous?.retryAt ?? 0);
          if (availableAt > now2) {
            return {
              waitMs: Math.min(POLL_MS, availableAt - now2)
            };
          }
          const next = {
            token: (0, import_node_crypto51.randomUUID)(),
            expiresAt: now2 + LEASE_MS,
            retryAt: 0,
            failures: previous?.failures ?? 0
          };
          this.options.store.items.set(key, next);
          return {
            key,
            token: next.token,
            expiresAt: next.expiresAt
          };
        });
      }
      readBatch(identity) {
        const batch = [];
        let bytes = 0;
        const keys = this.options.store.items.keys(partition("pending", identity)).slice(0, BATCH_SIZE);
        for (const key of keys) {
          const json2 = this.options.store.items.get(key);
          if (json2 === void 0) {
            continue;
          }
          if (typeof json2 !== "string") {
            throw new Error("Invalid private inference usage record");
          }
          const record3 = decodeRecord(key, json2);
          if (recordKey2(identity, record3) !== key) {
            throw new Error("Private inference usage record identity mismatch");
          }
          const size = recordBytes(record3);
          if (size > BATCH_BYTES) {
            throw new Error("Private inference usage record exceeds batch size");
          }
          if (bytes + size > BATCH_BYTES) {
            break;
          }
          bytes += size;
          batch.push({
            key,
            json: json2,
            record: record3
          });
        }
        return batch;
      }
      settleLease(lease, acknowledged) {
        return this.options.store.transaction(() => {
          const current = this.readCoordination(lease.key);
          const now2 = Date.now();
          if (current?.token !== lease.token || current.expiresAt <= now2) {
            return 0;
          }
          if (acknowledged !== void 0) {
            for (const record3 of acknowledged) {
              const stored = this.options.store.items.get(record3.key);
              if (stored === void 0) {
                continue;
              }
              if (stored !== record3.json) {
                throw new Error("Private inference usage changed during upload");
              }
              this.options.store.items.delete(record3.key);
            }
            this.options.store.items.delete(lease.key);
            return 0;
          }
          const delay3 = Math.min(MAX_RETRY_MS, RETRY_MS * 2 ** current.failures);
          this.options.store.items.set(lease.key, {
            ...current,
            expiresAt: 0,
            retryAt: now2 + delay3,
            failures: Math.min(10, current.failures + 1)
          });
          return delay3;
        });
      }
      schedule(delay3) {
        if (this.disposed) {
          return;
        }
        if (this.inFlight !== void 0) {
          this.flushAgain = true;
          return;
        }
        const at2 = Date.now() + delay3;
        if (this.scheduled !== void 0 && this.scheduled.at <= at2) {
          return;
        }
        this.cancelScheduled();
        const [ctx, cancel] = createContext().withTimeoutAndCancel(delay3);
        const scheduled = {
          at: at2,
          cancel
        };
        this.scheduled = scheduled;
        void wait(ctx).then(() => {
          if (this.scheduled !== scheduled || this.disposed) {
            return;
          }
          this.scheduled = void 0;
          void this.flush().catch(this.options.onError);
        });
      }
      cancelScheduled() {
        const scheduled = this.scheduled;
        this.scheduled = void 0;
        scheduled?.cancel();
      }
      countFlush(outcome, reason) {
        try {
          this.options.metrics?.increment?.({
            stat: PRIVATE_INFERENCE_USAGE_FLUSH_METRIC,
            value: 1,
            tags: reason === void 0 ? {
              outcome
            } : {
              outcome,
              reason
            }
          });
        } catch (error3) {
          this.options.onError(error3);
        }
      }
    };
  }
});
function turnListeners() {
  const globalState = globalThis;
  let listeners = globalState[TURN_LISTENERS];
  if (listeners === void 0) {
    listeners = new Set();
    globalState[TURN_LISTENERS] = listeners;
  }
  return listeners;
}
function notifyAgentStoreConversationTurn(agentId, phase) {
  for (const listener of turnListeners()) {
    try {
      listener(agentId, phase);
    } catch {}
  }
}
var TURN_LISTENERS;
var init_conversation_turn_bridge = __esm({
  "../agent-store/sync/dist/conversation-turn-bridge.js"() {
    "use strict";

    TURN_LISTENERS = Symbol.for("cursor.agentStoreConversationTurnListeners");
  }
});
function withTurnRequestIdLineage(ctx, lineage) {
  let next = ctx;
  if (lineage.requestId !== void 0) {
    next = next.with(requestIdKey, lineage.requestId);
  }
  if (lineage.parentRequestId !== void 0) {
    next = next.with(parentRequestIdKey, lineage.parentRequestId);
  }
  if (lineage.rootParentRequestId !== void 0) {
    next = next.with(rootParentRequestIdKey, lineage.rootParentRequestId);
  }
  return next;
}
function withAgentHostTurnClient(ctx, clientInstanceId) {
  return ctx.with(agentHostTurnClientKey, clientInstanceId);
}
function getAgentHostTurnClient(ctx) {
  return ctx.get(agentHostTurnClientKey);
}
function hostedChildLineageFromArgs(ctx, args, fallback3, resumedDescendant) {
  const callerRequestId = getRequestId(ctx) ?? fallback3?.requestId;
  const liveRoot = getRootParentRequestId(ctx) ?? fallback3?.rootParentRequestId ?? callerRequestId;
  let rootParentRequestId = liveRoot;
  if (resumedDescendant !== void 0 && rootParentRequestId === void 0) {
    rootParentRequestId = resumedDescendant.rootSessionId;
  }
  return {
    subagentTypeName: args.subagentType || void 0,
    parentAgentToolCallId: args.toolCallId || void 0,
    directMetaParentChildSubagent: args.directMetaParentChildSubagent === true,
    parentRequestId: resumedDescendant?.parentRequestId ?? callerRequestId,
    rootParentRequestId
  };
}
var agentHostTurnClientKey;
var init_hosted_child_lineage = __esm({
  "../agent-host/dist/engine/hosted-child-lineage.js"() {
    "use strict";

    init_request_id();
    init_dist();
    agentHostTurnClientKey = createKey(Symbol.for("@anysphere/agent-host/turnClientInstanceId"), void 0);
  }
});
var callingConversationStreamMetadataKey;
var init_calling_conversation_stream_metadata = __esm({
  "../agent-host/dist/agentAdapter/shared/calling-conversation-stream-metadata.js"() {
    "use strict";

    init_dist();
    callingConversationStreamMetadataKey = createKey(Symbol.for("cursor.agentStreamMetadata"), void 0);
  }
});
function resolveLlmGatewayCredentialConfigFromEnv(env) {
  if (CLOUD_ENV_MARKERS.some(([name17, value]) => env[name17] === value)) {
    return void 0;
  }
  const helperCommand = env[LLM_GATEWAY_HELPER_COMMAND_ENV]?.trim();
  if (!helperCommand) {
    return void 0;
  }
  const ttlRaw = env[LLM_GATEWAY_HELPER_TTL_MS_ENV]?.trim();
  const parsedTtl = ttlRaw === void 0 || ttlRaw === "" ? Number.NaN : Number(ttlRaw);
  const ttlMs = Number.isFinite(parsedTtl) && parsedTtl > 0 && parsedTtl <= MAX_LLM_GATEWAY_HELPER_TTL_MS ? parsedTtl : DEFAULT_LLM_GATEWAY_HELPER_TTL_MS;
  return {
    helperCommand,
    ttlMs
  };
}
var LLM_GATEWAY_HELPER_COMMAND_ENV, CLOUD_ENV_MARKERS, LLM_GATEWAY_HELPER_TTL_MS_ENV, DEFAULT_LLM_GATEWAY_HELPER_TTL_MS, MAX_LLM_GATEWAY_HELPER_TTL_MS;
var init_config_from_env = __esm({
  "../agent-host/dist/agentAdapter/llm-gateway-credential/config-from-env.js"() {
    "use strict";

    LLM_GATEWAY_HELPER_COMMAND_ENV = "CURSOR_LLM_GATEWAY_API_KEY_HELPER";
    CLOUD_ENV_MARKERS = [["IS_CLOUD_AGENT", "true"], ["EVERYSPHERE_DEV_IN_CLOUD", "1"]];
    LLM_GATEWAY_HELPER_TTL_MS_ENV = "CURSOR_LLM_GATEWAY_API_KEY_HELPER_TTL_MS";
    DEFAULT_LLM_GATEWAY_HELPER_TTL_MS = 5 * 60 * 1e3;
    MAX_LLM_GATEWAY_HELPER_TTL_MS = 60 * 60 * 1e3;
  }
});
function describeExit(code, signal) {
  if (code !== null) {
    return `exit code ${code}`;
  }
  return signal !== null ? `signal ${signal}` : "unknown exit status";
}
function formatRedactedStderr(stderr) {
  const trimmed = stderr.trim();
  if (!trimmed) {
    return "";
  }
  return `; stderr: ${redactPotentialSecrets(trimmed).slice(0, 1e3)}`;
}
function redactPotentialSecrets(value) {
  return value.replace(/[A-Za-z0-9_./+=-]{24,}/gu, "[redacted]");
}
var init_helper_subprocess_output = __esm({
  "../agent-host/dist/agentAdapter/llm-gateway-credential/helper-subprocess-output.js"() {
    "use strict";
  }
});
function runCredentialHelper(command, options2) {
  const trimmedCommand = command.trim();
  if (trimmedCommand === "") {
    return Promise.reject(new LlmGatewayCredentialError("LLM Gateway credential helper command must not be empty"));
  }
  if (options2.signal?.aborted === true) {
    return Promise.reject(new LlmGatewayCredentialError("LLM Gateway credential helper run was aborted"));
  }
  return new Promise((resolve31, reject2) => {
    const child = process.platform === "win32" ? (0, import_node_child_process17.spawn)("cmd.exe", ["/d", "/s", "/c", `"${trimmedCommand}"`], {
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      windowsVerbatimArguments: true
    }) : (0, import_node_child_process17.spawn)("/bin/sh", ["-c", trimmedCommand], {
      stdio: ["ignore", "pipe", "pipe"],
      detached: true
    });
    const stdoutChunks = [];
    const stderrChunks = [];
    let stdoutBytes = 0;
    let stderrBytes = 0;
    let settled = false;
    const fail2 = error3 => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer2);
      clearTimeout(graceTimer);
      options2.signal?.removeEventListener("abort", onSignalAbort);
      reject2(error3);
    };
    const killHelperTree = () => {
      if (process.platform === "win32") {
        if (child.pid !== void 0) {
          (0, import_node_child_process17.spawn)("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
            stdio: "ignore",
            windowsHide: true
          }).on("error", () => {
            child.kill("SIGKILL");
          });
        } else {
          child.kill("SIGKILL");
        }
        return;
      }
      if (child.pid !== void 0) {
        try {
          process.kill(-child.pid, "SIGKILL");
          return;
        } catch {}
      }
      child.kill("SIGKILL");
    };
    const killAndFail = error3 => {
      killHelperTree();
      child.stdout.destroy();
      child.stderr.destroy();
      fail2(error3);
    };
    const onSignalAbort = () => {
      killAndFail(new LlmGatewayCredentialError("LLM Gateway credential helper run was aborted"));
    };
    options2.signal?.addEventListener("abort", onSignalAbort, {
      once: true
    });
    let graceTimer;
    const timer2 = setTimeout(() => {
      if (child.exitCode === 0) {
        graceTimer = setTimeout(() => {
          if (settled) {
            return;
          }
          killAndFail(new LlmGatewayCredentialError("LLM Gateway credential helper exited successfully but left child processes holding stdout past the deadline; helper scripts must not let background children inherit stdout (for example, redirect them to /dev/null)"));
        }, SUCCESS_FLUSH_GRACE_MS);
        graceTimer.unref?.();
        return;
      }
      killAndFail(new LlmGatewayCredentialError(`LLM Gateway credential helper timed out after ${options2.timeoutMs}ms`));
    }, options2.timeoutMs);
    timer2.unref?.();
    child.stdout.on("data", chunk => {
      const buffer = Buffer.from(chunk);
      stdoutBytes += buffer.length;
      if (stdoutBytes > options2.maxOutputBytes) {
        killAndFail(new LlmGatewayCredentialError(`LLM Gateway credential helper exceeded the ${options2.maxOutputBytes}-byte output limit`));
        return;
      }
      stdoutChunks.push(buffer);
    });
    child.stderr.on("data", chunk => {
      if (stderrBytes >= MAX_BUFFERED_STDERR_BYTES) {
        return;
      }
      const buffer = Buffer.from(chunk);
      stderrBytes += buffer.length;
      stderrChunks.push(buffer);
    });
    child.on("error", error3 => {
      fail2(new LlmGatewayCredentialError("LLM Gateway credential helper failed to start", {
        cause: error3
      }));
    });
    child.on("close", (code, signal) => {
      if (settled) {
        return;
      }
      if (code === 0) {
        settled = true;
        clearTimeout(timer2);
        clearTimeout(graceTimer);
        options2.signal?.removeEventListener("abort", onSignalAbort);
        resolve31(Buffer.concat(stdoutChunks).toString("utf8"));
        return;
      }
      const stderr = Buffer.concat(stderrChunks).toString("utf8");
      fail2(new LlmGatewayCredentialError(`LLM Gateway credential helper exited unsuccessfully: ${describeExit(code, signal)}${formatRedactedStderr(stderr)}`));
    });
  });
}
var import_node_child_process17, SUCCESS_FLUSH_GRACE_MS, LlmGatewayCredentialError, MAX_BUFFERED_STDERR_BYTES;
var init_credential_helper = __esm({
  "../agent-host/dist/agentAdapter/llm-gateway-credential/credential-helper.js"() {
    "use strict";

    import_node_child_process17 = require("node:child_process");
    init_helper_subprocess_output();
    SUCCESS_FLUSH_GRACE_MS = 250;
    LlmGatewayCredentialError = class extends Error {
      constructor() {
        super(...arguments);
        this.name = "LlmGatewayCredentialError";
      }
    };
    MAX_BUFFERED_STDERR_BYTES = 8 * 1024;
  }
});
function createLlmGatewayCredentialProvider(config2, options2 = {}) {
  const now2 = options2.now ?? Date.now;
  const runHelper = options2.runHelper ?? runCredentialHelper;
  const timeoutMs = config2.timeoutMs ?? DEFAULT_CREDENTIAL_HELPER_TIMEOUT_MS;
  const maxOutputBytes = config2.maxOutputBytes ?? DEFAULT_CREDENTIAL_HELPER_MAX_OUTPUT_BYTES;
  let cached2;
  let inFlight;
  const refresh = async signal => {
    const output = await runHelper(config2.helperCommand, {
      timeoutMs,
      maxOutputBytes,
      signal
    });
    if (signal.aborted) {
      throw new LlmGatewayCredentialError("LLM Gateway credential helper run was cancelled");
    }
    const token = output.trim();
    if (token === "") {
      throw new LlmGatewayCredentialError("LLM Gateway credential helper produced empty output");
    }
    if (/[\r\n]/u.test(token)) {
      throw new LlmGatewayCredentialError("LLM Gateway credential helper produced multi-line output");
    }
    cached2 = {
      value: token,
      expiresAtMs: now2() + config2.ttlMs
    };
    return token;
  };
  return {
    getCredential({
      signal
    }) {
      if (signal.aborted) {
        return Promise.reject(new LlmGatewayCredentialError("LLM Gateway credential request was cancelled"));
      }
      if (cached2 !== void 0 && now2() < cached2.expiresAtMs) {
        return Promise.resolve(cached2.value);
      }
      if (inFlight === void 0) {
        const abort = new AbortController();
        const flight2 = {
          promise: refresh(abort.signal).finally(() => {
            if (inFlight === flight2) {
              inFlight = void 0;
            }
          }),
          waiters: 0,
          abort
        };
        inFlight = flight2;
      }
      const flight = inFlight;
      flight.waiters += 1;
      return raceWithSignal(flight.promise, signal, () => {
        flight.waiters -= 1;
        if (flight.waiters === 0) {
          flight.abort.abort();
          if (inFlight === flight) {
            inFlight = void 0;
          }
        }
      });
    }
  };
}
function raceWithSignal(run, signal, onAbandoned) {
  return new Promise((resolve31, reject2) => {
    const onAbort = () => {
      reject2(new LlmGatewayCredentialError("LLM Gateway credential request was cancelled"));
      onAbandoned();
    };
    signal.addEventListener("abort", onAbort, {
      once: true
    });
    run.then(value => {
      signal.removeEventListener("abort", onAbort);
      resolve31(value);
    }, error3 => {
      signal.removeEventListener("abort", onAbort);
      reject2(error3);
    });
  });
}
var DEFAULT_CREDENTIAL_HELPER_TIMEOUT_MS, DEFAULT_CREDENTIAL_HELPER_MAX_OUTPUT_BYTES;
var init_credential_provider = __esm({
  "../agent-host/dist/agentAdapter/llm-gateway-credential/credential-provider.js"() {
    "use strict";

    init_credential_helper();
    DEFAULT_CREDENTIAL_HELPER_TIMEOUT_MS = 1e4;
    DEFAULT_CREDENTIAL_HELPER_MAX_OUTPUT_BYTES = 1024 * 1024;
  }
});
function createLlmGatewayCredentialMinterFromEnv(env = process.env) {
  const config2 = resolveLlmGatewayCredentialConfigFromEnv(env);
  if (config2 === void 0) {
    return void 0;
  }
  const provider = createLlmGatewayCredentialProvider(config2);
  return async signal => ({
    bearerToken: await provider.getCredential({
      signal
    })
  });
}
var init_minter = __esm({
  "../agent-host/dist/agentAdapter/llm-gateway-credential/minter.js"() {
    "use strict";

    init_config_from_env();
    init_credential_provider();
  }
});
var AgentClientHostAdapter;
var init_agent_client_host_adapter = __esm({
  "../agent-host/dist/engine/agent-client-host-adapter.js"() {
    "use strict";

    init_conversation_turn_bridge();
    init_hosted_child_lineage();
    init_calling_conversation_stream_metadata();
    init_minter();
    AgentClientHostAdapter = class {
      constructor(client, options2 = {}) {
        this.client = client;
        this.mintLlmGatewayCredential = options2.llmGatewayCredential === "from-local-env" ? createLlmGatewayCredentialMinterFromEnv() : void 0;
      }
      async run(options2) {
        const mint = this.mintLlmGatewayCredential;
        const runOptions = mint === void 0 ? options2.runOptions : {
          ...options2.runOptions,
          mintLlmGatewayCredential: mint
        };
        const conversationId = options2.runOptions.conversationId;
        const ctx = withTurnRequestIdLineage(options2.ctx, {
          requestId: options2.runOptions.generationUUID,
          parentRequestId: options2.runOptions.parentRequestId,
          rootParentRequestId: options2.runOptions.rootParentRequestId
        }).with(callingConversationStreamMetadataKey, {
          conversationId,
          composerId: options2.runOptions.conversationGroupId ?? conversationId,
          requestId: options2.runOptions.generationUUID ?? "",
          modelName: options2.runOptions.requestedModel?.modelId ?? options2.modelDetails?.modelId ?? "",
          ...(options2.runOptions.parentAgentToolCallId ? {
            parentToolCallId: options2.runOptions.parentAgentToolCallId
          } : {})
        });
        notifyAgentStoreConversationTurn(conversationId, "start");
        try {
          await this.client.run(ctx, options2.conversationState, options2.action, options2.modelDetails, options2.interactionListener, options2.resources, options2.blobStore, options2.conversationActionManager, options2.checkpointHandler, options2.mcpTools, runOptions);
        } finally {
          notifyAgentStoreConversationTurn(conversationId, "end");
        }
      }
      dispose() {}
    };
  }
});
function turnRouteDisposition(decision) {
  switch (decision.runtime) {
    case "connect":
      return decision.disposition;
    case "managed-local":
      return "expected";
    case "fail":
      return "fail";
    default:
      {
        const _exhaustive = decision;
        throw new Error(`Unknown turn route decision: ${JSON.stringify(_exhaustive)}`);
      }
  }
}
var alwaysConnectRouter;
var init_turn_router = __esm({
  "../agent-host/dist/agentAdapter/shared/turn-router.js"() {
    "use strict";

    alwaysConnectRouter = () => ({
      runtime: "connect",
      reason: "managed-local-unavailable",
      disposition: "expected"
    });
  }
});
function refuseRestrictedConnect(options2, decision) {
  return decision.runtime === "connect" && options2.runOptions.toolRestriction !== void 0 ? {
    runtime: "fail",
    reason: TOOL_RESTRICTION_CONNECT_REFUSED_REASON,
    error: new ToolRestrictedBackendTurnError(decision.reason)
  } : decision;
}
function turnRouteLoop(decision) {
  switch (decision.runtime) {
    case "managed-local":
      return "local_loop";
    case "connect":
      return "nal";
    case "fail":
      return void 0;
    default:
      {
        const _exhaustive = decision;
        throw new Error(`Unknown turn route decision: ${JSON.stringify(_exhaustive)}`);
      }
  }
}
function withTurnRuntime(options2, runtime) {
  return {
    ...options2,
    ctx: options2.ctx.with(agentHostTurnRuntimeKey, runtime)
  };
}
function reportTurnRuntimeSelected(options2, runtime, reason, replacesEarlierRoute = false) {
  try {
    options2.runOptions.onTurnRuntimeSelected?.({
      runtime,
      reason,
      ...(replacesEarlierRoute ? {
        replacesEarlierRoute: true
      } : {})
    });
  } catch (error3) {
    logger121.warn(options2.ctx, "Turn runtime callback failed", {
      error: String(error3)
    });
  }
}
function turnLogFields(options2) {
  const requestedModelId = options2.runOptions.requestedModel?.modelId;
  const modelDetailsId = options2.modelDetails?.modelId;
  return {
    conversationId: options2.runOptions.conversationId,
    generationUUID: options2.runOptions.generationUUID,
    actionCase: options2.action.action.case,
    modelId: requestedModelId || modelDetailsId || void 0
  };
}
function observeLocalAttempt(inner) {
  let sawModelOutput = false;
  const echoedMessageIds = new Set();
  const delegate = sendUpdate => ({
    sendUpdate,
    query: inner.query.bind(inner),
    enqueuePostTurnEndedWork: inner.enqueuePostTurnEndedWork?.bind(inner),
    flushPostTurnEndedWork: inner.flushPostTurnEndedWork?.bind(inner)
  });
  return {
    listener: delegate((ctx, update) => {
      if (isModelOutputInteractionUpdate(update)) {
        sawModelOutput = true;
      } else if (update.message.case === "userMessageAppended") {
        const messageId = update.message.value.userMessage?.messageId;
        if (messageId) {
          echoedMessageIds.add(messageId);
        }
      }
      return inner.sendUpdate(ctx, update);
    }),
    sawModelOutput: () => sawModelOutput,
    listenerForRerun: () => delegate((ctx, update) => {
      if (update.message.case === "userMessageAppended" && echoedMessageIds.has(update.message.value.userMessage?.messageId ?? "")) {
        return Promise.resolve();
      }
      return inner.sendUpdate(ctx, update);
    })
  };
}
var logger121, LOCAL_LOOP_ENROLLMENT_DENIED_METRIC, LOCAL_LOOP_FALLBACK_MESSAGE, LOCAL_LOOP_FALLBACK_METRIC, LOCAL_LOOP_ROUTE_METRIC, TOOL_RESTRICTION_CONNECT_REFUSED_REASON, ToolRestrictedBackendTurnError, ENROLLMENT_DENIED_RERUN, RoutingHostAgentAdapter;
var init_routing_host_agent_adapter = __esm({
  "../agent-host/dist/agentAdapter/shared/routing-host-agent-adapter.js"() {
    "use strict";

    init_dist9();
    init_dist2();
    init_dist();
    init_local_loop_enrollment_denial();
    init_turn_router();
    init_turn_runtime_context();
    logger121 = createLogger("@anysphere/agent-host:turn-routing");
    LOCAL_LOOP_ENROLLMENT_DENIED_METRIC = "agent_host.local_loop.enrollment_denied";
    LOCAL_LOOP_FALLBACK_MESSAGE = "Local loop fell back to the backend loop for this turn";
    LOCAL_LOOP_FALLBACK_METRIC = "agent_host.local_loop.fallback";
    LOCAL_LOOP_ROUTE_METRIC = "agent_host.local_loop.route";
    TOOL_RESTRICTION_CONNECT_REFUSED_REASON = "tool-restriction-connect-refused";
    ToolRestrictedBackendTurnError = class extends NonRetriableError {
      constructor(routeReason) {
        super(`A turn that restricts its tools runs only on the local loop, and it was routed to the backend (${routeReason})`, {
          displayInfo: {
            title: "This turn's tool restriction needs the local loop",
            detail: `This turn limits the tools its agent may use, and only the local loop enforces that. It was routed to the backend loop (${routeReason}), so it was refused rather than run with every tool.`,
            isRetryable: false
          }
        });
      }
    };
    ENROLLMENT_DENIED_RERUN = {
      runtime: "connect",
      disposition: "expected",
      reason: "enrollment-denied"
    };
    RoutingHostAgentAdapter = class {
      constructor(connect3, route = alwaysConnectRouter, managedLocal, metrics, enrollmentLatch) {
        this.connect = connect3;
        this.route = route;
        this.managedLocal = managedLocal;
        this.metrics = metrics;
        this.enrollmentLatch = enrollmentLatch;
      }
      async run(options2) {
        const routed = await this.route(options2);
        const decision = refuseRestrictedConnect(options2, routed);
        const turn = turnLogFields(options2);
        logger121.info(options2.ctx, "Selected Agent Host turn runtime", {
          runtime: decision.runtime,
          disposition: turnRouteDisposition(decision),
          reason: decision.reason,
          ...(decision === routed ? {} : {
            connectReason: routed.reason
          }),
          ...turn
        });
        if (decision.runtime === "connect" && decision.disposition === "fallback") {
          logger121.warn(options2.ctx, LOCAL_LOOP_FALLBACK_MESSAGE, {
            reason: decision.reason,
            ...turn
          });
          this.count(options2.ctx, LOCAL_LOOP_FALLBACK_METRIC, {
            reason: decision.reason
          });
        }
        this.countRoute(options2, decision);
        switch (decision.runtime) {
          case "connect":
            return this.runOnConnect(options2, decision.reason);
          case "managed-local":
            {
              if (this.managedLocal === void 0) {
                throw new Error(`managed-local runtime selected (${decision.reason}) but no managed-local adapter exists`);
              }
              reportTurnRuntimeSelected(options2, "managed-local", decision.reason);
              if (this.enrollmentLatch === void 0) {
                return this.managedLocal.run(withTurnRuntime(options2, decision.runtime));
              }
              return this.runOnLocalLoop(options2, this.managedLocal, this.enrollmentLatch);
            }
          case "fail":
            reportTurnRuntimeSelected(options2, AGENT_HOST_TURN_REFUSED, decision.reason);
            throw decision.error;
          default:
            {
              const _exhaustive = decision;
              throw new Error(`Unknown turn route decision: ${JSON.stringify(_exhaustive)}`);
            }
        }
      }
      countRoute(options2, decision) {
        const loop = turnRouteLoop(decision);
        this.count(options2.ctx, LOCAL_LOOP_ROUTE_METRIC, {
          runtime: decision.runtime,
          disposition: turnRouteDisposition(decision),
          reason: decision.reason,
          ...(loop !== void 0 ? {
            loop
          } : {})
        });
      }
      runOnConnect(options2, routeReason, replacesEarlierRoute = false) {
        if (options2.runOptions.toolRestriction !== void 0) {
          throw new ToolRestrictedBackendTurnError(routeReason);
        }
        reportTurnRuntimeSelected(options2, "connect", routeReason, replacesEarlierRoute);
        return this.connect.run(withTurnRuntime(options2, "connect"));
      }
      async runOnLocalLoop(options2, managedLocal, latch) {
        const attempt = observeLocalAttempt(options2.interactionListener);
        try {
          await managedLocal.run(withTurnRuntime({
            ...options2,
            interactionListener: attempt.listener
          }, "managed-local"));
        } catch (error3) {
          if (!isLocalLoopEnrollmentDenial(error3)) {
            throw error3;
          }
          latch.recordDenial();
          const outcome = attempt.sawModelOutput() ? "failed_mid_turn" : "retried_on_connect";
          logger121.warn(options2.ctx, "Local loop refused for this account", {
            outcome,
            ...turnLogFields(options2)
          });
          this.count(options2.ctx, LOCAL_LOOP_ENROLLMENT_DENIED_METRIC, {
            outcome
          });
          if (outcome === "failed_mid_turn") {
            throw new LocalLoopDeniedMidTurnError(error3);
          }
          options2.conversationActionManager.resetStream();
          const rerun = refuseRestrictedConnect(options2, ENROLLMENT_DENIED_RERUN);
          this.countRoute(options2, rerun);
          if (rerun.runtime === "fail") {
            reportTurnRuntimeSelected(options2, AGENT_HOST_TURN_REFUSED, rerun.reason, true);
            throw rerun.error;
          }
          return this.runOnConnect({
            ...options2,
            interactionListener: attempt.listenerForRerun()
          }, rerun.reason, true);
        }
      }
      count(ctx, stat25, tags) {
        try {
          this.metrics?.increment?.({
            stat: stat25,
            value: 1,
            tags
          });
        } catch (error3) {
          logger121.warn(ctx, "Local loop counter emission failed", {
            stat: stat25,
            error: String(error3)
          });
        }
      }
      dispose() {
        let firstError;
        try {
          this.managedLocal?.dispose();
        } catch (error3) {
          firstError = error3;
        }
        try {
          this.connect.dispose();
        } catch (error3) {
          firstError ??= error3;
        }
        if (firstError !== void 0) {
          throw firstError;
        }
      }
    };
  }
});
function activeCloudSubagentStorePreparers() {
  const existing = Reflect.get(globalThis, ACTIVE_CLOUD_SUBAGENT_STORE_PREPARERS);
  if (existing instanceof Set) {
    return existing;
  }
  const preparers = new Set();
  Reflect.set(globalThis, ACTIVE_CLOUD_SUBAGENT_STORE_PREPARERS, preparers);
  return preparers;
}
function getActiveCloudSubagentStorePreparer() {
  return activeCloudSubagentStorePreparers().values().next().value;
}
var ACTIVE_CLOUD_SUBAGENT_STORE_PREPARERS;
var init_cloud_subagent = __esm({
  "../agent-store/sync/dist/cloud-subagent.js"() {
    "use strict";

    ACTIVE_CLOUD_SUBAGENT_STORE_PREPARERS = Symbol.for("anysphere.agent-store-sync.cloud-subagent-store-preparers.v1");
  }
});
function cloudRequestOptions(ctx, requestId) {
  return {
    signal: ctx.signal,
    headers: {
      "X-Request-ID": requestId,
      "X-Amzn-Trace-Id": `Root=${requestId}`
    }
  };
}