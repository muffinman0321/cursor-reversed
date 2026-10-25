T(), T();
var got = t.makeMessageType("origin.v1.GetPrPageBootstrapRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  kot = t.makeMessageType("origin.v1.GetPrPageBootstrapResponse", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: H0
  }, {
    no: 2,
    name: "change_sync_snapshot",
    kind: "message",
    T: hce
  }, {
    no: 3,
    name: "changeset_mergeability",
    kind: "message",
    T: dG
  }]),
  vot = {
    typeName: "origin.v1.OriginPrPageService",
    methods: {
      getPrPageBootstrap: {
        name: "GetPrPageBootstrap",
        I: got,
        O: kot,
        kind: c.Unary
      }
    }
  },
  fce = {
    "origin.v1.OriginService": Tot,
    "origin.v1.OriginPrPageService": vot
  };
function Ece(e) {
  return Object.prototype.hasOwnProperty.call(mme, e);
}
function Rce(e) {
  return Object.prototype.hasOwnProperty.call(FX, e);
}
function Sce(e) {
  return Object.prototype.hasOwnProperty.call(fce, e);
}
function yce(e) {
  return Ece(e) || Rce(e) || Sce(e);
}
function Cce(e) {
  if (Ece(e)) return mme[e];
  if (Rce(e)) return FX[e];
  if (Sce(e)) return fce[e];
  throw new Error(`Unknown Connect transport service: ${e}`);
}
T();
var fG = class ZI {
  static fromBinary(n) {
    return new ZI(n);
  }
  constructor(n) {
    this.rawBytes = n instanceof ZI ? n.rawBytes : n;
  }
  toBinary() {
    return this.rawBytes;
  }
  getType() {
    return ZI;
  }
};
fG.typeName = "cursor.internal.RawBytesPreEncodedMessage", fG.fields = {
  list: () => []
};
var Ice = fG,
  Ace = {
    I: Ice,
    O: Ice
  };
function hot(e) {
  for (const n of Object.keys(Ace)) if (!(n in e)) throw new Error(`Connect MethodInfo shape changed: missing '${n}'`);
  return {
    ...e,
    ...Ace
  };
}
T();
function Nce(e) {
  let n;
  if (e !== null && typeof e == "object") {
    const a = e,
      r = typeof a.message == "string" ? a.message : void 0,
      s = typeof a.rawMessage == "string" ? a.rawMessage : r;
    n = {
      name: typeof a.name == "string" ? a.name : void 0,
      message: r,
      rawMessage: s,
      code: a.code,
      metadata: a.metadata,
      details: a.details,
      cause: a.cause,
      stack: typeof a.stack == "string" ? a.stack : void 0
    };
  } else {
    const a = String(e);
    n = {
      message: a,
      rawMessage: a
    };
  }
  return e5(n);
}
T();
var fot = 5e3,
  Eot = 100,
  Rot = class {
    constructor(e, n) {
      this.flushBatch = e, this.isDisposed = !1, this.queued = [], this.delayMs = n?.delayMs ?? fot, this.maxBatchSize = n?.maxBatchSize ?? Eot, this.onError = n?.onError;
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
        const n = this.flushBatch(e);
        Eo(n) && n.catch(a => this.onError?.(a));
      } catch (n) {
        this.onError?.(n);
      }
    }
    dispose() {
      this.isDisposed = !0, this.flush();
    }
  };
T(), T();
function Sot(e) {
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
function yot(e) {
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
var Cot = "ext_host_document_memory_estimates",
  Iot = 300 * 1e3,
  Aot = 20,
  Not = "CURSOR_EXTENSION_HOST_ROLE";
function Mot(e) {
  const a = globalThis.process?.env?.[Not],
    r = typeof a == "string" && a.length > 0 ? a : "none";
  let s;
  return e.remote.isRemote ? s = 3 : e.uiKind === qd.Web ? s = 2 : s = 1, {
    role: r,
    kind: Sot(s)
  };
}
function Oot(e, n, a) {
  const r = a.now ?? Date.now,
    o = r() + a.maxDurationMs,
    i = () => r() < o;
  let l = 0;
  for (const d of e) {
    if (!i()) return;
    const u = d.getMemoryEstimate({
      shouldContinue: i
    });
    if (u === void 0) return;
    l += u;
  }
  let m = 0;
  for (const d of n) {
    if (!i()) return;
    const u = d.getMemoryEstimate({
      shouldContinue: i
    });
    if (u === void 0) return;
    m += u;
  }
  return {
    textDocumentBytes: l,
    notebookDocumentBytes: m,
    totalBytes: l + m
  };
}
var Pot = class {
  constructor(e, n) {
    this.textDocuments = e, this.notebookController = n;
  }
  start(e) {
    let n = !1,
      a;
    const r = async () => {
      try {
        if (n) return;
        const s = await bot(e);
        if (n || s === void 0) return;
        const o = Oot(this.textDocuments.getAllDocumentData(), this.notebookController.notebookDocuments, {
          maxDurationMs: Aot
        });
        if (o === void 0) return;
        const i = {
          eligibility: s,
          ...e.hostTags
        };
        e.emitDistribution("extHost.documentMemory.estimatedBytes", o.totalBytes, i), e.emitDistribution("extHost.documentMemory.textDocuments.estimatedBytes", o.textDocumentBytes, i), e.emitDistribution("extHost.documentMemory.notebookDocuments.estimatedBytes", o.notebookDocumentBytes, i);
      } catch (s) {
        e.warn("[ExtHostDocumentMemoryEstimate] Failed to collect extension host document memory estimates", s);
      }
    };
    return a = setInterval(() => {
      r();
    }, Iot), r(), de(() => {
      n = !0, a !== void 0 && (clearInterval(a), a = void 0);
    });
  }
};
async function bot(e) {
  return e.isInternalUser() ? "internal" : (await e.checkFeatureGate(Cot, {
    disableExposureLog: !0
  })) ? "external_gate" : void 0;
}
var Dot = 6;
function Uot(e) {
  const n = [],
    a = new Set();
  let r = e;
  for (; r != null && !a.has(r) && n.length < Dot;) {
    if (a.add(r), !(r instanceof Error)) {
      n.push({
        name: typeof r,
        message: String(r)
      });
      break;
    }
    n.push({
      name: r.name,
      message: r.message,
      ...(r.stack !== void 0 ? {
        stack: r.stack
      } : {})
    }), r = r.cause;
  }
  return n;
}
function _l(e) {
  if (e == null) return;
  if (e instanceof Uint8Array) return e;
  if (e instanceof ArrayBuffer) return new Uint8Array(e);
  if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  if (Array.isArray(e)) return Uint8Array.from(e);
  if (typeof e != "object") return;
  const n = e,
    a = _l(n.buffer);
  if (a !== void 0) return a;
  if (n.type === "Buffer" && Array.isArray(n.data)) return Uint8Array.from(n.data);
  const r = Object.entries(e).filter(([s, o]) => /^\d+$/.test(s) && typeof o == "number").sort(([s], [o]) => Number(s) - Number(o));
  if (r.length > 0) {
    const s = typeof e.byteLength == "number" ? e.byteLength : r.length,
      o = new Uint8Array(s);
    for (const [i, l] of r) {
      const m = Number(i);
      m < o.length && (o[m] = l);
    }
    return o;
  }
  if (typeof e.byteLength == "number" && e.byteLength === 0) return new Uint8Array(0);
}
var jo = {
  Snapshots: "cursor_mcp_lease_snapshot_store",
  Status: "cursor_mcp_lease_server_status",
  Settings: "cursor_mcp_lease_settings",
  Providers: "cursor_mcp_lease_providers",
  Unknown: "cursor_mcp_lease_unknown"
};
function rI(e) {
  const n = [];
  for (const [r, s] of Object.entries(e)) n.push(new sH({
    key: r,
    value: s
  }));
  return new Sb({
    headers: n
  });
}
var wot = class {
  constructor({
    ttlMs: e,
    now: n = Date.now
  }) {
    if (this.entries = new Map(), !Number.isFinite(e) || e <= 0) throw new Error(`TTL cache requires a positive ttlMs, got ${e}`);
    this.ttlMs = e, this.now = n;
  }
  get(e) {
    const n = this.entries.get(e);
    if (n !== void 0) {
      if (n.expiresAtMs <= this.now()) {
        this.entries.delete(e);
        return;
      }
      return n.value;
    }
  }
  has(e) {
    const n = this.entries.get(e);
    return n === void 0 ? !1 : n.expiresAtMs <= this.now() ? (this.entries.delete(e), !1) : !0;
  }
  set(e, n) {
    this.entries.set(e, {
      value: n,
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
function Lot(e, n, a, r = Math.random) {
  const s = n * 2 ** e,
    o = Math.min(s, a);
  return r() * o;
}
var Mce = 2,
  Got = 1e3,
  Oce = 5e3,
  xot = 3e5,
  Bot = 6e4,
  Pce = "unresponsive_ext_host_enhanced_attachments";
function Fot(e) {
  if (e <= Mce) return {
    retryMode: "fast",
    delayMs: Got
  };
  const n = Math.max(0, e - Mce - 1);
  return {
    retryMode: "fallback",
    delayMs: Math.max(Oce, Lot(n, Oce, xot))
  };
}
function qot(e) {
  switch (e) {
    case jo.Snapshots:
      return jo.Snapshots;
    case jo.Status:
      return jo.Status;
    case jo.Settings:
      return jo.Settings;
    case jo.Providers:
      return jo.Providers;
    default:
      return jo.Unknown;
  }
}
function Hot(e) {
  if (!e) return;
  const n = qot(e.reason);
  return e.serverIdentifiers?.length ? {
    serverIdentifiers: e.serverIdentifiers.slice(),
    reason: n
  } : {
    reason: n
  };
}
function Vot(e, n) {
  return e.snapshotEpoch !== n.snapshotEpoch ? e.snapshotEpoch - n.snapshotEpoch : e.snapshotRevision - n.snapshotRevision;
}
function Wot(e, n) {
  const a = e.get(n.serverIdentifier);
  (!a || Vot(a, n) < 0) && e.set(n.serverIdentifier, n);
}
function bce(e, n) {
  for (const a of n) Wot(e, a);
}