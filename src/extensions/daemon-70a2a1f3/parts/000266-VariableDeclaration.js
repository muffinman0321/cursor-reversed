var init_ttl_cache = __esm({
  "../utils/dist/ttl-cache.js"() {
    "use strict";

    TTLCache = class _TTLCache {
      constructor({
        ttlMs,
        now: now2 = Date.now
      }) {
        this.entries = new Map();
        this.ttlMs = typeof ttlMs === "function" ? ttlMs : _TTLCache.validated(ttlMs);
        this.now = now2;
      }
      static validated(ttlMs) {
        if (!Number.isFinite(ttlMs) || ttlMs <= 0) {
          throw new Error(`TTL cache requires a positive ttlMs, got ${ttlMs}`);
        }
        return () => ttlMs;
      }
      get(key) {
        const entry = this.entries.get(key);
        if (entry === void 0) {
          return void 0;
        }
        if (entry.expiresAtMs <= this.now()) {
          this.entries.delete(key);
          return void 0;
        }
        return entry.value;
      }
      has(key) {
        const entry = this.entries.get(key);
        if (entry === void 0) {
          return false;
        }
        if (entry.expiresAtMs <= this.now()) {
          this.entries.delete(key);
          return false;
        }
        return true;
      }
      set(key, value) {
        this.entries.set(key, {
          value,
          expiresAtMs: this.now() + this.ttlMs()
        });
      }
      delete(key) {
        return this.entries.delete(key);
      }
      clear() {
        this.entries.clear();
      }
    };
  }
});
function getIsoDateYearString(dateString) {
  if (dateString.length !== 10 || dateString[4] !== "-" || dateString[7] !== "-") {
    throw new Error(`Expected ISO date string, got: ${dateString}`);
  }
  return dateString.slice(0, 4);
}
function buildWebSearchYearGuidance(promptDateString) {
  const currentYear = getIsoDateYearString(promptDateString);
  const parsedYear = Number.parseInt(currentYear, 10);
  const previousYear = Number.isNaN(parsedYear) ? currentYear : String(parsedYear - 1);
  return `IMPORTANT - Use the correct year in search queries:
- Today's date is ${promptDateString}. You MUST use this year when searching for recent information, documentation, or current events.
- Example: If today is ${promptDateString} and the user asks for "latest React docs", search for "React documentation ${currentYear}", NOT "React documentation ${previousYear}"`;
}
var init_web_search_year_guidance = __esm({
  "../utils/dist/web-search-year-guidance.js"() {
    "use strict";
  }
});
var registeredCodec, hasWebpCodec, requireCodec, isWebp, readWebpDimensions, decodeWebp, encodeWebp;
var init_webp_codec = __esm({
  "../utils/dist/webp-codec.js"() {
    "use strict";

    hasWebpCodec = () => registeredCodec !== void 0;
    requireCodec = () => {
      if (registeredCodec === void 0) {
        throw new Error("webp codec not registered: registerWebpCodec() must be called by a Node server before decoding/encoding webp");
      }
      return registeredCodec;
    };
    isWebp = buffer => buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
    readWebpDimensions = buffer => {
      if (!isWebp(buffer) || buffer.length < 16) {
        return void 0;
      }
      const fourCC = buffer.toString("ascii", 12, 16);
      if (fourCC === "VP8 ") {
        if (buffer.length < 30 || buffer[23] !== 157 || buffer[24] !== 1 || buffer[25] !== 42) {
          return void 0;
        }
        return {
          width: (buffer[26] | buffer[27] << 8) & 16383,
          height: (buffer[28] | buffer[29] << 8) & 16383
        };
      }
      if (fourCC === "VP8L") {
        if (buffer.length < 25 || buffer[20] !== 47) {
          return void 0;
        }
        const bits = (buffer[21] | buffer[22] << 8 | buffer[23] << 16 | buffer[24] << 24) >>> 0;
        return {
          width: (bits & 16383) + 1,
          height: (bits >> 14 & 16383) + 1
        };
      }
      if (fourCC === "VP8X") {
        if (buffer.length < 30) {
          return void 0;
        }
        return {
          width: 1 + (buffer[24] | buffer[25] << 8 | buffer[26] << 16),
          height: 1 + (buffer[27] | buffer[28] << 8 | buffer[29] << 16)
        };
      }
      return void 0;
    };
    decodeWebp = data => requireCodec().decode(data);
    encodeWebp = bitmap => requireCodec().encode(bitmap);
  }
});
function buildPlacementShimScript({
  workloadCgroupDir,
  hopCwd
}) {
  const placeAndReset = `echo $$ 2>/dev/null > '${workloadCgroupDir}/cgroup.procs'; echo 0 2>/dev/null > /proc/$$/oom_score_adj; `;
  if (hopCwd !== void 0) {
    return placeAndReset + SPAWN_CWD_HOP_SCRIPT;
  }
  return `${placeAndReset}exec "$0" "$@"`;
}
function isUsableWorkloadCgroupDir(workloadCgroupDir) {
  try {
    if (!(0, import_node_fs6.statSync)(workloadCgroupDir).isDirectory()) {
      return false;
    }
    (0, import_node_fs6.accessSync)(`${workloadCgroupDir}/cgroup.procs`, import_node_fs6.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}
function resolveWorkloadPlacement(platform, workloadCgroupDir, isUsable = isUsableWorkloadCgroupDir) {
  if (platform !== "linux" || workloadCgroupDir === void 0 || !WORKLOAD_CGROUP_PATH_PATTERN.test(workloadCgroupDir) || workloadCgroupDir.includes("..") || !isUsable(workloadCgroupDir)) {
    return DIRECT_WORKLOAD_PLACEMENT;
  }
  return Object.freeze({
    kind: "armed",
    workloadCgroupDir,
    executable: "/bin/sh",
    argumentPrefix: Object.freeze(["-c", buildPlacementShimScript({
      workloadCgroupDir
    })])
  });
}
function isSpawnOptionsBag(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function restWithOptions(rest, options2) {
  return [options2, ...rest.slice(1)];
}
function resetReturnedChildPid(value, resetChildPid) {
  if (typeof value === "object" && value !== null && "pid" in value && typeof value.pid === "number") {
    resetChildPid(value.pid);
    return;
  }
  if (typeof value === "object" && value !== null && "child" in value && typeof value.child === "object" && value.child !== null && "pid" in value.child && typeof value.child.pid === "number") {
    resetChildPid(value.child.pid);
  }
}
function createSpawnWorkload(placement, resetChildPid = resetChildOomScoreAdj) {
  return function spawnWithPlacement(createProcess, command, args, ...rest) {
    const first = rest[0];
    const hopPlan = spawnCwdHopEnabled() && isSpawnOptionsBag(first) ? planSpawnCwdHop(command, args, first) : void 0;
    let createCommand = command;
    let createArgs = [...args];
    let createRest = rest;
    if (hopPlan?.hopped === true && hopPlan.hopCwd !== void 0) {
      createRest = restWithOptions(rest, hopPlan.options);
      if (placement.kind === "armed") {
        createCommand = "/bin/sh";
        createArgs = ["-c", buildPlacementShimScript({
          workloadCgroupDir: placement.workloadCgroupDir,
          hopCwd: hopPlan.hopCwd
        }), SPAWN_CWD_HOP_ARGV0, hopPlan.hopCwd, command, ...args];
      } else {
        createCommand = hopPlan.command;
        createArgs = hopPlan.args;
      }
    } else if (placement.kind === "armed") {
      createCommand = placement.executable;
      createArgs = [...placement.argumentPrefix, command, ...args];
    }
    let result;
    try {
      result = createProcess(createCommand, createArgs, ...createRest);
    } catch (error3) {
      if (hopPlan?.hopped === true && hopPlan.hopCwd !== void 0) {
        remapHoppedThrownError(error3, hopPlan.hopCwd);
      }
      throw error3;
    }
    resetReturnedChildPid(result, resetChildPid);
    if (hopPlan?.hopped === true && hopPlan.hopCwd !== void 0) {
      return remapHoppedSpawnResult(result, hopPlan.hopCwd);
    }
    return result;
  };
}
var import_node_fs6, WORKLOAD_CGROUP_ENV_VAR, WORKLOAD_CGROUP_PATH_PATTERN, DIRECT_WORKLOAD_PLACEMENT, capturedWorkloadPlacement, spawnWorkload;
var init_workload_spawn = __esm({
  "../utils/dist/workload-spawn.js"() {
    "use strict";

    import_node_fs6 = require("node:fs");
    init_oom_score_adj();
    init_safe_spawn_cwd();
    WORKLOAD_CGROUP_ENV_VAR = "CURSOR_WORKLOAD_CGROUP";
    WORKLOAD_CGROUP_PATH_PATTERN = /^\/sys\/fs\/cgroup\/[A-Za-z0-9_/.-]+$/;
    DIRECT_WORKLOAD_PLACEMENT = Object.freeze({
      kind: "direct"
    });
    capturedWorkloadPlacement = resolveWorkloadPlacement(process.platform, process.env[WORKLOAD_CGROUP_ENV_VAR]);
    spawnWorkload = createSpawnWorkload(capturedWorkloadPlacement);
  }
});
function slugifyPath(path57) {
  return path57.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function getProjectPath(homeDir, workspacePath) {
  const dirName = slugifyPath(workspacePath);
  return `${homeDir}/${CURSOR_PROJECTS_DIR}/${dirName}`;
}
function getSafeConversationId(conversationId) {
  let safe = encodeURIComponent(conversationId);
  safe = safe.replace(/%/g, "_");
  if (safe.length > MAX_CONVERSATION_ID_LENGTH) {
    safe = safe.slice(0, MAX_CONVERSATION_ID_LENGTH);
  }
  return safe;
}
var CURSOR_PROJECTS_DIR, TRANSCRIPTS_SUBDIR, MAX_CONVERSATION_ID_LENGTH;
var init_workspace_paths = __esm({
  "../utils/dist/workspace-paths.js"() {
    "use strict";

    CURSOR_PROJECTS_DIR = ".cursor/projects";
    TRANSCRIPTS_SUBDIR = "agent-transcripts";
    MAX_CONVERSATION_ID_LENGTH = 200;
  }
});
var init_dist3 = __esm({
  "../utils/dist/index.js"() {
    "use strict";

    init_admin_command_denylist();
    init_agent_links();
    init_app_secrets_request();
    init_async_iterator();
    init_canvas_path();
    init_command_glob();
    init_disposable();
    init_encoding();
    init_file_url();
    init_find_executable();
    init_forkable_iterable();
    init_gateway_request_id();
    init_git_provider_url();
    init_git_ref();
    init_local_pr_creation_forge();
    init_lru_cache();
    init_model_utils();
    init_path_matchers();
    init_path_utils();
    init_scan_roots();
    init_promise_extras();
    init_replayable_async_iterable();
    init_repo_url();
    init_result_formatting();
    init_safe_spawn_cwd();
    init_spawn_promise();
    init_fresh_uuid();
    init_terminal_allowlist();
    init_ttl_cache();
    init_web_search_year_guidance();
    init_webp_codec();
    init_workload_spawn();
    init_workspace_paths();
    init_writable_iterable();
  }
});
function createLabelMiddleware(options2) {
  const {
    backend,
    labels: middlewareLabels
  } = options2;
  function mergeLabels(providedLabels) {
    return {
      ...middlewareLabels,
      ...providedLabels
    };
  }
  return {
    record: (ctx, metric, value, labels) => {
      backend.record(ctx, metric, value, mergeLabels(labels));
    },
    increment: (ctx, metric, value, labels) => {
      backend.increment(ctx, metric, value, mergeLabels(labels));
    },
    gauge: (ctx, metric, value, labels) => {
      backend.gauge(ctx, metric, value, mergeLabels(labels));
    },
    histogram: (ctx, metric, value, labels) => {
      backend.histogram(ctx, metric, value, mergeLabels(labels));
    }
  };
}
var init_label_middleware = __esm({
  "../metrics/dist/label-middleware.js"() {
    "use strict";
  }
});
function getMetricsBackend(ctx) {
  return ctx.get(metricsKey);
}
function createCounter(name17, options2) {
  const handle = {
    name: name17,
    type: "counter",
    description: options2?.description,
    labelNames: options2?.labelNames
  };
  return {
    increment: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.increment(ctx, handle, value ?? 1, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
function createGauge(name17, options2) {
  const handle = {
    name: name17,
    type: "gauge",
    description: options2?.description,
    labelNames: options2?.labelNames
  };
  return {
    gauge: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.gauge(ctx, handle, value, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
function createHistogram(name17, options2) {
  const handle = {
    name: name17,
    type: "histogram",
    description: options2?.description,
    labelNames: options2?.labelNames
  };
  return {
    histogram: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.histogram(ctx, handle, value, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
var defaultMetricsBackend, metricsKey;
var init_dist4 = __esm({
  "../metrics/dist/index.js"() {
    "use strict";

    init_dist();
    init_label_middleware();
    defaultMetricsBackend = {
      record: () => {},
      increment: () => {},
      gauge: () => {},
      histogram: () => {}
    };
    metricsKey = createKey(Symbol("metricsBackend"), defaultMetricsBackend);
  }
});
function toHex(u8) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(u8).toString("hex");
  }
  let out = "";
  for (let i = 0; i < u8.length; i++) {
    out += HEX_LUT[u8[i]];
  }
  return out;
}
function fromHex(hex) {
  const clean = hex.trim().toLowerCase();
  if (clean.length % 2 !== 0) throw new Error("Invalid hex string length");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    out[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return out;
}
function toBase64(u8) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(u8).toString("base64");
  }
  let binary2 = "";
  for (let i = 0; i < u8.length; i++) {
    binary2 += String.fromCharCode(u8[i]);
  }
  return btoa(binary2);
}
var decoder, encoder, Utf8Serde, utf8Serde, ProtoSerde, HEX_LUT;
var init_serde = __esm({
  "../agent-kv/dist/serde.js"() {
    "use strict";

    decoder = new TextDecoder();
    encoder = new TextEncoder();
    Utf8Serde = class {
      serialize(value) {
        return encoder.encode(value);
      }
      deserialize(blob) {
        return decoder.decode(blob);
      }
      getBlobType() {
        return {
          kind: "string"
        };
      }
    };
    utf8Serde = new Utf8Serde();
    ProtoSerde = class {
      constructor(proto) {
        this.proto = proto;
      }
      serialize(value) {
        return value.toBinary();
      }
      deserialize(blob) {
        return this.proto.fromBinary(blob);
      }
      getBlobType() {
        return {
          kind: "proto",
          typeName: this.proto.typeName
        };
      }
    };
    HEX_LUT = Array.from({
      length: 256
    }, (_2, i) => i.toString(16).padStart(2, "0"));
  }
});
function isBlobDurable(blobStore, blobId) {
  return blobStore.isBlobDurable?.(blobId) ?? true;
}
function toUint8Array(b2) {
  const buffer = b2.buffer;
  if (typeof SharedArrayBuffer !== "undefined" && buffer instanceof SharedArrayBuffer) return new Uint8Array(b2);
  return new Uint8Array(buffer, b2.byteOffset, b2.byteLength);
}
async function getBlobId(blobData) {
  const hash = await crypto.subtle.digest("SHA-256", toUint8Array(blobData));
  return new Uint8Array(hash);
}
var inMemoryGetBlobLatency, inMemorySetBlobLatency, InMemoryBlobStore, InMemoryTypedStore;
var init_blob_store = __esm({
  "../agent-kv/dist/blob-store.js"() {
    "use strict";

    init_dist4();
    init_serde();
    inMemoryGetBlobLatency = createHistogram("agent_kv.in_memory.get_blob.duration_ms", {
      description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
    });
    inMemorySetBlobLatency = createHistogram("agent_kv.in_memory.set_blob.duration_ms", {
      description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
    });
    InMemoryBlobStore = class {
      constructor() {
        this.blobs = new Map();
      }
      getBlob(ctx, blobId) {
        const startTime = performance.now();
        try {
          const blob = this.blobs.get(toHex(blobId));
          return Promise.resolve(blob);
        } finally {
          const duration3 = performance.now() - startTime;
          inMemoryGetBlobLatency.histogram(ctx, duration3);
        }
      }
      setBlob(ctx, blobId, blobData) {
        const startTime = performance.now();
        try {
          this.blobs.set(toHex(blobId), blobData);
          return Promise.resolve();
        } finally {
          const duration3 = performance.now() - startTime;
          inMemorySetBlobLatency.histogram(ctx, duration3);
        }
      }
      setBlobLocallyOnly(ctx, blobId, blobData) {
        return this.setBlob(ctx, blobId, blobData);
      }
      flush(_ctx) {
        return Promise.resolve();
      }
    };
    InMemoryTypedStore = class {
      constructor() {
        this.store = new Map();
      }
      set(key, value) {
        this.store.set(key, value);
      }
      subscribe(_key, _listener) {
        return () => {};
      }
      get(key) {
        const value = this.store.get(key);
        if (value === void 0) {
          throw new Error(`Key ${String(key)} not found in store`);
        }
        return value;
      }
    };
  }
});
function recordMissingSubagentStateBlob(ctx, miss) {
  logger.warn(ctx, "Subagent state ref blob not found; restoring without its transcript", miss);
  subagentStateRefMissingBlob.increment(ctx, 1, {
    reader: miss.reader,
    fallback: miss.fallback
  });
}
async function resolveSubagentPersistedStates(ctx, state, blobStore) {
  const resolved = {
    ...(state.subagentStates ?? {})
  };
  const refEntries = Object.entries(state.subagentStateRefs ?? {});
  if (refEntries.length === 0) {
    return resolved;
  }
  const loads = await asyncMapValues(refEntries, async ([subagentId, blobId]) => {
    const blob = await blobStore.getBlob(ctx, blobId);
    if (blob === void 0) {
      return {
        kind: "missing",
        subagentId,
        blobIdHex: toHex(blobId)
      };
    }
    try {
      return {
        kind: "loaded",
        subagentId,
        state: SubagentPersistedState.fromBinary(blob)
      };
    } catch (error3) {
      return {
        kind: "failed",
        error: error3
      };
    }
  }, {
    max: SUBAGENT_STATE_BLOB_FETCH_CONCURRENCY
  });
  const firstFailedLoad = loads.find(load2 => load2.kind === "failed");
  if (firstFailedLoad !== void 0 && firstFailedLoad.kind === "failed") {
    throw firstFailedLoad.error;
  }
  for (const load2 of loads) {
    if (load2.kind === "loaded") {
      resolved[load2.subagentId] = load2.state;
    } else if (load2.kind === "missing") {
      const hasInline = resolved[load2.subagentId] !== void 0;
      recordMissingSubagentStateBlob(ctx, {
        reader: "resolve",
        fallback: hasInline ? "inline" : "dropped",
        subagentId: load2.subagentId,
        blobIdHex: load2.blobIdHex
      });
    }
  }
  return resolved;
}
var SUBAGENT_STATE_BLOB_FETCH_CONCURRENCY, logger, subagentStateRefMissingBlob;
var init_subagent_states = __esm({
  "../agent-kv/dist/subagent-states.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_agent_pb();
    init_dist3();
    init_serde();
    SUBAGENT_STATE_BLOB_FETCH_CONCURRENCY = 8;
    logger = createLogger("@anysphere/agent-kv:subagent-states");
    subagentStateRefMissingBlob = createCounter("agent_kv.subagent_state_ref.missing_blob", {
      description: "Subagent state refs whose blob was missing, counted per read until a checkpoint rewrites the ref. fallback=inline kept the entry saved beside the ref (usually a transcript-free summary), dropped omitted the subagent, superseded kept a newer in-memory state.",
      labelNames: ["reader", "fallback"]
    });
  }
});
function generateBlobEncryptionKeyHex() {
  const bytes = new Uint8Array(BLOB_ENCRYPTION_KEY_LENGTH_BYTES);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}
function isValidBlobEncryptionKeyHex(value) {
  return typeof value === "string" && value.length === BLOB_ENCRYPTION_KEY_LENGTH_BYTES * 2 && BLOB_ENCRYPTION_KEY_HEX_PATTERN.test(value);
}
async function deriveConversationStateFromStructure(ctx, structure, blobStore) {
  const newState = new ConversationState();
  const turns = [];
  const turnBlobs = structure.turns;
  for (const turnBlobId of turnBlobs) {
    const turnBlob = await blobStore.getBlob(ctx, turnBlobId);
    if (!turnBlob) continue;
    const turnStructure = conversationTurnStructureSerde.deserialize(turnBlob);
    let conversationTurn;
    switch (turnStructure.turn.case) {
      case "agentConversationTurn":
        {
          const agentTurnStructure = turnStructure.turn.value;
          const userMessageBlob = await blobStore.getBlob(ctx, agentTurnStructure.userMessage);
          if (!userMessageBlob) continue;
          const userMessage = userMessageSerde.deserialize(userMessageBlob);
          const steps = [];
          for (const stepBlobId of agentTurnStructure.steps) {
            const stepBlob = await blobStore.getBlob(ctx, stepBlobId);
            if (stepBlob) {
              const step = conversationStepSerde.deserialize(stepBlob);
              steps.push(step);
            }
          }
          const agentTurn = new AgentConversationTurn({
            userMessage,
            steps
          });
          conversationTurn = new ConversationTurn({
            turn: {
              case: "agentConversationTurn",
              value: agentTurn
            }
          });
          break;
        }
      case "shellConversationTurn":
        {
          const shellTurnStructure = turnStructure.turn.value;
          const shellCommandBlob = await blobStore.getBlob(ctx, shellTurnStructure.shellCommand);
          if (!shellCommandBlob) continue;
          const shellCommand = shellCommandSerde.deserialize(shellCommandBlob);
          const shellOutputBlob = await blobStore.getBlob(ctx, shellTurnStructure.shellOutput);
          if (!shellOutputBlob) continue;
          const shellOutput = shellOutputSerde.deserialize(shellOutputBlob);
          const shellTurn = new ShellConversationTurn({
            shellCommand,
            shellOutput
          });
          conversationTurn = new ConversationTurn({
            turn: {
              case: "shellConversationTurn",
              value: shellTurn
            }
          });
          break;
        }
    }
    if (!conversationTurn) continue;
    turns.push(conversationTurn);
  }
  newState.turns = turns;
  const todos = [];
  for (const todoBlobId of structure.todos) {
    const todoBlob = await blobStore.getBlob(ctx, todoBlobId);
    if (todoBlob) {
      const todo = todoItemSerde.deserialize(todoBlob);
      todos.push(todo);
    }
  }
  newState.todos = todos;
  if (structure.summary) {
    const summaryBlob = await blobStore.getBlob(ctx, structure.summary);
    if (summaryBlob) {
      const summary = conversationSummarySerde.deserialize(summaryBlob);
      newState.summary = summary;
    }
  }
  return newState;
}
var AgentModes, ApprovalModeSettings, BLOB_ENCRYPTION_KEY_LENGTH_BYTES, BLOB_ENCRYPTION_KEY_HEX_PATTERN, getDefaultAgentMetadata, agentModeSet, approvalModeSettingSet, todoItemSerde, userMessageSerde, conversationStepSerde, conversationTurnStructureSerde, conversationSummarySerde, shellCommandSerde, shellOutputSerde, AgentStore;
var init_agent_store = __esm({
  "../agent-kv/dist/agent-store.js"() {
    "use strict";

    init_agent_pb();
    init_todo_tool_pb();
    init_dist3();
    init_blob_store();
    init_serde();
    init_subagent_states();
    AgentModes = ["default", "plan", "debug", "search"];
    ApprovalModeSettings = ["allowlist", "unrestricted", "auto-review"];
    BLOB_ENCRYPTION_KEY_LENGTH_BYTES = 32;
    BLOB_ENCRYPTION_KEY_HEX_PATTERN = /^[0-9a-f]+$/;
    getDefaultAgentMetadata = agentId => ({
      agentId: agentId ?? crypto.randomUUID(),
      latestRootBlobId: new Uint8Array(),
      name: "New Agent",
      mode: "default",
      isRunEverything: false,
      approvalMode: void 0,
      createdAt: Date.now(),
      lastUsedModel: void 0,
      lastDebugServerPort: void 0,
      currentPlanUri: void 0,
      subagentInfo: void 0,
      blobEncryptionKey: generateBlobEncryptionKeyHex()
    });
    agentModeSet = new Set(AgentModes);
    approvalModeSettingSet = new Set(ApprovalModeSettings);
    todoItemSerde = new ProtoSerde(TodoItem);
    userMessageSerde = new ProtoSerde(UserMessage);
    conversationStepSerde = new ProtoSerde(ConversationStep);
    conversationTurnStructureSerde = new ProtoSerde(ConversationTurnStructure);
    conversationSummarySerde = new ProtoSerde(ConversationSummary);
    shellCommandSerde = new ProtoSerde(ShellCommand);
    shellOutputSerde = new ProtoSerde(ShellOutput);
    AgentStore = class {
      constructor(blobStore, metadataStore, options2 = {}) {
        this.blobStore = blobStore;
        this.metadataStore = metadataStore;
        this.serde = new ProtoSerde(ConversationStateStructure);
        this.conversationStateStructure = new ConversationStateStructure();
        this.fixedRootBlobId = options2.fixedRootBlobId;
      }
      subscribeToMetadata(key, callback) {
        return this.metadataStore.subscribe(key, () => {
          callback(this.metadataStore.get(key));
        });
      }
      setMetadata(key, value) {
        this.metadataStore.set(key, value);
      }
      getMetadata(key) {
        return this.metadataStore.get(key);
      }
      getId() {
        return this.getMetadata("agentId");
      }
      getBlobStore() {
        return this.blobStore;
      }
      getConversationStateStructure() {
        return this.conversationStateStructure;
      }
      async getLastRequestIdFromConversation(ctx) {
        const turns = this.conversationStateStructure.turns;
        if (turns.length === 0) return null;
        for (let i = turns.length - 1; i >= 0; i--) {
          const turnBlobId = turns[i];
          const turnBlob = await this.blobStore.getBlob(ctx, turnBlobId);
          if (!turnBlob) continue;
          const turnStructure = conversationTurnStructureSerde.deserialize(turnBlob);
          if (turnStructure.turn.case === "agentConversationTurn") {
            const requestId = turnStructure.turn.value.requestId;
            return requestId ?? null;
          }
        }
        return null;
      }
      async getFullConversation(ctx) {
        return this.deserializeConversationStateStructure(ctx, this.conversationStateStructure);
      }
      async deserializeConversationStateStructure(ctx, structure) {
        return deriveConversationStateFromStructure(ctx, structure, this.blobStore);
      }
      async getFullConversationWithSubagents(ctx) {
        const structureSnapshot = this.conversationStateStructure;
        const conversationState = await this.deserializeConversationStateStructure(ctx, structureSnapshot);
        const subagentStates = {};
        const persistedSubagentStates = await resolveSubagentPersistedStates(ctx, structureSnapshot, this.blobStore);
        for (const [agentId, persistedState] of Object.entries(persistedSubagentStates)) {
          if (persistedState.conversationState) {
            const subagentConversation = await this.deserializeConversationStateStructure(ctx, persistedState.conversationState);
            subagentStates[agentId] = {
              conversationState: subagentConversation,
              createdTimestampMs: persistedState.createdTimestampMs,
              lastUsedTimestampMs: persistedState.lastUsedTimestampMs,
              subagentType: persistedState.subagentType
            };
          }
        }
        return {
          conversationState,
          subagentStates
        };
      }
      getLatestCheckpoint() {
        return this.getConversationStateStructure();
      }
      async handleCheckpoint(ctx, checkpoint) {
        const bytes = this.serde.serialize(checkpoint);
        const blobId = this.fixedRootBlobId ?? (await getBlobId(bytes));
        await this.blobStore.setBlob(ctx, blobId, bytes);
        this.setMetadata("latestRootBlobId", blobId);
        this.conversationStateStructure = checkpoint;
      }
      async resetFromDb(ctx) {
        await this.tryResetFromDb(ctx);
      }
      async tryResetFromDb(ctx) {
        try {
          const rootBlobId = this.getMetadata("latestRootBlobId");
          if (!rootBlobId || rootBlobId.length === 0) {
            this.conversationStateStructure = new ConversationStateStructure();
            return false;
          }
          const bytes = await this.blobStore.getBlob(ctx, rootBlobId);
          if (!bytes) {
            this.conversationStateStructure = new ConversationStateStructure();
            return false;
          }
          const structure = this.serde.deserialize(bytes);
          this.conversationStateStructure = structure;
          return true;
        } catch (_e2) {
          this.conversationStateStructure = new ConversationStateStructure();
          return false;
        }
      }
      async dispose() {
        if (this.blobStore instanceof Disposable) {
          await this.blobStore.dispose();
        }
      }
    };
  }
});
function withBlobReadKind(ctx, kind) {
  return ctx.get(BLOB_READ_KIND_KEY) === kind ? ctx : ctx.with(BLOB_READ_KIND_KEY, kind);
}
function withDefaultBlobReadKind(ctx, kind) {
  return ctx.get(BLOB_READ_KIND_KEY) === void 0 ? ctx.with(BLOB_READ_KIND_KEY, kind) : ctx;
}
var BLOB_READ_KIND_KEY;
var init_blob_read_kind = __esm({
  "../agent-kv/dist/blob-read-kind.js"() {
    "use strict";

    init_dist();
    BLOB_READ_KIND_KEY = createKey(Symbol("blob-read-kind"), void 0);
  }
});
function formatMissingBlobSuffix(blobIdHexes) {
  if (blobIdHexes.length === 0) {
    return "";
  }
  const shown = blobIdHexes.slice(0, MAX_MESSAGE_BLOB_ID_HEXES).map(hex => hex.slice(0, MESSAGE_BLOB_ID_HEX_LENGTH));
  const label = blobIdHexes.length === 1 ? `missing blob ${shown[0]}` : `${blobIdHexes.length} missing blobs: ${shown.join(", ")}${blobIdHexes.length > shown.length ? ", \u2026" : ""}`;
  return ` (${label})`;
}
function isBlobNotFoundErrorNode(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  return error3 instanceof BlobNotFoundError || error3.isBlobNotFound === true || error3.name === "BlobNotFoundError";
}
function findBlobNotFoundError(error3) {
  let current = error3;
  for (let depth = 0; depth < MAX_CAUSE_CHAIN_DEPTH; depth++) {
    if (current === null || current === void 0) {
      return void 0;
    }
    if (isBlobNotFoundErrorNode(current)) {
      return current;
    }
    if (typeof current !== "object" || !("cause" in current)) {
      return void 0;
    }
    current = current.cause;
  }
  return void 0;
}
function isBlobNotFoundError(error3) {
  return findBlobNotFoundError(error3) !== void 0;
}
var CONVERSATION_DATA_MISSING_MESSAGE, MAX_MESSAGE_BLOB_ID_HEXES, MESSAGE_BLOB_ID_HEX_LENGTH, BlobNotFoundError, MAX_CAUSE_CHAIN_DEPTH;
var init_blob_not_found_error = __esm({
  "../agent-kv/dist/blob-not-found-error.js"() {
    "use strict";

    CONVERSATION_DATA_MISSING_MESSAGE = "This conversation's data is missing and can't be restored. Start a new chat to continue.";
    MAX_MESSAGE_BLOB_ID_HEXES = 3;
    MESSAGE_BLOB_ID_HEX_LENGTH = 12;
    BlobNotFoundError = class extends Error {
      constructor(blobIdHexes, options2) {
        super(`${CONVERSATION_DATA_MISSING_MESSAGE}${formatMissingBlobSuffix(blobIdHexes)}`, options2?.cause !== void 0 ? {
          cause: options2.cause
        } : void 0);
        this.isUsageError = true;
        this.isBlobNotFound = true;
        this.name = "BlobNotFoundError";
        this.blobIdHexes = [...blobIdHexes];
      }
    };
    MAX_CAUSE_CHAIN_DEPTH = 10;
  }
});
var logger2, cachedGetBlobLatency, cachedSetBlobLatency, cachedFlushLatency, cachedCacheBytes, cachedGetBlobResults, cachedNearbyDecryptErrors, cachedNearbyDecryptFallbackSuccess, encryptedGetBlobLatency, encryptedSetBlobLatency, NearbyBlobDecryptError, EncryptedBlobStore;