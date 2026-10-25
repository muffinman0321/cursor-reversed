function isAiServerServiceName(e) {
  return Object.prototype.hasOwnProperty.call(SERVICE_NAME_MAP_AISERVER_V1, e);
}
function isAgentServiceName(e) {
  return Object.prototype.hasOwnProperty.call(SERVICE_NAME_MAP_AGENT_V1, e);
}
function isOriginServiceName(e) {
  return Object.prototype.hasOwnProperty.call(SERVICE_NAME_MAP_ORIGIN_V1, e);
}
function isConnectTransportServiceName(e) {
  return isAiServerServiceName(e) || isAgentServiceName(e) || isOriginServiceName(e);
}
function resolveConnectTransportService(e) {
  if (isAiServerServiceName(e)) return SERVICE_NAME_MAP_AISERVER_V1[e];
  if (isAgentServiceName(e)) return SERVICE_NAME_MAP_AGENT_V1[e];
  if (isOriginServiceName(e)) return SERVICE_NAME_MAP_ORIGIN_V1[e];
  throw new Error(`Unknown Connect transport service: ${e}`);
}
var _RawBytesPreEncodedMessage = class Fn {
  static fromBinary(a) {
    return new Fn(a);
  }
  constructor(a) {
    this.rawBytes = a instanceof Fn ? a.rawBytes : a;
  }
  toBinary() {
    return this.rawBytes;
  }
  getType() {
    return Fn;
  }
};
_RawBytesPreEncodedMessage.typeName = "cursor.internal.RawBytesPreEncodedMessage", _RawBytesPreEncodedMessage.fields = {
  list: () => []
};
var RawBytesPreEncodedMessage = _RawBytesPreEncodedMessage,
  RAW_METHOD_MESSAGE_TYPES = {
    I: RawBytesPreEncodedMessage,
    O: RawBytesPreEncodedMessage
  };
function toRawBytesMethod(e) {
  for (const a of Object.keys(RAW_METHOD_MESSAGE_TYPES)) if (!(a in e)) throw new Error(`Connect MethodInfo shape changed: missing '${a}'`);
  return {
    ...e,
    ...RAW_METHOD_MESSAGE_TYPES
  };
}
function serializeErrorForCrossExtHost(e) {
  let a;
  if (e !== null && typeof e == "object") {
    const n = e,
      t = typeof n.message == "string" ? n.message : void 0,
      s = typeof n.rawMessage == "string" ? n.rawMessage : t;
    a = {
      name: typeof n.name == "string" ? n.name : void 0,
      message: t,
      rawMessage: s,
      code: n.code,
      metadata: n.metadata,
      details: n.details,
      cause: n.cause,
      stack: typeof n.stack == "string" ? n.stack : void 0
    };
  } else {
    const n = String(e);
    a = {
      message: n,
      rawMessage: n
    };
  }
  return safeStringify2(a);
}
var AGGREGATING_METRICS_BATCH_DELAY_MS = 5e3,
  AGGREGATING_METRICS_BATCH_MAX_SIZE = 100,
  AggregatingMetricsBatcher = class {
    constructor(e, a) {
      this.flushBatch = e, this.isDisposed = !1, this.queued = [], this.delayMs = a?.delayMs ?? AGGREGATING_METRICS_BATCH_DELAY_MS, this.maxBatchSize = a?.maxBatchSize ?? AGGREGATING_METRICS_BATCH_MAX_SIZE, this.onError = a?.onError;
    }
    add(e) {
      if (!this.isDisposed) {
        if (this.queued.push(e), this.queued.length >= this.maxBatchSize) {
          this.flush();
          return;
        }
        this.timeout === void 0 && (this.timeout = setTimeout(() => {
          this.timeout = void 0, this.flush();
        }, this.delayMs));
      }
    }
    flush() {
      if (this.timeout !== void 0 && (clearTimeout(this.timeout), this.timeout = void 0), this.queued.length === 0) return;
      const e = this.queued;
      this.queued = [];
      try {
        const a = this.flushBatch(e);
        isThenable(a) && a.catch(n => this.onError?.(n));
      } catch (a) {
        this.onError?.(a);
      }
    }
    dispose() {
      this.isDisposed = !0, this.flush();
    }
  };
function extensionHostKindToString(e) {
  if (e === null) return "None";
  switch (e) {
    case 1:
      return "LocalProcess";
    case 2:
      return "LocalWebWorker";
    case 3:
      return "Remote";
  }
}
function extensionHostRoleToString(e) {
  switch (e) {
    case 1:
      return "retrieval";
    case 2:
      return "agent-exec";
    case 3:
      return "user";
    case 4:
      return "always-local";
    case 5:
      return "local-agent-runtime";
  }
}
var EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_GATE = "ext_host_document_memory_estimates",
  EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_INTERVAL_MS = 300 * 1e3,
  EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_MAX_DURATION_MS = 20,
  CURSOR_EXTENSION_HOST_ROLE_ENV_KEY = "CURSOR_EXTENSION_HOST_ROLE";
function getExtHostDocumentMemoryHostTags(e) {
  const n = globalThis.process?.env?.[CURSOR_EXTENSION_HOST_ROLE_ENV_KEY],
    t = typeof n == "string" && n.length > 0 ? n : "none";
  let s;
  return e.remote.isRemote ? s = 3 : e.uiKind === UIKind.Web ? s = 2 : s = 1, {
    role: t,
    kind: extensionHostKindToString(s)
  };
}
function collectExtHostDocumentMemoryEstimate(e, a, n) {
  const t = n.now ?? Date.now,
    r = t() + n.maxDurationMs,
    o = () => t() < r;
  let i = 0;
  for (const m of e) {
    if (!o()) return;
    const d = m.getMemoryEstimate({
      shouldContinue: o
    });
    if (d === void 0) return;
    i += d;
  }
  let l = 0;
  for (const m of a) {
    if (!o()) return;
    const d = m.getMemoryEstimate({
      shouldContinue: o
    });
    if (d === void 0) return;
    l += d;
  }
  return {
    textDocumentBytes: i,
    notebookDocumentBytes: l,
    totalBytes: i + l
  };
}
var ExtHostDocumentMemoryMonitor = class {
  constructor(e, a) {
    this.textDocuments = e, this.notebookController = a;
  }
  start(e) {
    let a = !1,
      n;
    const t = async () => {
      try {
        if (a) return;
        const s = await getDocumentMemoryEstimateEligibility(e);
        if (a || s === void 0) return;
        const r = collectExtHostDocumentMemoryEstimate(this.textDocuments.getAllDocumentData(), this.notebookController.notebookDocuments, {
          maxDurationMs: EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_MAX_DURATION_MS
        });
        if (r === void 0) return;
        const o = {
          eligibility: s,
          ...e.hostTags
        };
        e.emitDistribution("extHost.documentMemory.estimatedBytes", r.totalBytes, o), e.emitDistribution("extHost.documentMemory.textDocuments.estimatedBytes", r.textDocumentBytes, o), e.emitDistribution("extHost.documentMemory.notebookDocuments.estimatedBytes", r.notebookDocumentBytes, o);
      } catch (s) {
        e.warn("[ExtHostDocumentMemoryEstimate] Failed to collect extension host document memory estimates", s);
      }
    };
    return n = setInterval(() => {
      t();
    }, EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_INTERVAL_MS), t(), toDisposable(() => {
      a = !0, n !== void 0 && (clearInterval(n), n = void 0);
    });
  }
};
async function getDocumentMemoryEstimateEligibility(e) {
  return e.isInternalUser() ? "internal" : (await e.checkFeatureGate(EXT_HOST_DOCUMENT_MEMORY_ESTIMATE_GATE, {
    disableExposureLog: !0
  })) ? "external_gate" : void 0;
}
var ERROR_CHAIN_LOG_MAX_DEPTH = 6;
function describeErrorChainForLog(e) {
  const a = [],
    n = new Set();
  let t = e;
  for (; t != null && !n.has(t) && a.length < ERROR_CHAIN_LOG_MAX_DEPTH;) {
    if (n.add(t), !(t instanceof Error)) {
      a.push({
        name: typeof t,
        message: String(t)
      });
      break;
    }
    a.push({
      name: t.name,
      message: t.message,
      ...(t.stack !== void 0 ? {
        stack: t.stack
      } : {})
    }), t = t.cause;
  }
  return a;
}
function reviveLocalAgentBytes(e) {
  if (e == null) return;
  if (e instanceof Uint8Array) return e;
  if (e instanceof ArrayBuffer) return new Uint8Array(e);
  if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  if (Array.isArray(e)) return Uint8Array.from(e);
  if (typeof e != "object") return;
  const a = e,
    n = reviveLocalAgentBytes(a.buffer);
  if (n !== void 0) return n;
  if (a.type === "Buffer" && Array.isArray(a.data)) return Uint8Array.from(a.data);
  const t = Object.entries(e).filter(([s, r]) => /^\d+$/.test(s) && typeof r == "number").sort(([s], [r]) => Number(s) - Number(r));
  if (t.length > 0) {
    const s = typeof e.byteLength == "number" ? e.byteLength : t.length,
      r = new Uint8Array(s);
    for (const [o, i] of t) {
      const l = Number(o);
      l < r.length && (r[l] = i);
    }
    return r;
  }
  if (typeof e.byteLength == "number" && e.byteLength === 0) return new Uint8Array(0);
}
var McpLeaseChangeReason = {
  Snapshots: "cursor_mcp_lease_snapshot_store",
  Status: "cursor_mcp_lease_server_status",
  Settings: "cursor_mcp_lease_settings",
  Providers: "cursor_mcp_lease_providers",
  Unknown: "cursor_mcp_lease_unknown"
};
function getHeaderProto(e) {
  const a = [];
  for (const [t, s] of Object.entries(e)) a.push(new CrossExtHostHeader({
    key: t,
    value: s
  }));
  return new CrossExtHostHeaders({
    headers: a
  });
}
var TTLCache = class {
  constructor({
    ttlMs: e,
    now: a = Date.now
  }) {
    if (this.entries = new Map(), !Number.isFinite(e) || e <= 0) throw new Error(`TTL cache requires a positive ttlMs, got ${e}`);
    this.ttlMs = e, this.now = a;
  }
  get(e) {
    const a = this.entries.get(e);
    if (a !== void 0) {
      if (a.expiresAtMs <= this.now()) {
        this.entries.delete(e);
        return;
      }
      return a.value;
    }
  }
  has(e) {
    const a = this.entries.get(e);
    return a === void 0 ? !1 : a.expiresAtMs <= this.now() ? (this.entries.delete(e), !1) : !0;
  }
  set(e, a) {
    this.entries.set(e, {
      value: a,
      expiresAtMs: this.now() + this.ttlMs
    });
  }
  delete(e) {
    return this.entries.delete(e);
  }
  clear() {
    this.entries.clear();
  }
};
function calculateBackoffDelay(e, a, n, t = Math.random) {
  const s = a * 2 ** e,
    r = Math.min(s, n);
  return t() * r;
}
var MCP_SNAPSHOT_FAST_RETRY_MAX_ATTEMPTS = 2,
  MCP_SNAPSHOT_FAST_RETRY_DELAY_MS = 1e3,
  MCP_SNAPSHOT_FALLBACK_RETRY_BASE_DELAY_MS = 5e3,
  MCP_SNAPSHOT_FALLBACK_RETRY_MAX_DELAY_MS = 3e5,
  FEATURE_GATE_CACHE_TTL_MS = 6e4,
  UNRESPONSIVE_EXT_HOST_ENHANCED_ATTACHMENTS_GATE = "unresponsive_ext_host_enhanced_attachments";
function getMcpSnapshotRetrySchedule(e) {
  if (e <= MCP_SNAPSHOT_FAST_RETRY_MAX_ATTEMPTS) return {
    retryMode: "fast",
    delayMs: MCP_SNAPSHOT_FAST_RETRY_DELAY_MS
  };
  const a = Math.max(0, e - MCP_SNAPSHOT_FAST_RETRY_MAX_ATTEMPTS - 1);
  return {
    retryMode: "fallback",
    delayMs: Math.max(MCP_SNAPSHOT_FALLBACK_RETRY_BASE_DELAY_MS, calculateBackoffDelay(a, MCP_SNAPSHOT_FALLBACK_RETRY_BASE_DELAY_MS, MCP_SNAPSHOT_FALLBACK_RETRY_MAX_DELAY_MS))
  };
}
function mcpLeaseReasonFromDto(e) {
  switch (e) {
    case McpLeaseChangeReason.Snapshots:
      return McpLeaseChangeReason.Snapshots;
    case McpLeaseChangeReason.Status:
      return McpLeaseChangeReason.Status;
    case McpLeaseChangeReason.Settings:
      return McpLeaseChangeReason.Settings;
    case McpLeaseChangeReason.Providers:
      return McpLeaseChangeReason.Providers;
    default:
      return McpLeaseChangeReason.Unknown;
  }
}
function mcpLeaseDeltaDtoToCursorEvent(e) {
  if (!e) return;
  const a = mcpLeaseReasonFromDto(e.reason);
  return e.serverIdentifiers?.length ? {
    serverIdentifiers: e.serverIdentifiers.slice(),
    reason: a
  } : {
    reason: a
  };
}
function compareMcpSnapshotVersion(e, a) {
  return e.snapshotEpoch !== a.snapshotEpoch ? e.snapshotEpoch - a.snapshotEpoch : e.snapshotRevision - a.snapshotRevision;
}
function upsertLatestMcpSnapshot(e, a) {
  const n = e.get(a.serverIdentifier);
  (!n || compareMcpSnapshotVersion(n, a) < 0) && e.set(a.serverIdentifier, a);
}
function requeueMcpSnapshotBatch(e, a) {
  for (const n of a) upsertLatestMcpSnapshot(e, n);
}