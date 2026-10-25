async function t0(e, t, r, n, s) {
  var i = [];
  try {
    const c = fr(i, vr(e.withName(t)));
    c.span.setAttribute("mcp.lease.connection", s8());
    for (const [u, d] of Object.entries(r)) c.span.setAttribute(u, d);
    const l = Date.now();
    try {
      const u = await n(c.ctx),
        d = Date.now() - l;
      return c.span.setAttribute("mcp.op.duration_ms", String(d)), c.span.setAttribute("mcp.op.outcome", "success"), s?.(u, c.span, d), u;
    } catch (u) {
      const d = Date.now() - l;
      throw c.span.setAttribute("mcp.op.duration_ms", String(d)), c.span.setAttribute("mcp.op.outcome", "error"), c.span.setAttribute("mcp.op.error", u instanceof Error ? u.message.slice(0, 200) : String(u).slice(0, 200)), u;
    }
  } catch (c) {
    var o = c,
      a = !0;
  } finally {
    pr(i, o, a);
  }
}
function t6(e) {
  return Di().withName(e);
}
var r0,
  n0 = k({
    "snapshot-metrics.ts"() {
      "use strict";

      h(), It(), un(), r0 = ["mcp_version:snapshots"];
    }
  });
function s0(e) {
  if (!e) return {
    status: "initializing"
  };
  switch (e.type) {
    case "connected":
      return {
        status: "connected"
      };
    case "degraded":
      return {
        status: "degraded",
        statusDetail: e.reason
      };
    case "disconnected":
      return {
        status: "disconnected"
      };
    case "error":
      return {
        status: "error",
        statusDetail: e.error,
        statusRetryable: e.isRetryable
      };
    case "initializing":
      return {
        status: "initializing"
      };
    case "needsAuth":
      return {
        status: "needsAuth",
        statusDetail: e.authorizationUrl
      };
    default:
      return {
        status: "error",
        statusDetail: `Unknown status: ${JSON.stringify(e)}`
      };
  }
}
async function r6(e, t, r, n, s, i) {
  const {
    status: o,
    statusDetail: a,
    statusRetryable: c
  } = s0(n);
  if (o === "needsAuth" && i?.preserveOfferingsOnNeedsAuth === !0) return {
    serverIdentifier: t,
    serverName: r.serverName,
    status: o,
    statusDetail: a,
    statusRetryable: c,
    tools: s?.tools ?? [],
    resources: s?.resources ?? [],
    prompts: s?.prompts ?? [],
    instructions: s?.instructions
  };
  const [l, u, d, f] = await t0(e, `fetchServerSnapshot(${t})`, {
    "mcp.fetch.identifier": t,
    "mcp.fetch.status": o
  }, async v => Promise.allSettled([r.getTools(v), r.listResources(v), r.listPrompts(v), r.getInstructions(v)]), (v, A, y) => {
    hn("mcp.snapshot.fetch_all_duration_ms", y), A.setAttribute("mcp.fetch.tools_ok", String(v[0].status === "fulfilled")), A.setAttribute("mcp.fetch.resources_ok", String(v[1].status === "fulfilled")), A.setAttribute("mcp.fetch.prompts_ok", String(v[2].status === "fulfilled")), A.setAttribute("mcp.fetch.instructions_ok", String(v[3].status === "fulfilled"));
  });
  l.status === "rejected" && hn("mcp.snapshot.fetch_tools_error", 1, "increment"), u.status === "rejected" && hn("mcp.snapshot.fetch_resources_error", 1, "increment"), d.status === "rejected" && hn("mcp.snapshot.fetch_prompts_error", 1, "increment"), f.status === "rejected" && hn("mcp.snapshot.fetch_instructions_error", 1, "increment");
  const p = l.status === "fulfilled" ? l.value : s?.tools ?? [],
    g = u.status === "fulfilled" ? u.value.resources : s?.resources ?? [],
    _ = d.status === "fulfilled" ? d.value : s?.prompts ?? [],
    m = f.status === "fulfilled" ? f.value : s?.instructions;
  return {
    serverIdentifier: t,
    serverName: r.serverName,
    status: o,
    statusDetail: a,
    statusRetryable: c,
    tools: p,
    resources: g,
    prompts: _,
    instructions: m
  };
}
var n6 = k({
    "snapshot-fetch.ts"() {
      "use strict";

      h(), n0();
    }
  }),
  i0 = {};
Rh(i0, {
  Client: () => s6,
  ClientToMcpClientAdapter: () => Kl,
  FOCUS_RETRY_MINIMUM_COOLDOWN_MS: () => ds,
  MCP_OAUTH_HOSTED_LOOPBACK_CALLBACK_GATE: () => nu,
  ServerLifecycle: () => e0,
  buildIdeMcpHttpExchangeLogging: () => Qi,
  buildMcpOAuthHttpExchangeLogging: () => Fl,
  clearRetryAfterCooldown: () => u8,
  createIdeLoggedFetch: () => fs,
  createIdeLoggedMcpHttpFetch: () => km,
  createLoggedCursorMcpFetch: () => Tm,
  createMcpOAuthLoggedFetch: () => Hl,
  createRetryAfterAwareFetch: () => Am,
  createTransport: () => tu,
  emitConnectionMetric: () => gs,
  emitSnapshotMetric: () => hn,
  emitV1ConnectionMetric: () => Mm,
  expandPath: () => no,
  fetchServerSnapshot: () => r6,
  getConnectivityRecoveryDebounceMs: () => A_,
  getConnectivityRecoveryEnabled: () => R_,
  getConnectivityRecoveryPolicy: () => sE,
  getConnectivityRecoveryRetryCooldownMs: () => v_,
  getFastRetryMaxAttempts: () => S_,
  getFocusRetryCooldownMs: () => n_,
  getMaxDegradedProbeFailures: () => o_,
  getMaxPeriodicCycles: () => b_,
  getMcpLifecycleOAuthClientProviderFactory: () => n8,
  getMcpReconnectConfigValue: () => Ee,
  getNetworkResumeReconnectDebounceMs: () => E_,
  getNetworkResumeReconnectEnabled: () => w_,
  getRetryAfterCooldownDelayMs: () => $l,
  getStabilityThresholdMs: () => Gi,
  isNonRetryablePeriodicFailureState: () => El,
  isWithinFocusRetryCooldown: () => s_,
  mapMcpStatusToSnapshot: () => s0,
  requireMcpLifecycleOAuthClientProviderFactory: () => pm,
  setMcpLifecycleOAuthClientProviderFactory: () => r8,
  setMcpReconnectConfigFromStatsig: () => e_,
  shouldFastTrackReconnectOnConnectivityRecovery: () => Al,
  shouldProbeOnConnectivityRecovery: () => m_,
  shouldReconnectExistingLifecycle: () => iE,
  shouldUseMcpOAuthHostedCallback: () => Gm,
  shouldUseMcpOAuthLoopbackRedirect: () => Jl,
  snapshotRootCtx: () => t6,
  summarizeListOfferingsForUIResult: () => Nm,
  tracedSnapshotOp: () => t0
});
import { Client as s6 } from "@modelcontextprotocol/sdk/client/index.js";
var o0 = k({
  "lifecycle.ts"() {
    h(), bl(), sn(), y_(), ot(), Rl(), C_(), xm(), Dm(), Bl(), xl(), w8(), Zi(), e6(), n6(), n0(), su();
  }
});
h(), h();
import * as fn from "@sentry/node";
h(), h();
var a0 = {
    extensionIsDev: !1,
    developmentTooling: !1,
    enableTraceSpanCollection: !0,
    enableEmbeddingsModelToggle: !1,
    enableCPPControlTokenToggle: !1,
    cursorPredictionOptions: !1,
    localMode: !1
  },
  i6 = "https://80ec2259ebfad12d8aa2afe6eb4f6dd5@metrics.cursor.sh/4508016051945472",
  o6 = "https://0a7b82d23ca5f4635708bc8e9957e4bd@o4504648565915648.ingest.us.sentry.io/4509635758522369";
function tr() {
  return globalThis._CURSOR_SENTRY;
}
function a6() {
  return {
    send: function (t) {
      const r = tr().buffer;
      return r.length < 64 && r.push(t), Promise.resolve({
        statusCode: 200
      });
    },
    flush: function (t) {
      return Promise.resolve(!0);
    }
  };
}
function c6() {
  return {
    send: function (e) {
      return tr().transport.send(e);
    },
    flush: function (e) {
      return tr().transport.flush(e);
    }
  };
}
function l6() {
  return {
    defaultIntegrations: [],
    dsn: a0.developmentTooling ? o6 : i6,
    maxBreadcrumbs: 200,
    transport: c6
  };
}
globalThis._CURSOR_SENTRY === void 0 && (globalThis._CURSOR_SENTRY = {
  buffer: [],
  enabled: !0,
  allowCrashReportsWhenDisabled: !1,
  loggerSampleRate: 1,
  sentry: void 0,
  trace2SampleRate: a0.developmentTooling ? 1 : .01,
  internalSampleRate: 1,
  profilesSampleRate: 0,
  jsonStringifySampleRate: 0,
  replaysSessionSampleRate: 0,
  isInternalUser: !1,
  transport: a6()
});
function u6() {
  try {
    fn.init({
      ...l6(),
      integrations: [fn.eventFiltersIntegration(), fn.functionToStringIntegration(), fn.linkedErrorsIntegration(), fn.dedupeIntegration()]
    }), tr().sentry = fn;
  } catch (e) {
    console.error("Failed to initialize tracing in shared process", e);
  }
}
u6(), h(), h(), h();
function d6(e, t, r = 0, n = e.length) {
  let s = r,
    i = n;
  for (; s < i;) {
    const o = Math.floor((s + i) / 2);
    t(e[o]) ? s = o + 1 : i = o;
  }
  return s - 1;
}
var h6 = class w2 {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (w2.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const n of this._array) if (this._prevFindLastPredicate(n) && !t(n)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const r = d6(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
  }
};
h6.assertInvariants = !1, h();
var f6 = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? pn.isErrorNoTelemetry(e) ? new pn(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
        }, 0);
      };
    }
    addListener(e) {
      return this.listeners.push(e), () => {
        this._removeListener(e);
      };
    }
    emit(e) {
      this.listeners.forEach(t => {
        t(e);
      });
    }
    _removeListener(e) {
      this.listeners.splice(this.listeners.indexOf(e), 1);
    }
    setUnexpectedErrorHandler(e) {
      this.unexpectedErrorHandler = e;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(e) {
      this.unexpectedErrorHandler(e), this.emit(e);
    }
    onUnexpectedExternalError(e) {
      this.unexpectedErrorHandler(e);
    }
  },
  c0 = new f6();
function p6(e) {
  c0.setUnexpectedErrorHandler(e);
}
function Ct(e) {
  l0(e) || c0.onUnexpectedError(e);
}
var iu = "Canceled";
function l0(e) {
  return e instanceof wr ? !0 : e instanceof Error && e.name === iu && e.message === iu;
}
var wr = class extends Error {
  constructor() {
    if (super(iu), this.name = this.message, v6 && typeof console < "u" && m6()) {
      const e = new Error().stack ?? "";
      g6.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function u0(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
var pn = class ih extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof ih) return t;
      const r = new ih();
      return r.message = t.message, r.stack = t.stack, r;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  g6 = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  _6 = 5e3,
  d0 = 0;
function m6() {
  const e = Date.now();
  return e < d0 ? !1 : (d0 = e + _6, !0);
}
var v6 = !1;
function y6(e) {
  return e.filter(t => !!t);
}
function S6(e) {
  return e[Math.floor(Math.random() * e.length)];
}
var ou;
(e => {
  function t(i) {
    return i < 0;
  }
  e.isLessThan = t;
  function r(i) {
    return i <= 0;
  }
  e.isLessThanOrEqual = r;
  function n(i) {
    return i > 0;
  }
  e.isGreaterThan = n;
  function s(i) {
    return i === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(ou || (ou = {}));
function b6(e, t) {
  return (r, n) => t(e(r), e(n));
}
var w6 = (e, t) => e - t,
  h0 = class oh {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(r => (t(r), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(r => (t.push(r), !0)), t;
    }
    filter(t) {
      return new oh(r => this.iterate(n => t(n) ? r(n) : !0));
    }
    map(t) {
      return new oh(r => this.iterate(n => r(t(n))));
    }
    some(t) {
      let r = !1;
      return this.iterate(n => (r = t(n), !r)), r;
    }
    findFirst(t) {
      let r;
      return this.iterate(n => t(n) ? (r = n, !1) : !0), r;
    }
    findLast(t) {
      let r;
      return this.iterate(n => (t(n) && (r = n), !0)), r;
    }
    findLastMaxBy(t) {
      let r,
        n = !0;
      return this.iterate(s => ((n || ou.isGreaterThan(t(s, r))) && (n = !1, r = s), !0)), r;
    }
  };
h0.empty = new h0(e => {}), h(), h();
function ao(e) {
  return typeof e == "string";
}
function E6(e) {
  return typeof e == "number" && !isNaN(e);
}
function A6(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function R6(e) {
  return typeof e > "u";
}
function T6(e) {
  return R6(e) || e === null;
}
function k6(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function f0(e) {
  return typeof e == "function";
}
h(), h();
function I6() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function p0() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var P6 = p0() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function g0(e, t) {
  let r;
  return t.length === 0 ? r = e : r = e.replace(/\{(\d+)\}/g, (n, s) => {
    const i = parseInt(s, 10),
      o = t[i];
    let a = n;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), P6 && (r = "\uFF3B" + r.replace(/[aouei]/g, "$&$&") + "\uFF3D"), r;
}
function Ae(e, t, ...r) {
  return g0(typeof e == "number" ? O6(e, t) : t, r);
}
function O6(e, t) {
  const r = I6()?.[e];
  if (typeof r != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return r;
}
function au(e, t) {
  return t && (e.stack || e.stacktrace) ? Ae(108, null, m0(e), _0(e.stack) || _0(e.stacktrace)) : m0(e);
}
function _0(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function m0(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? Ae(109, null, e.message) : e.message || Ae(110, null);
}
function co(e = null, t = !1) {
  if (!e) return Ae(111, null);
  if (Array.isArray(e)) {
    const r = y6(e),
      n = co(r[0], t);
    return r.length > 1 ? Ae(112, null, n, r.length) : n;
  }
  if (ao(e)) return e;
  if (e.detail) {
    const r = e.detail;
    if (r.error) return au(r.error, t);
    if (r.exception) return au(r.exception, t);
  }
  return e.stack ? au(e, t) : e.message ? e.message : Ae(113, null);
}
h(), h();
var v0, y0;
function L6(e, t) {
  const r = Object.create(null);
  for (const n of e) {
    const s = t(n);
    let i = r[s];
    i || (i = r[s] = []), i.push(n);
  }
  return r;
}
var ox = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[v0] = "SetWithKey";
    for (const r of e) this.add(r);
  }
  get size() {
    return this._map.size;
  }
  add(e) {
    const t = this.toKey(e);
    return this._map.set(t, e), this;
  }
  delete(e) {
    return this._map.delete(this.toKey(e));
  }
  has(e) {
    return this._map.has(this.toKey(e));
  }
  *entries() {
    for (const e of this._map.values()) yield [e, e];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const e of this._map.values()) yield e;
  }
  clear() {
    this._map.clear();
  }
  forEach(e, t) {
    this._map.forEach(r => e.call(t, r, r, this));
  }
  [(y0 = Symbol.iterator, v0 = Symbol.toStringTag, y0)]() {
    return this.values();
  }
};
h();
var S0,
  b0,
  w0,
  C6 = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function x6(e) {
  return Array.isArray(e);
}
var E0 = class Js {
  constructor(t, r) {
    if (this[S0] = "ResourceMap", t instanceof Js) this.map = new Map(t.map), this.toKey = r ?? Js.defaultToKey;else if (x6(t)) {
      this.map = new Map(), this.toKey = r ?? Js.defaultToKey;
      for (const [n, s] of t) this.set(n, s);
    } else this.map = new Map(), this.toKey = t ?? Js.defaultToKey;
  }
  set(t, r) {
    return this.map.set(this.toKey(t), new C6(t, r)), this;
  }
  get(t) {
    return this.map.get(this.toKey(t))?.value;
  }
  has(t) {
    return this.map.has(this.toKey(t));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(t) {
    return this.map.delete(this.toKey(t));
  }
  forEach(t, r) {
    typeof r < "u" && (t = t.bind(r));
    for (const [n, s] of this.map) t(s.value, s.uri, this);
  }
  *values() {
    for (const t of this.map.values()) yield t.value;
  }
  *keys() {
    for (const t of this.map.values()) yield t.uri;
  }
  *entries() {
    for (const t of this.map.values()) yield [t.uri, t.value];
  }
  *[(S0 = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
E0.defaultToKey = e => e.toString();
var cu = E0,
  ax = class {
    constructor(e, t) {
      this[b0] = "ResourceSet", !e || typeof e == "function" ? this._map = new cu(e) : (this._map = new cu(t), e.forEach(this.add, this));
    }
    get size() {
      return this._map.size;
    }
    add(e) {
      return this._map.set(e, e), this;
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      return this._map.delete(e);
    }
    forEach(e, t) {
      this._map.forEach((r, n) => e.call(t, n, n, this));
    }
    has(e) {
      return this._map.has(e);
    }
    *entries() {
      for (const e of this._map.entries()) yield e;
    }
    *keys() {
      yield* this._map.keys();
    }
    *values() {
      yield* this._map.keys();
    }
    [(b0 = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  cx = class {
    constructor() {
      this[w0] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
    }
    clear() {
      this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, t = 0) {
      const r = this._map.get(e);
      if (r) return t !== 0 && this.touch(r, t), r.value;
    }
    set(e, t, r = 0) {
      let n = this._map.get(e);
      if (n) n.value = t, r !== 0 && this.touch(n, r);else {
        switch (n = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case 0:
            this.addItemLast(n);
            break;
          case 1:
            this.addItemFirst(n);
            break;
          case 2:
            this.addItemLast(n);
            break;
          default:
            this.addItemLast(n);
            break;
        }
        this._map.set(e, n), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      const t = this._map.get(e);
      if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, t) {
      const r = this._state;
      let n = this._head;
      for (; n;) {
        if (t ? e.bind(t)(n.value, n.key, this) : e(n.value, n.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        n = n.next;
      }
    }
    keys() {
      return this.iterateLinked(this._state, this._head, e => e.key);
    }
    values() {
      return this.iterateLinked(this._state, this._head, e => e.value);
    }
    entries() {
      return this.iterateLinked(this._state, this._head, e => [e.key, e.value]);
    }
    *iterateLinked(e, t, r) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const n = r(t);
        t = t.next, yield n;
      }
    }
    [(w0 = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        r = this.size;
      for (; t && r > e;) this._map.delete(t.key), t = t.next, r--;
      this._head = t, this._size = r, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        r = this.size;
      for (; t && r > e;) this._map.delete(t.key), t = t.previous, r--;
      this._tail = t, this._size = r, t && (t.next = void 0), this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) this._tail = e;else if (this._head) e.next = this._head, this._head.previous = e;else throw new Error("Invalid list");
      this._head = e, this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) this._head = e;else if (this._tail) e.previous = this._tail, this._tail.next = e;else throw new Error("Invalid list");
      this._tail = e, this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
        if (!e.next) throw new Error("Invalid list");
        e.next.previous = void 0, this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) throw new Error("Invalid list");
        e.previous.next = void 0, this._tail = e.previous;
      } else {
        const t = e.next,
          r = e.previous;
        if (!t || !r) throw new Error("Invalid list");
        t.previous = r, r.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const r = e.next,
            n = e.previous;
          e === this._tail ? (n.next = void 0, this._tail = n) : (r.previous = n, n.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const r = e.next,
            n = e.previous;
          e === this._head ? (r.previous = void 0, this._head = r) : (r.previous = n, n.next = r), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, r) => {
        e.push([r, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, r] of e) this.set(t, r);
    }
  },
  M6 = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let r = this.map.get(e);
      r || (r = new Set(), this.map.set(e, r)), r.add(t);
    }
    delete(e, t) {
      const r = this.map.get(e);
      r && (r.delete(t), r.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const r = this.map.get(e);
      r && r.forEach(t);
    }
    get(e) {
      const t = this.map.get(e);
      return t || new Set();
    }
  };
h();
function lu(e, t) {
  const r = this;
  let n = !1,
    s;
  return function () {
    if (n) return s;
    if (n = !0, t) try {
      s = e.apply(r, arguments);
    } finally {
      t();
    } else s = e.apply(r, arguments);
    return s;
  };
}
h();
var uu;
(e => {
  function t(S) {
    return S && typeof S == "object" && typeof S[Symbol.iterator] == "function";
  }
  e.is = t;
  const r = Object.freeze([]);
  function n() {
    return r;
  }
  e.empty = n;
  function* s(S) {
    yield S;
  }
  e.single = s;
  function i(S) {
    return t(S) ? S : s(S);
  }
  e.wrap = i;
  function o(S) {
    return S || r;
  }
  e.from = o;
  function* a(S) {
    for (let I = S.length - 1; I >= 0; I--) yield S[I];
  }
  e.reverse = a;
  function c(S) {
    return !S || S[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function l(S) {
    return S[Symbol.iterator]().next().value;
  }
  e.first = l;
  function u(S, I) {
    let P = 0;
    for (const M of S) if (I(M, P++)) return !0;
    return !1;
  }
  e.some = u;
  function d(S, I) {
    for (const P of S) if (I(P)) return P;
  }
  e.find = d;
  function* f(S, I) {
    for (const P of S) I(P) && (yield P);
  }
  e.filter = f;
  function* p(S, I) {
    let P = 0;
    for (const M of S) yield I(M, P++);
  }
  e.map = p;
  function* g(S, I) {
    let P = 0;
    for (const M of S) yield* I(M, P++);
  }
  e.flatMap = g;
  function* _(...S) {
    for (const I of S) A6(I) ? yield* I : yield I;
  }
  e.concat = _;
  function m(S, I, P) {
    let M = P;
    for (const F of S) M = I(M, F);
    return M;
  }
  e.reduce = m;
  function v(S) {
    let I = 0;
    for (const P of S) I++;
    return I;
  }
  e.length = v;
  function* A(S, I, P = S.length) {
    for (I < -S.length && (I = 0), I < 0 && (I += S.length), P < 0 ? P += S.length : P > S.length && (P = S.length); I < P; I++) yield S[I];
  }
  e.slice = A;
  function y(S, I = Number.POSITIVE_INFINITY) {
    const P = [];
    if (I === 0) return [P, S];
    const M = S[Symbol.iterator]();
    for (let F = 0; F < I; F++) {
      const H = M.next();
      if (H.done) return [P, e.empty()];
      P.push(H.value);
    }
    return [P, {
      [Symbol.iterator]() {
        return M;
      }
    }];
  }
  e.consume = y;
  async function b(S) {
    const I = [];
    for await (const P of S) I.push(P);
    return Promise.resolve(I);
  }
  e.asyncToArray = b;
})(uu || (uu = {}));
var A0 = void 0,
  du = new Set(),
  D6 = 50;
function ms(e, t) {
  if (rr?.onLifecycleMisuse?.(e, t), !A0) return;
  const r = `${t}\0${e.stack ?? ""}`;
  du.has(r) || du.size >= D6 || (du.add(r), A0(e, t));
}
function R0(e) {
  ms(e, "disposable_post_dispose_set");
}
var N6 = !1,
  rr = null,
  U6 = class E2 {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let r = this.livingDisposables.get(t);
      return r || (r = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: E2.idx++
      }, this.livingDisposables.set(t, r)), r;
    }
    trackDisposable(t) {
      const r = this.getDisposableData(t);
      r.source || (r.source = new Error().stack);
    }
    setParent(t, r) {
      const n = this.getDisposableData(t);
      n.parent = r;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, r) {
      const n = r.get(t);
      if (n) return n;
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), r) : t;
      return r.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, n]) => n.source !== null && !this.getRootParent(n, t).isSingleton).flatMap(([n]) => n);
    }
    computeLeakingDisposables(t = 10, r) {
      let n;
      if (r) n = r;else {
        const c = new Map(),
          l = [...this.livingDisposables.values()].filter(d => d.source !== null && !this.getRootParent(d, c).isSingleton);
        if (l.length === 0) return;
        const u = new Set(l.map(d => d.value));
        if (n = l.filter(d => !(d.parent && u.has(d.parent))), n.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!n) return;
      function s(c) {
        function l(d, f) {
          for (; d.length > 0 && f.some(p => typeof p == "string" ? p === d[0] : d[0].match(p));) d.shift();
        }
        const u = c.source.split(`
`).map(d => d.trim().replace("at ", "")).filter(d => d !== "");
        return l(u, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), u.reverse();
      }
      const i = new M6();
      for (const c of n) {
        const l = s(c);
        for (let u = 0; u <= l.length; u++) i.add(l.slice(0, u).join(`
`), c);
      }
      n.sort(b6(c => c.idx, w6));
      let o = "",
        a = 0;
      for (const c of n.slice(0, t)) {
        a++;
        const l = s(c),
          u = [];
        for (let d = 0; d < l.length; d++) {
          let f = l[d];
          f = `(shared with ${i.get(l.slice(0, d + 1).join(`
`)).size}/${n.length} leaks) at ${f}`;
          const g = i.get(l.slice(0, d).join(`
`)),
            _ = L6([...g].map(m => s(m)[d]), m => m);
          delete _[l[d]];
          for (const [m, v] of Object.entries(_)) u.unshift(`    - stacktraces of ${v.length} other leaks continue with ${m}`);
          u.unshift(f);
        }
        o += `


==================== Leaking disposable ${a}/${n.length}: ${c.value.constructor.name} ====================
${u.join(`
`)}
============================================================

`;
      }
      return n.length > t && (o += `


... and ${n.length - t} more leaking disposables

`), {
        leaks: n,
        details: o
      };
    }
  };
U6.idx = 0;
function $6(e) {
  rr = e;
}
if (N6) {
  const e = "__is_disposable_tracked__";
  $6(new class {
    trackDisposable(t) {
      const r = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(r);
      }, 3e3);
    }
    setParent(t, r) {
      if (t && t !== xe.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== xe.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function lo(e) {
  return rr?.trackDisposable(e), e;
}
function uo(e) {
  rr?.markAsDisposed(e);
}
function vs(e, t) {
  rr?.setParent(e, t);
}
function F6(e, t) {
  if (rr) for (const r of e) rr.setParent(r, t);
}
function T0(e) {
  return rr?.markAsSingleton(e), e;
}
function hu(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function ho(e) {
  if (uu.is(e)) {
    let t;
    for (const r of e) if (r) try {
      r.dispose();
    } catch (n) {
      (t ??= []).push(n);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function H6(...e) {
  const t = nr(() => ho(e));
  return F6(e, t), t;
}
function nr(e) {
  const t = lo({
    dispose: lu(() => {
      uo(t), e();
    })
  });
  return t;
}
var k0 = class ah {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, lo(this);
  }
  dispose() {
    this._isDisposed || (uo(this), this._isDisposed = !0, this.clear());
  }
  [Symbol.dispose]() {
    this.dispose();
  }
  get isDisposed() {
    return this._isDisposed;
  }
  has(t) {
    return this._toDispose.has(t);
  }
  get size() {
    return this._toDispose.size;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      ho(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (vs(t, this), this._isDisposed) {
      const r = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      ah.DISABLE_DISPOSED_WARNING || console.warn(r.stack), R0(r);
    } else this._toDispose.add(t);
    return t;
  }
  delete(t) {
    if (t) {
      if (t === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(t), t.dispose();
    }
  }
  deleteAndLeak(t) {
    t && this._toDispose.has(t) && (this._toDispose.delete(t), vs(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const r = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      ah.DISABLE_DISPOSED_WARNING || console.warn(r.stack), ms(r, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
k0.DISABLE_DISPOSED_WARNING = !1;
var xt = k0,
  xe = class {
    constructor() {
      this._store = new xt(), lo(this), vs(this._store, this);
    }
    dispose() {
      uo(this), this._store.dispose();
    }
    _register(e) {
      if (e === this) throw new Error("Cannot register a disposable on itself!");
      return this._store.add(e);
    }
  };
xe.None = Object.freeze({
  dispose() {}
});
var ys = class {
  constructor() {
    this._isDisposed = !1, lo(this);
  }
  get value() {
    return this._isDisposed ? void 0 : this._value;
  }
  set value(e) {
    if (this._isDisposed) {
      if (e) {
        const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
        xt.DISABLE_DISPOSED_WARNING || console.warn(t.stack), R0(t), e.dispose();
      }
      return;
    }
    e !== this._value && (this._value?.dispose(), e && vs(e, this), this._value = e);
  }
  clear() {
    this.value = void 0;
  }
  dispose() {
    this._isDisposed = !0, uo(this), this._value?.dispose(), this._value = void 0;
  }
  clearAndLeak() {
    const e = this._value;
    return this._value = void 0, e && vs(e, null), e;
  }
};
h(), h();
function B6(e) {
  return !!e.parentPort;
}
h(), h();
var fo = class {
  constructor(e) {
    this.executor = e, this._didRun = !1;
  }
  get hasValue() {
    return this._didRun;
  }
  get value() {
    if (!this._didRun) try {
      this._value = this.executor();
    } catch (e) {
      this._error = e;
    } finally {
      this._didRun = !0;
    }
    if (this._error) throw this._error;
    return this._value;
  }
  get rawValue() {
    return this._value;
  }
};
h();
var Ss = typeof Buffer < "u",
  z6 = new fo(() => new Uint8Array(256)),
  gn,
  fu,
  W6 = 512 * 1024,
  Er = null,
  pu = !1,
  I0 = !1,
  G6 = 1 / 0,
  P0,
  K6 = 1 / 0,
  O0;
function L0(e, t) {
  if (O0 && e.byteLength >= K6) try {
    O0({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}