E(), E(), hr(), j$(), qle();
var E$E = x.makeMessageType("origin.v1.GetPrPageBootstrapRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Ic
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  I$E = x.makeMessageType("origin.v1.GetPrPageBootstrapResponse", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: DSs
  }, {
    no: 2,
    name: "change_sync_snapshot",
    kind: "message",
    T: x1b
  }, {
    no: 3,
    name: "changeset_mergeability",
    kind: "message",
    T: gUc
  }]);
hr();
var x$E = {
    typeName: "origin.v1.OriginPrPageService",
    methods: {
      getPrPageBootstrap: {
        name: "GetPrPageBootstrap",
        I: E$E,
        O: I$E,
        kind: Se.Unary
      }
    }
  },
  R1b = {
    "origin.v1.OriginService": A1b,
    "origin.v1.OriginPrPageService": x$E
  };
function P1b(t) {
  return Object.prototype.hasOwnProperty.call(Gyb, t);
}
function M1b(t) {
  return Object.prototype.hasOwnProperty.call(Y_b, t);
}
function D1b(t) {
  return Object.prototype.hasOwnProperty.call(R1b, t);
}
function N1b(t) {
  return P1b(t) || M1b(t) || D1b(t);
}
function L1b(t) {
  if (P1b(t)) return Gyb[t];
  if (M1b(t)) return Y_b[t];
  if (D1b(t)) return R1b[t];
  throw new Error(`Unknown Connect transport service: ${t}`);
}
E(), E();
var Hzi = class {
  constructor(t) {
    this.capacity = t, this._writeIdx = 0, this._size = 0, this._totalPushed = 0, this._buffer = new Array(t);
  }
  get length() {
    return this._size;
  }
  get totalPushed() {
    return this._totalPushed;
  }
  push(t) {
    this._totalPushed++, this._buffer[this._writeIdx] = t, this._writeIdx = (this._writeIdx + 1) % this.capacity, this._size < this.capacity && this._size++;
  }
  toArray() {
    if (this._size === 0) return [];
    if (this._size < this.capacity) return this._buffer.slice(0, this._size);
    const t = this._writeIdx;
    return this._buffer.slice(t).concat(this._buffer.slice(0, t));
  }
  clear() {
    this._buffer.fill(void 0), this._writeIdx = 0, this._size = 0, this._totalPushed = 0;
  }
};
Ve();
var A$E = 50,
  R$E = 50,
  P$E = 30,
  TUc = 1e3,
  O1b = 10,
  Wzi = new Map(),
  y3t;
function M$E(t) {
  const e = Wzi.get(t.extHostPid),
    n = e === void 0 || U$E(t) ? t.capturedAtTimeMs : e.capturedAtTimeMs,
    i = B$E(e?.resourceCounters, t.resourceCounters),
    r = {
      ...t
    };
  delete r.resourceCounters;
  const s = {
    ...e,
    ...r,
    capturedAtTimeMs: n,
    ...(i === void 0 ? {} : {
      resourceCounters: i
    })
  };
  Wzi.set(t.extHostPid, s);
}
function F1b(t) {
  typeof t == "number" && Wzi.delete(t);
}
function D$E() {
  Wzi.clear();
}
function B1b(t) {
  if (typeof t == "number") return Wzi.get(t);
}
function N$E() {
  if (y3t !== void 0) return y3t.ownerCount++, U1b(y3t);
  const t = j1b();
  if (t === void 0) return On(() => {});
  const e = new Hzi(A$E),
    n = new Hzi(R$E),
    i = new Hzi(P$E),
    r = [];
  if (y3t = {
    longTasks: e,
    gcEvents: n,
    eventLoopLagSamples: i,
    disposables: r,
    ownerCount: 1
  }, globalThis.PerformanceObserver !== void 0) {
    const l = $1b(u => {
      for (const d of u) e.push({
        startTimeMs: d.startTime,
        durationMs: d.duration,
        name: d.name
      });
    });
    l !== void 0 && H1b(l, "longtask") && r.push(On(() => l.disconnect()));
    const c = $1b(u => {
      for (const d of u) n.push({
        startTimeMs: d.startTime,
        durationMs: d.duration,
        kind: typeof d.kind == "string" || typeof d.kind == "number" ? d.kind : null
      });
    });
    c !== void 0 && H1b(c, "gc") && r.push(On(() => c.disconnect()));
  }
  let o = t.now() + TUc;
  const a = setInterval(() => {
    const l = t.now();
    i.push({
      capturedAtTimeMs: Date.now(),
      lagMs: Math.max(0, l - o)
    }), o = l + TUc;
  }, TUc);
  return r.push(On(() => clearInterval(a))), U1b(y3t);
}
function U1b(t) {
  let e = !1;
  return On(() => {
    if (!(e || y3t !== t) && (e = !0, t.ownerCount--, !(t.ownerCount > 0))) {
      for (const n of t.disposables) n.dispose();
      y3t = void 0;
    }
  });
}
function L$E() {
  const t = y3t,
    e = j1b();
  return t === void 0 || e === void 0 ? void 0 : {
    schemaVersion: 1,
    kind: "rendererHealth",
    capturedAtTimeMs: Date.now(),
    description: "Renderer-side health snapshot captured by the process reporting the extension-host unresponsive Sentry event. Long-task, GC, and event-loop-lag arrays are ordered oldest to newest.",
    lastLongTasks: t.longTasks.toArray(),
    lastGcEvents: t.gcEvents.toArray(),
    eventCounts: F$E(e),
    eventLoopLagSamples: t.eventLoopLagSamples.toArray()
  };
}
function O$E(t, e) {
  const n = B1b(t)?.resourceCounters;
  if (n === void 0) return;
  const i = EUc(n.samples, {
      targetTimeMs: e - 1e3,
      maxAbsDeltaMs: 1500
    }),
    r = EUc(n.samples, {
      targetTimeMs: e,
      maxAbsDeltaMs: 1500
    }),
    s = EUc(n.samples, {
      targetTimeMs: e + 5e3,
      maxAbsDeltaMs: 1500
    });
  return {
    schemaVersion: 1,
    kind: "extHostResourceCountersWindow",
    capturedAtTimeMs: Date.now(),
    detectedAtTimeMs: e,
    description: "Resource counter samples selected around the extension-host unresponsive window. Targets are T-1s before detection, T+0 at detection, and T+5s after detection; null samples mean no buffered ext-host update was available near that target.",
    targets: {
      beforeSuspect: i,
      atDetection: r,
      afterDetection5s: s
    },
    diffs: {
      detectionToAfter5s: j$E({
        start: r.selectedSample,
        end: s.selectedSample
      })
    },
    allBufferedSamples: n.samples
  };
}
function j1b() {
  const t = globalThis.performance;
  if (!(t === void 0 || typeof t.now != "function")) return t;
}
function $1b(t) {
  const e = globalThis.PerformanceObserver;
  if (e !== void 0) try {
    return new e(n => t(n.getEntries()));
  } catch {
    return;
  }
}
function H1b(t, e) {
  try {
    return t.observe({
      type: e,
      buffered: !0
    }), !0;
  } catch {
    try {
      return t.observe({
        entryTypes: [e]
      }), !0;
    } catch {
      return !1;
    }
  }
}
function F$E(t) {
  const e = t.eventCounts;
  if (e === void 0) return {};
  const n = {};
  try {
    e.forEach((i, r) => {
      n[r] = i;
    });
  } catch {
    return {};
  }
  return n;
}
function B$E(t, e) {
  if (e === void 0) return t;
  const n = [...(t?.samples ?? []), ...e.samples].slice(-O1b);
  return {
    ...e,
    historySize: O1b,
    samples: n
  };
}
function U$E(t) {
  return t.eventLoopDelayHistory !== void 0 || t.activeResources !== void 0 || t.childProcesses !== void 0;
}
function EUc(t, e) {
  let n = null,
    i = Number.POSITIVE_INFINITY;
  for (const r of t) {
    const s = Math.abs(r.capturedAtTimeMs - e.targetTimeMs);
    s < i && (n = r, i = s);
  }
  return i > e.maxAbsDeltaMs && (n = null), {
    targetTimeMs: e.targetTimeMs,
    selectedSample: n,
    deltaFromTargetMs: n === null ? null : n.capturedAtTimeMs - e.targetTimeMs
  };
}
function j$E(t) {
  return t.start === null || t.end === null ? null : {
    elapsedWallTimeMs: t.end.capturedAtTimeMs - t.start.capturedAtTimeMs,
    cpuUserMicros: t.end.cpuUsage.user - t.start.cpuUsage.user,
    cpuSystemMicros: t.end.cpuUsage.system - t.start.cpuUsage.system,
    resourceUserCPUTime: t.start.resourceUsage === null || t.end.resourceUsage === null ? null : t.end.resourceUsage.userCPUTime - t.start.resourceUsage.userCPUTime,
    resourceSystemCPUTime: t.start.resourceUsage === null || t.end.resourceUsage === null ? null : t.end.resourceUsage.systemCPUTime - t.start.resourceUsage.systemCPUTime
  };
}
var W1b = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  G1b = t => {
    throw TypeError(t);
  },
  ey = (t, e) => (n, i) => e(n, i, t),
  q1b = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && G1b("Object expected");
      var i, r;
      n && (i = e[W1b("asyncDispose")]), i === void 0 && (i = e[W1b("dispose")], n && (r = i)), typeof i != "function" && G1b("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  z1b = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function $$E(t) {
  if (t instanceof Error) return t;
  if (t !== null && typeof t == "object") {
    const e = t,
      n = typeof e.message == "string" ? e.message : typeof e.rawMessage == "string" ? e.rawMessage : void 0;
    if (n !== void 0) {
      const i = new Error(n);
      return typeof e.name == "string" && (i.name = e.name), e.agentWebSocketDiagnostics !== null && typeof e.agentWebSocketDiagnostics == "object" && Object.defineProperty(i, "agentWebSocketDiagnostics", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: e.agentWebSocketDiagnostics
      }), i;
    }
  }
  return new Error(String(t));
}
function H$E(t) {
  switch (t.mode) {
    case "all":
    case "reads":
      return {
        mode: t.mode
      };
    case "custom":
      return {
        mode: "custom",
        tools: [...t.tools]
      };
    default:
      return t;
  }
}
var V1b = t => {
  const e = t.at(0);
  return e && e === e?.toUpperCase() ? e.toLowerCase() + t.slice(1) : t;
};
function RKs(t) {
  const e = new Headers();
  if (t) for (const n of t.headers) e.append(n.key, n.value);
  return e;
}
var W$E = 256 * 1024,
  G$E = 256 * 1024,
  q$E = 2e4,
  z$E = "[push_req_context]";
function IUc(t) {
  if (!(!t || t.type === "cursorIgnore" && t.source === Bxi)) return {
    type: t.type,
    source: t.type === "cursorIgnore" ? t.source : void 0
  };
}