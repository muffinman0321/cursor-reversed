function truncateString(e) {
  return e.length <= MAX_SCOPE_UPDATE_STRING_LENGTH ? e : `${e.slice(0, MAX_SCOPE_UPDATE_STRING_LENGTH)}\u2026`;
}
function sanitizeForScopeUpdate(e, a, n) {
  if (e == null) return e;
  if (typeof e == "string") return truncateString(e);
  if (typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return `[BigInt ${e.toString()}]`;
  if (typeof e == "symbol") return `[Symbol ${String(e.description ?? "")}]`;
  if (typeof e == "function") return `[Function ${e.name || "anonymous"}]`;
  if (typeof e != "object") return String(e);
  if (e instanceof Date) return e.toISOString();
  if (e instanceof Error) return {
    name: e.name,
    message: truncateString(e.message)
  };
  if (n >= MAX_SCOPE_UPDATE_DEPTH) return "[Truncated]";
  if (a.has(e)) return "[Circular]";
  if (a.add(e), Array.isArray(e)) {
    const r = [];
    for (const o of e.slice(0, MAX_SCOPE_UPDATE_ARRAY_ITEMS)) r.push(sanitizeForScopeUpdate(o, a, n + 1));
    return e.length > MAX_SCOPE_UPDATE_ARRAY_ITEMS && r.push(`[... ${e.length - MAX_SCOPE_UPDATE_ARRAY_ITEMS} more items]`), r;
  }
  const t = {},
    s = Object.entries(e);
  for (const [r, o] of s.slice(0, MAX_SCOPE_UPDATE_OBJECT_KEYS)) t[r] = sanitizeForScopeUpdate(o, a, n + 1);
  return s.length > MAX_SCOPE_UPDATE_OBJECT_KEYS && (t.__truncatedKeys = s.length - MAX_SCOPE_UPDATE_OBJECT_KEYS), t;
}
function measureSerializedSize(e, a) {
  return addSerializedSize(e, a, 0);
}
function addSerializedSize(e, a, n) {
  if (n > a) return n;
  if (e === null) return n + 4;
  const t = typeof e;
  if (t === "string" || t === "number" || t === "boolean") return n + JSON.stringify(e).length;
  if (t !== "object") return n + 4;
  if (Array.isArray(e)) {
    n += 2;
    for (let r = 0; r < e.length; r++) if (r > 0 && (n += 1), n = addSerializedSize(e[r], a, n), n > a) return n;
    return n;
  }
  n += 2;
  let s = !0;
  for (const [r, o] of Object.entries(e)) if (!(o === void 0 || typeof o == "function" || typeof o == "symbol") && (s || (n += 1), s = !1, n += JSON.stringify(r).length + 1, n = addSerializedSize(o, a, n), n > a)) return n;
  return n;
}
function boundScopeUpdateBytes(e) {
  let a = MAX_SCOPE_UPDATE_TOTAL_BYTES;
  const n = [];
  for (let t = e.length - 1; t >= 0; t--) {
    let s = e[t],
      r = measureSerializedSize(s, a);
    if (r > a) {
      if (n.length > 0) break;
      if (s = {
        ...s,
        data: {
          __truncatedBytes: r
        }
      }, r = measureSerializedSize(s, a), r > a) continue;
    }
    a -= r, n.push(s);
  }
  return n.reverse();
}
function sanitizeBreadcrumbsForScopeUpdate(e) {
  return e.slice(-MAX_SCOPE_UPDATE_BREADCRUMBS).map(n => {
    const t = {};
    for (const [s, r] of Object.entries(n)) t[s] = sanitizeForScopeUpdate(r, new WeakSet(), 0);
    return t;
  });
}
function createCoalescedScopeUpdateSender(e, a) {
  const n = a?.coalesceMs ?? SCOPE_UPDATE_COALESCE_MS,
    t = a?.scheduler ?? defaultScopeUpdateScheduler;
  let s = [],
    r,
    o = !1;
  const i = () => {
    if (r !== void 0 && (t.cancel(r), r = void 0), s.length === 0) return;
    const l = boundScopeUpdateBytes(s.slice(-MAX_SCOPE_UPDATE_BREADCRUMBS));
    s = [], l.length !== 0 && e({
      breadcrumbs: l
    });
  };
  return {
    enqueueBreadcrumbs: l => {
      if (o || l.length === 0) return !1;
      const m = sanitizeBreadcrumbsForScopeUpdate(l);
      return m.length === 0 ? !1 : (s.length + m.length > MAX_SCOPE_UPDATE_BREADCRUMBS && i(), s = s.concat(m), s.length > MAX_SCOPE_UPDATE_BREADCRUMBS && (s = s.slice(-MAX_SCOPE_UPDATE_BREADCRUMBS)), r === void 0 && (r = t.schedule(i, n)), !0);
    },
    flush: i,
    dispose: () => {
      o || (o = !0, i());
    }
  };
}
var REPLAY_INTEGRATION_OPTIONS = {
    maskAllText: !1,
    maskAllInputs: !1,
    blockAllMedia: !1,
    useCompression: !0
  },
  compressionWorkerUrl,
  compressionWorkerUrlResolved = !1;
function getCompressionWorkerUrl() {
  if (!compressionWorkerUrlResolved) {
    compressionWorkerUrlResolved = !0;
    try {
      const e = FileAccess.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        a = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: n => n
        });
      compressionWorkerUrl = a ? a.createScriptURL(e) : e;
    } catch {
      compressionWorkerUrl = void 0;
    }
  }
  return compressionWorkerUrl;
}
async function ensureReplayIntegration(e) {
  const a = e.getIntegrationByName("Replay");
  if (a) return a;
  try {
    const {
      replayIntegration: n,
      breadcrumbsIntegration: t
    } = await import("@sentry/browser");
    e.getIntegrationByName("Breadcrumbs") || addIntegration(t({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const s = getCompressionWorkerUrl();
    return addIntegration(n({
      ...REPLAY_INTEGRATION_OPTIONS,
      ...(s !== void 0 ? {
        workerUrl: s
      } : {})
    })), e.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
var replayStateUpdates = Promise.resolve();
function handleReplayConfigChange(e) {
  const {
    fromProcess: a,
    enabled: n,
    isInternalUser: t,
    replaysSessionSampleRate: s,
    previousReplaysSessionSampleRate: r
  } = e;
  if (a !== "renderer") return;
  const o = getClient();
  if (!o) return;
  const i = o.getOptions();
  i.replaysSessionSampleRate = s;
  const l = n && t;
  replayStateUpdates = replayStateUpdates.then(() => updateReplayState({
    client: o,
    previousSampleRate: r,
    newSampleRate: s,
    replayAllowed: l
  })).catch(() => {});
}
function computeReplayTransition(e) {
  const {
    previousSampleRate: a,
    newSampleRate: n,
    isRecording: t,
    roll: s
  } = e;
  if (t) {
    const o = a <= 0 || n >= a ? 1 : n / a;
    return s < o ? "none" : "stop";
  }
  const r = a <= 0 ? n : a >= 1 ? 0 : Math.max(0, n - a) / (1 - a);
  return s < r ? "start" : "none";
}
async function updateReplayState(e) {
  const {
    client: a,
    previousSampleRate: n,
    newSampleRate: t,
    replayAllowed: s
  } = e;
  if (!(s && t > 0)) {
    await a.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const o = await ensureReplayIntegration(a);
  if (!o || n === t) return;
  const i = o.getReplayId?.() !== void 0,
    l = computeReplayTransition({
      previousSampleRate: n,
      newSampleRate: t,
      isRecording: i,
      roll: Math.random()
    });
  l === "stop" ? await o.stop?.() : l === "start" && o.start?.();
}
function registerConfigChange(e, a) {
  return a.onProcessConfigUpdate(n => {
    const t = getProcessGlobalState().replaysSessionSampleRate,
      s = n.isInternalUser === !0,
      o = n.enabled && s ? n.replaysSessionSampleRate : 0;
    getProcessGlobalState().enabled = n.enabled, getProcessGlobalState().allowCrashReportsWhenDisabled = n.allowCrashReportsWhenDisabled, getProcessGlobalState().loggerSampleRate = n.loggerSampleRate, getProcessGlobalState().profilesSampleRate = n.profilesSampleRate, getProcessGlobalState().jsonStringifySampleRate = n.jsonStringifySampleRate, getProcessGlobalState().replaysSessionSampleRate = o, getProcessGlobalState().isInternalUser = s, handleReplayConfigChange({
      fromProcess: e,
      enabled: n.enabled,
      isInternalUser: s,
      replaysSessionSampleRate: o,
      previousReplaysSessionSampleRate: t
    });
  });
}
function registerSendEnvelope(e, a, n, t = makePromiseBuffer(64)) {
  const s = {
      flush: o => (n?.flush(), t.drain(o)),
      send: o => (n?.flush(), t.add(() => a.sendEnvelope(e, o)).then(() => ({
        statusCode: 200
      }), i => {
        if (i instanceof SentryError) return {};
        throw i;
      }))
    },
    r = getProcessGlobalState().buffer;
  for (const o of r) s.send(o);
  return getProcessGlobalState().buffer = [], getProcessGlobalState().transport = s, Disposable.None;
}
function registerScopeUpdate(e, a, n) {
  return e === "main" || n === void 0 || (getIsolationScope().addScopeListener(t => {
    n.enqueueBreadcrumbs(t.getScopeData().breadcrumbs) && getIsolationScope().clearBreadcrumbs();
  }), n.enqueueBreadcrumbs(getIsolationScope().getScopeData().breadcrumbs) && (n.flush(), getIsolationScope().clearBreadcrumbs())), Disposable.None;
}
function registerTracingService(e, a) {
  const n = new DisposableStore();
  n.add(registerConfigChange(e, a));
  const t = e === "main" ? void 0 : createCoalescedScopeUpdateSender(s => {
    a.sendScopeUpdate(e, s);
  });
  return t !== void 0 && n.add({
    dispose: () => t.dispose()
  }), n.add(registerSendEnvelope(e, a, t)), n.add(registerScopeUpdate(e, a, t)), n;
}
var ReasonedAbortController = class extends AbortController {
    constructor(e, a, n = 1, t) {
      super(), this._logKey = e, this._structuredLogger = a, this._samplingRate = n, this._metadata = t, this.signal.addEventListener("abort", () => this._logAbortEvent(), {
        once: !0
      });
    }
    abort(e) {
      this.signal.aborted || (this._reason = e, super.abort(e));
    }
    getReason() {
      return this._reason;
    }
    _logAbortEvent() {
      if (Math.random() >= this._samplingRate) return;
      const e = {
        reason: this._reason || "unknown",
        ...(this._metadata || {})
      };
      this._structuredLogger.info(this._logKey, "abort_controller_aborted", e);
    }
  },
  ReasonedAbortControllerFactory = class {
    constructor(e) {
      this._structuredLogger = e;
    }
    create(e, a, n = 1) {
      const t = typeof n == "number" && n >= 0 && n <= 1 ? n : 1;
      return new ReasonedAbortController(e, this._structuredLogger, t, a);
    }
  },
  OriginalAbortController = AbortController,
  LoggingAbortController = class extends OriginalAbortController {
    abort(e) {
      if (e !== void 0 && isCancellationErrorLoggingEnabled() && shouldLogCancellationDebugTrace()) {
        const a = new Error().stack ?? "";
        ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(n => a.includes(n)) && console.trace("[AbortController.abort]", e);
      }
      super.abort(e);
    }
  };
globalThis.AbortController = LoggingAbortController;