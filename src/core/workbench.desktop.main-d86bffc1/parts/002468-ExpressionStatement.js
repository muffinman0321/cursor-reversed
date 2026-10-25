I(), I(), yi(), EH(), D2e();
var jEy = S.makeMessageType("origin.v1.GetPrPageBootstrapRequest", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: Tc
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  VEy = S.makeMessageType("origin.v1.GetPrPageBootstrapResponse", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: Bdr
  }, {
    no: 2,
    name: "change_sync_snapshot",
    kind: "message",
    T: Z$p
  }, {
    no: 3,
    name: "changeset_mergeability",
    kind: "message",
    T: Bea
  }]);
yi();
var qEy = {
    typeName: "origin.v1.OriginPrPageService",
    methods: {
      getPrPageBootstrap: {
        name: "GetPrPageBootstrap",
        I: jEy,
        O: VEy,
        kind: se.Unary
      }
    }
  },
  J$p = {
    "origin.v1.OriginService": Q$p,
    "origin.v1.OriginPrPageService": qEy
  };
function eHp(e) {
  return Object.prototype.hasOwnProperty.call(Z7p, e);
}
function tHp(e) {
  return Object.prototype.hasOwnProperty.call(a6p, e);
}
function nHp(e) {
  return Object.prototype.hasOwnProperty.call(J$p, e);
}
function iHp(e) {
  return eHp(e) || tHp(e) || nHp(e);
}
function rHp(e) {
  if (eHp(e)) return Z7p[e];
  if (tHp(e)) return a6p[e];
  if (nHp(e)) return J$p[e];
  throw new Error(`Unknown Connect transport service: ${e}`);
}
I(), I();
var yGn = class {
  constructor(e) {
    this.capacity = e, this._writeIdx = 0, this._size = 0, this._totalPushed = 0, this._buffer = new Array(e);
  }
  get length() {
    return this._size;
  }
  get totalPushed() {
    return this._totalPushed;
  }
  push(e) {
    this._totalPushed++, this._buffer[this._writeIdx] = e, this._writeIdx = (this._writeIdx + 1) % this.capacity, this._size < this.capacity && this._size++;
  }
  toArray() {
    if (this._size === 0) return [];
    if (this._size < this.capacity) return this._buffer.slice(0, this._size);
    const e = this._writeIdx;
    return this._buffer.slice(e).concat(this._buffer.slice(0, e));
  }
  clear() {
    this._buffer.fill(void 0), this._writeIdx = 0, this._size = 0, this._totalPushed = 0;
  }
};
we();
var zEy = 50,
  KEy = 50,
  YEy = 30,
  zea = 1e3,
  sHp = 10,
  SGn = new Map(),
  Mot;
function XEy(e) {
  const t = SGn.get(e.extHostPid),
    n = t === void 0 || iIy(e) ? e.capturedAtTimeMs : t.capturedAtTimeMs,
    i = nIy(t?.resourceCounters, e.resourceCounters),
    r = {
      ...e
    };
  delete r.resourceCounters;
  const s = {
    ...t,
    ...r,
    capturedAtTimeMs: n,
    ...(i === void 0 ? {} : {
      resourceCounters: i
    })
  };
  SGn.set(e.extHostPid, s);
}
function oHp(e) {
  typeof e == "number" && SGn.delete(e);
}
function ZEy() {
  SGn.clear();
}
function aHp(e) {
  if (typeof e == "number") return SGn.get(e);
}
function QEy() {
  if (Mot !== void 0) return Mot.ownerCount++, cHp(Mot);
  const e = lHp();
  if (e === void 0) return en(() => {});
  const t = new yGn(zEy),
    n = new yGn(KEy),
    i = new yGn(YEy),
    r = [];
  if (Mot = {
    longTasks: t,
    gcEvents: n,
    eventLoopLagSamples: i,
    disposables: r,
    ownerCount: 1
  }, globalThis.PerformanceObserver !== void 0) {
    const c = uHp(u => {
      for (const h of u) t.push({
        startTimeMs: h.startTime,
        durationMs: h.duration,
        name: h.name
      });
    });
    c !== void 0 && dHp(c, "longtask") && r.push(en(() => c.disconnect()));
    const l = uHp(u => {
      for (const h of u) n.push({
        startTimeMs: h.startTime,
        durationMs: h.duration,
        kind: typeof h.kind == "string" || typeof h.kind == "number" ? h.kind : null
      });
    });
    l !== void 0 && dHp(l, "gc") && r.push(en(() => l.disconnect()));
  }
  let o = e.now() + zea;
  const a = setInterval(() => {
    const c = e.now();
    i.push({
      capturedAtTimeMs: Date.now(),
      lagMs: Math.max(0, c - o)
    }), o = c + zea;
  }, zea);
  return r.push(en(() => clearInterval(a))), cHp(Mot);
}
function cHp(e) {
  let t = !1;
  return en(() => {
    if (!(t || Mot !== e) && (t = !0, e.ownerCount--, !(e.ownerCount > 0))) {
      for (const n of e.disposables) n.dispose();
      Mot = void 0;
    }
  });
}
function JEy() {
  const e = Mot,
    t = lHp();
  return e === void 0 || t === void 0 ? void 0 : {
    schemaVersion: 1,
    kind: "rendererHealth",
    capturedAtTimeMs: Date.now(),
    description: "Renderer-side health snapshot captured by the process reporting the extension-host unresponsive Sentry event. Long-task, GC, and event-loop-lag arrays are ordered oldest to newest.",
    lastLongTasks: e.longTasks.toArray(),
    lastGcEvents: e.gcEvents.toArray(),
    eventCounts: tIy(t),
    eventLoopLagSamples: e.eventLoopLagSamples.toArray()
  };
}
function eIy(e, t) {
  const n = aHp(e)?.resourceCounters;
  if (n === void 0) return;
  const i = Kea(n.samples, {
      targetTimeMs: t - 1e3,
      maxAbsDeltaMs: 1500
    }),
    r = Kea(n.samples, {
      targetTimeMs: t,
      maxAbsDeltaMs: 1500
    }),
    s = Kea(n.samples, {
      targetTimeMs: t + 5e3,
      maxAbsDeltaMs: 1500
    });
  return {
    schemaVersion: 1,
    kind: "extHostResourceCountersWindow",
    capturedAtTimeMs: Date.now(),
    detectedAtTimeMs: t,
    description: "Resource counter samples selected around the extension-host unresponsive window. Targets are T-1s before detection, T+0 at detection, and T+5s after detection; null samples mean no buffered ext-host update was available near that target.",
    targets: {
      beforeSuspect: i,
      atDetection: r,
      afterDetection5s: s
    },
    diffs: {
      detectionToAfter5s: rIy({
        start: r.selectedSample,
        end: s.selectedSample
      })
    },
    allBufferedSamples: n.samples
  };
}
function lHp() {
  const e = globalThis.performance;
  if (!(e === void 0 || typeof e.now != "function")) return e;
}
function uHp(e) {
  const t = globalThis.PerformanceObserver;
  if (t !== void 0) try {
    return new t(n => e(n.getEntries()));
  } catch {
    return;
  }
}
function dHp(e, t) {
  try {
    return e.observe({
      type: t,
      buffered: !0
    }), !0;
  } catch {
    try {
      return e.observe({
        entryTypes: [t]
      }), !0;
    } catch {
      return !1;
    }
  }
}
function tIy(e) {
  const t = e.eventCounts;
  if (t === void 0) return {};
  const n = {};
  try {
    t.forEach((i, r) => {
      n[r] = i;
    });
  } catch {
    return {};
  }
  return n;
}
function nIy(e, t) {
  if (t === void 0) return e;
  const n = [...(e?.samples ?? []), ...t.samples].slice(-sHp);
  return {
    ...t,
    historySize: sHp,
    samples: n
  };
}
function iIy(e) {
  return e.eventLoopDelayHistory !== void 0 || e.activeResources !== void 0 || e.childProcesses !== void 0;
}
function Kea(e, t) {
  let n = null,
    i = Number.POSITIVE_INFINITY;
  for (const r of e) {
    const s = Math.abs(r.capturedAtTimeMs - t.targetTimeMs);
    s < i && (n = r, i = s);
  }
  return i > t.maxAbsDeltaMs && (n = null), {
    targetTimeMs: t.targetTimeMs,
    selectedSample: n,
    deltaFromTargetMs: n === null ? null : n.capturedAtTimeMs - t.targetTimeMs
  };
}
function rIy(e) {
  return e.start === null || e.end === null ? null : {
    elapsedWallTimeMs: e.end.capturedAtTimeMs - e.start.capturedAtTimeMs,
    cpuUserMicros: e.end.cpuUsage.user - e.start.cpuUsage.user,
    cpuSystemMicros: e.end.cpuUsage.system - e.start.cpuUsage.system,
    resourceUserCPUTime: e.start.resourceUsage === null || e.end.resourceUsage === null ? null : e.end.resourceUsage.userCPUTime - e.start.resourceUsage.userCPUTime,
    resourceSystemCPUTime: e.start.resourceUsage === null || e.end.resourceUsage === null ? null : e.end.resourceUsage.systemCPUTime - e.start.resourceUsage.systemCPUTime
  };
}
var hHp = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  pHp = e => {
    throw TypeError(e);
  },
  uv = (e, t) => (n, i) => t(n, i, e),
  mHp = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && pHp("Object expected");
      var i, r;
      n && (i = t[hHp("asyncDispose")]), i === void 0 && (i = t[hHp("dispose")], n && (r = i)), typeof i != "function" && pHp("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  gHp = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function sIy(e) {
  if (e instanceof Error) return e;
  if (e !== null && typeof e == "object") {
    const t = e,
      n = typeof t.message == "string" ? t.message : typeof t.rawMessage == "string" ? t.rawMessage : void 0;
    if (n !== void 0) {
      const i = new Error(n);
      return typeof t.name == "string" && (i.name = t.name), t.agentWebSocketDiagnostics !== null && typeof t.agentWebSocketDiagnostics == "object" && Object.defineProperty(i, "agentWebSocketDiagnostics", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: t.agentWebSocketDiagnostics
      }), i;
    }
  }
  return new Error(String(e));
}
function oIy(e) {
  switch (e.mode) {
    case "all":
    case "reads":
      return {
        mode: e.mode
      };
    case "custom":
      return {
        mode: "custom",
        tools: [...e.tools]
      };
    default:
      return e;
  }
}
var fHp = e => {
  const t = e.at(0);
  return t && t === t?.toUpperCase() ? t.toLowerCase() + e.slice(1) : e;
};
function Obr(e) {
  const t = new Headers();
  if (e) for (const n of e.headers) t.append(n.key, n.value);
  return t;
}
var aIy = 256 * 1024,
  cIy = 256 * 1024,
  lIy = 2e4,
  uIy = "[push_req_context]";
function Yea(e) {
  if (!(!e || e.type === "cursorIgnore" && e.source === htr)) return {
    type: e.type,
    source: e.type === "cursorIgnore" ? e.source : void 0
  };
}