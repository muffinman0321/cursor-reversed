function Dzx(t, e, n) {
  let i = 1;
  return {
    call(r, s, o) {
      if (!yoy(n)) return t.call(r, s, o);
      const a = i++;
      n.onRequest?.({
        requestId: a,
        path: r,
        streaming: !1
      });
      const l = {
        $uhTrace: {
          requestId: a,
          connectionId: e
        },
        args: s
      };
      return t.call(r, l, o).then(c => (n.onResponse?.({
        requestId: a
      }), n.onResponseEnd?.(a), c), c => {
        throw Ra(c) ? n.onCancel?.(a) : n.onError?.(a, c instanceof Error && c.name || "Error"), c;
      });
    },
    listen(r, s) {
      if (!yoy(n)) return t.listen(r, s);
      const o = t.listen(r, s);
      let a;
      const l = new Ze({
        onWillAddFirstListener: () => {
          a = o(c => {
            const u = i++;
            n.onRequest?.({
              requestId: u,
              path: r,
              streaming: !1
            }), n.onResponse?.({
              requestId: u
            }), n.onResponseEnd?.(u), l.fire(c);
          });
        },
        onDidRemoveLastListener: () => {
          a?.dispose(), a = void 0;
        }
      });
      return l.event;
    }
  };
}
function Nzx(t, e, n) {
  const i = new Pt(),
    r = i.add(new ei());
  let s = !1;
  const o = () => {
    if (s && e.enabled) {
      if (!r.value) {
        const a = new Pt();
        r.value = a, (async () => {
          try {
            const l = await t.getTraceControl();
            if (a.isDisposed) return;
            if (await l.setTraceMode(!0), a.isDisposed) {
              await l.setTraceMode(!1).catch(() => {});
              return;
            }
            a.add(l.onHostRpcTrace(c => {
              c.connectionId && c.connectionId !== n || e.report(c);
            })), a.add(On(() => {
              l.setTraceMode(!1).catch(() => {});
            }));
          } catch {
            r.value === a && r.clear();
          }
        })();
      }
    } else r.clear();
  };
  return i.add(t.onDidStart(() => {
    s = !0, o();
  })), i.add(t.onDidDisconnect(() => {
    s = !1, o();
  })), i.add(e.onDidChange(() => o())), i;
}
var Ymu = new Map([["then", void 0]]);
function Lzx(t) {
  const e = sn.fromDOMEventEmitter(t, "close", () => {});
  return {
    port: t,
    onDidDisconnect: e
  };
}
var Ozx = class extends at {
  constructor(t, e, n, i) {
    super(), this._channelName = t, this._acquirePort = e, this._openTraceConnection = n, this._connectGeneration = 0, this._onDidStart = this._register(new Ze()), this.onDidStart = this._onDidStart.event, this._onDidDisconnect = this._register(new Ze()), this.onDidDisconnect = this._onDidDisconnect.event, i && this._register(Tzx(i.hostId, i.processTitle, {
      onDidStart: this.onDidStart,
      onDidDisconnect: this.onDidDisconnect,
      withDiagnosticsClient: r => this.withDiagnosticsClient(r)
    }, i.resolveTmpDir));
  }
  get isConnected() {
    return this._connection !== void 0;
  }
  async getClient() {
    for (;;) {
      const t = this._connection ??= this._connect();
      try {
        const {
          service: e
        } = await t.established;
        if (this._connection === t) return e;
      } catch (e) {
        if (!Ra(e) || this._connection === t) throw e;
      }
    }
  }
  async withClient(t) {
    const e = await this.getClient();
    try {
      return await t(e);
    } catch (n) {
      throw Ra(n) || this.resetConnection(), n;
    }
  }
  async withDiagnosticsClient(t) {
    const e = await this._getDiagnosticsClient();
    try {
      return await t(e);
    } catch (n) {
      throw Ra(n) || this.resetConnection(), n;
    }
  }
  resetConnection() {
    this._connectGeneration++;
    const t = this._connection;
    t && (this._connection = void 0, t.dispose(), this._onDidDisconnect.fire());
  }
  dispose() {
    this.resetConnection(), super.dispose();
  }
  async _getDiagnosticsClient() {
    for (;;) {
      const t = this._connection ??= this._connect();
      try {
        const {
          diagnosticsClient: e
        } = await t.established;
        if (this._connection === t) return e;
      } catch (e) {
        if (!Ra(e) || this._connection === t) throw e;
      }
    }
  }
  _connect() {
    const t = new Pt();
    let e = !1,
      n;
    const i = this._connectGeneration,
      r = {
        established: void 0,
        dispose: () => {
          e = !0, t.dispose();
        }
      },
      s = (async () => {
        let o;
        try {
          o = await this._acquirePort();
        } catch (h) {
          throw !e && this._connection === r && (this._connection = void 0, t.dispose()), h;
        }
        if (this._isConnectSuperseded(i, t)) throw o.port.close(), t.isDisposed || t.dispose(), new Mc();
        n = t.add(new Ion(o.port, `utilityHost:${this._channelName}`)), o.onDidDisconnect && t.add(o.onDidDisconnect(() => this.resetConnection()));
        const a = n.getChannel(this._channelName),
          l = this._openTraceConnection?.();
        let c = a;
        l && (t.add(On(() => l.dispose())), c = Dzx(a, l.connectionId, l.callbacks), t.add(Nzx({
          onDidStart: this.onDidStart,
          onDidDisconnect: this.onDidDisconnect,
          getTraceControl: async () => {
            if (!n || this._isConnectSuperseded(i, t)) throw new Mc();
            return EP.toService(n.getChannel(Mzx), {
              properties: Ymu
            });
          }
        }, l.backhaul, l.connectionId)));
        const u = EP.toService(c, {
            properties: Ymu
          }),
          d = EP.toService(n.getChannel(Pzx), {
            properties: Ymu
          });
        if (this._isConnectSuperseded(i, t)) throw t.isDisposed || t.dispose(), new Mc();
        return e = !0, this._onDidStart.fire(), {
          service: u,
          diagnosticsClient: d
        };
      })();
    return s.catch(() => {
      !e && this._connection === r && (this._connection = void 0, t.dispose());
    }), r.established = s, r;
  }
  _isConnectSuperseded(t, e) {
    return e.isDisposed || t !== this._connectGeneration;
  }
};
E(), kt();
var Xmu = Qn("utilityHostRpcTraceService");
E();
async function Fzx(t, e, n) {
  let i = !1,
    r;
  const s = qQe(t, e).then(a => {
      if (i) throw a.close(), new Error(`Utility host MessagePort for '${t}' arrived after timeout \u2014 closed`);
      return a;
    }),
    o = new Promise((a, l) => {
      r = setTimeout(() => {
        i = !0, l(new Error(`Timed out acquiring utility host MessagePort for '${t}' after ${n}ms`));
      }, n);
    });
  try {
    return await Promise.race([s, o]);
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}
If();
var Qmu = class extends at {
  constructor(t, e) {
    super(), this._remoteAgentService = t, this._traceService = e;
  }
  create(t, e, n = azx, i) {
    const r = i ? {
      hostId: t,
      processTitle: i,
      resolveTmpDir: s => s.get(Mke).tmpDir
    } : void 0;
    return new Ozx(e, () => this._acquirePort(t, n), () => this._traceService.openConnection(t, i), r);
  }
  async _acquirePort(t, e) {
    if (this._shouldUseRemote(e)) {
      const s = this._remoteAgentService.getConnection();
      if (!s) throw new Error(`Utility host '${t}' placement is 'remote' but no remote agent connection exists`);
      const o = s.getChannel(czx);
      return mzx(o, t);
    }
    const {
        request: n,
        response: i
      } = fzx(t),
      r = await Fzx(n, i, 15e3);
    return Lzx(r);
  }
  _shouldUseRemote(t) {
    switch (t) {
      case "local":
        return !1;
      case "remote":
        return !0;
      case "followsWorkspace":
        return this._remoteAgentService.getConnection() !== null;
    }
  }
};
Qmu = Ae([F(0, Fh), F(1, Xmu)], Qmu), Cn(lzx, Qmu, 1), E(), Lt(), Ve(), Xn(), ur(), Un(), $Rt(), E(), qt(), Ve(), ta(), E(), qt(), Ve();
function tGn(t, e) {
  return `${t}:${e}`;
}
var Bzx = class extends at {
  constructor(t, e) {
    super(), this._hostId = t, this._processTitle = e, this._enabled = !1, this._ring = new Array(1024), this._ringHead = 0, this._inflight = new Map(), this._completedByRequestId = new Map(), this._earlyHostByRequestId = new Map(), this._disableHooks = [], this._onDidComplete = this._register(new Ze()), this.onDidComplete = this._onDidComplete.event;
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(t) {
    const e = this._enabled;
    if (this._enabled = t, !t && (this._inflight.clear(), this._completedByRequestId.clear(), this._earlyHostByRequestId.clear(), e)) for (const n of this._disableHooks) n();
  }
  get hostId() {
    return this._hostId;
  }
  getTraces() {
    const t = [],
      e = Math.min(this._ringHead, 1024),
      n = this._ringHead <= 1024 ? 0 : this._ringHead % 1024;
    for (let i = 0; i < e; i++) {
      const r = this._ring[(n + i) % 1024];
      r && t.push(r);
    }
    return t;
  }
  releaseConnection(t) {
    const e = `${t}:`;
    for (const n of [...this._inflight.keys()]) n.startsWith(e) && this._inflight.delete(n);
    for (const n of [...this._completedByRequestId.keys()]) n.startsWith(e) && this._completedByRequestId.delete(n);
    for (const n of [...this._earlyHostByRequestId.keys()]) n.startsWith(e) && this._earlyHostByRequestId.delete(n);
  }
  createCallbacks(t) {
    return {
      isEnabled: () => this._enabled,
      registerDisableHook: e => {
        this._disableHooks.push(e);
        let n = !1;
        return () => {
          if (n) return;
          n = !0;
          const i = this._disableHooks.indexOf(e);
          i >= 0 && this._disableHooks.splice(i, 1);
        };
      },
      onRequest: ({
        requestId: e,
        path: n,
        streaming: i,
        bodyByteLength: r
      }) => {
        if (!this._enabled) return;
        const s = tGn(t, e);
        this._earlyHostByRequestId.delete(s);
        const o = n.slice(n.lastIndexOf("/") + 1),
          a = {
            hostId: this._hostId,
            connectionId: t,
            processTitle: this._processTitle,
            method: n,
            methodName: o,
            kind: i ? "server-streaming" : "unary",
            requestId: e,
            startTime: performance.now(),
            responseCount: 0,
            requestBytes: r
          };
        this._inflight.set(s, a);
      },
      onRequestBodySize: ({
        requestId: e,
        bodyByteLength: n,
        serializeMs: i
      }) => {
        if (!this._enabled) return;
        const r = this._inflight.get(tGn(t, e));
        r && (r.requestBytes = n, r.serializeMs = i);
      },
      onResponse: ({
        requestId: e,
        bodyByteLength: n
      }) => {
        if (!this._enabled) return;
        const i = this._inflight.get(tGn(t, e));
        i && (i.responseCount++, typeof n == "number" && (i.responseBytes = (i.responseBytes ?? 0) + n));
      },
      onResponseDeserialize: ({
        requestId: e,
        deserializeMs: n
      }) => {
        if (!this._enabled) return;
        const i = tGn(t, e),
          r = this._inflight.get(i) ?? this._completedByRequestId.get(i);
        r && (r.deserializeMs = n);
      },
      onResponseEnd: e => {
        this._enabled && this._settle(t, e, "ok");
      },
      onError: (e, n) => {
        this._enabled && this._settle(t, e, "error", n);
      },
      onCancel: e => {
        this._enabled && this._settle(t, e, "canceled");
      }
    };
  }
  _settle(t, e, n, i) {
    const r = tGn(t, e),
      s = this._inflight.get(r);
    if (!s) return;
    this._inflight.delete(r), s.endTime = performance.now(), s.durationMs = s.endTime - s.startTime, s.outcome = n, s.errorCode = i;
    const o = this._earlyHostByRequestId.get(r);
    o && (this._earlyHostByRequestId.delete(r), this._applyHostFields(s, o)), this._ring[this._ringHead % 1024] = s, this._ringHead++, this._rememberCompleted(r, s), this._onDidComplete.fire(s);
  }
  _rememberCompleted(t, e) {
    if (this._completedByRequestId.set(t, e), this._completedByRequestId.size > 1024) {
      const n = this._completedByRequestId.keys().next().value;
      n !== void 0 && this._completedByRequestId.delete(n);
    }
  }
  _applyHostFields(t, e) {
    t.hostDurationMs = e.hostDurationMs, t.decodeMs = e.decodeMs, t.implMs = e.implMs, t.encodeMs = e.encodeMs, t.durationMs !== void 0 && (t.wireLatencyMs = Math.max(0, t.durationMs - e.hostDurationMs));
  }
  applyHostTrace(t) {
    const e = tGn(t.connectionId, t.requestId),
      n = this._completedByRequestId.get(e);
    if (n) return this._applyHostFields(n, t), n;
    if (this._earlyHostByRequestId.set(e, t), this._earlyHostByRequestId.size > 1024) {
      const i = this._earlyHostByRequestId.keys().next().value;
      i !== void 0 && this._earlyHostByRequestId.delete(i);
    }
    return {
      hostId: this._hostId,
      connectionId: t.connectionId,
      processTitle: this._processTitle,
      method: t.method,
      methodName: t.methodName,
      kind: t.kind,
      requestId: t.requestId,
      startTime: 0,
      hostDurationMs: t.hostDurationMs,
      decodeMs: t.decodeMs,
      implMs: t.implMs,
      encodeMs: t.encodeMs,
      outcome: t.outcome,
      errorCode: t.errorCode,
      responseCount: t.responseCount,
      hostOnly: !0
    };
  }
};
function Uzx(t = new Date()) {
  const e = String(t.getHours()).padStart(2, "0"),
    n = String(t.getMinutes()).padStart(2, "0"),
    i = String(t.getSeconds()).padStart(2, "0"),
    r = String(t.getMilliseconds()).padStart(3, "0");
  return `${e}:${n}:${i}.${r}`;
}
function nGn(t) {
  const e = Uzx(),
    n = $zx(t),
    i = t.outcome ?? "?",
    r = t.kind === "server-streaming" ? ` (${t.kind})` : "",
    s = t.kind === "server-streaming" && t.responseCount > 0 ? ` \u2502 ${t.responseCount} chunks` : "",
    o = jzx(t),
    a = t.errorCode ? ` (${t.errorCode})` : "";
  return `[${e}] ${t.hostId}#${t.methodName}${r} \u2502 ${n} \u2502 ${i}${a}${s}${o} \u2502 rid=${t.requestId}`;
}
function gro(t) {
  return !Number.isFinite(t) || t < 0 ? "?B" : t < 1024 ? `${Math.round(t)}B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)}KB` : `${(t / (1024 * 1024)).toFixed(1)}MB`;
}
function jzx(t) {
  const e = [];
  return typeof t.requestBytes == "number" && e.push(`req ${gro(t.requestBytes)}`), typeof t.responseBytes == "number" && e.push(`resp ${gro(t.responseBytes)}`), e.length > 0 ? ` \u2502 ${e.join(" \u2502 ")}` : "";
}
function $zx(t) {
  if (t.durationMs !== void 0) {
    const n = `${t.durationMs.toFixed(1)}ms`;
    if (t.hostDurationMs !== void 0 && t.wireLatencyMs !== void 0) {
      const r = Zmu({
          hostMs: t.hostDurationMs,
          decodeMs: t.decodeMs,
          implMs: t.implMs,
          encodeMs: t.encodeMs
        }),
        s = Hzx({
          offHostMs: t.wireLatencyMs,
          serializeMs: t.serializeMs,
          deserializeMs: t.deserializeMs
        });
      return `${n} (${r} + ${s})`;
    }
    if (t.hostDurationMs !== void 0) {
      const r = Zmu({
          hostMs: t.hostDurationMs,
          decodeMs: t.decodeMs,
          implMs: t.implMs,
          encodeMs: t.encodeMs
        }),
        s = vro(t);
      return s ? `${n} (${r} \xB7 ${s})` : `${n} (${r})`;
    }
    const i = vro(t);
    return i ? `${n} (${i})` : n;
  }
  if (t.hostDurationMs !== void 0) {
    const n = Zmu({
        hostMs: t.hostDurationMs,
        decodeMs: t.decodeMs,
        implMs: t.implMs,
        encodeMs: t.encodeMs
      }).replace(/^(host [\d.]+)(\s*\[|$)/, "$1ms$2"),
      i = vro(t);
    return i ? `${n} (${i})` : n;
  }
  const e = vro(t);
  return e || "?";
}
function Zmu(t) {
  const {
      hostMs: e,
      decodeMs: n,
      implMs: i,
      encodeMs: r
    } = t,
    s = [];
  return typeof n == "number" && s.push(`decode ${n.toFixed(1)}`), typeof i == "number" && s.push(`impl ${i.toFixed(1)}`), typeof r == "number" && s.push(`encode ${r.toFixed(1)}`), s.length === 0 ? `host ${e.toFixed(1)}` : `host ${e.toFixed(1)} [${s.join(" \xB7 ")}]`;
}
function Hzx(t) {
  const {
      offHostMs: e,
      serializeMs: n,
      deserializeMs: i
    } = t,
    r = typeof n == "number",
    s = typeof i == "number";
  if (!r && !s) return `off-host ${e.toFixed(1)}`;
  const o = r ? n : 0,
    a = s ? i : 0,
    l = Math.max(0, e - o - a),
    c = [];
  return r && c.push(`encode ${n.toFixed(1)}`), c.push(`xfer ${l.toFixed(1)}`), s && c.push(`decode ${i.toFixed(1)}`), `off-host ${e.toFixed(1)} [${c.join(" \xB7 ")}]`;
}
function vro(t) {
  const e = [];
  return typeof t.serializeMs == "number" && e.push(`encode ${t.serializeMs.toFixed(1)}`), typeof t.deserializeMs == "number" && e.push(`decode ${t.deserializeMs.toFixed(1)}`), e.join(" \xB7 ");
}
function Wzx(t, e, n) {
  return t.length === 0 ? [] : e ? (e(t.join(`
`) + `
`), []) : t.length > n ? t.slice(t.length - n) : t.slice();
}
var Gzx = class extends at {
  constructor() {
    super(...arguments), this._enabled = !1, this._recorders = new Map(), this._onDidCompleteTrace = this._register(new Ze()), this.onDidCompleteTrace = this._onDidCompleteTrace.event, this._onDidCompleteHostTrace = this._register(new Ze()), this.onDidCompleteHostTrace = this._onDidCompleteHostTrace.event, this._onDidChangeMode = this._register(new Ze());
  }
  get enabled() {
    return this._enabled;
  }
  _ensureRecorder(t, e) {
    let n = this._recorders.get(t);
    return n || (n = this._register(new Bzx(t, e)), n.enabled = this._enabled, this._register(n.onDidComplete(i => this._onDidCompleteTrace.fire(i))), this._recorders.set(t, n)), n;
  }
  openConnection(t, e) {
    const n = this._ensureRecorder(t, e),
      i = xi(),
      r = this;
    let s = !1;
    const o = {
      get enabled() {
        return r._enabled;
      },
      onDidChange: this._onDidChangeMode.event,
      report: a => {
        s || r.recordHostTrace(t, {
          ...a,
          connectionId: i
        });
      }
    };
    return {
      connectionId: i,
      callbacks: n.createCallbacks(i),
      backhaul: o,
      dispose: () => {
        s || (s = !0, n.releaseConnection(i));
      }
    };
  }
  recordHostTrace(t, e) {
    const n = this._ensureRecorder(t);
    this._onDidCompleteHostTrace.fire(n.applyHostTrace(e));
  }
  setEnabled(t) {
    if (this._enabled !== t) {
      this._enabled = t;
      for (const e of this._recorders.values()) e.enabled = t;
      this._onDidChangeMode.fire();
    }
  }
};
E(), Xn(), Ve();
var qzx = class extends at {
  constructor(t, e) {
    super(), this._emit = t, this._holdMs = e, this._pending = new Map(), this._amended = new Map(), this._register(On(() => this._clearPending()));
  }
  onClientComplete(t) {
    const e = Soy(t),
      n = this._pending.get(e);
    if (n?.hostFirst) {
      n.timer.dispose(), this._pending.delete(e), this._rememberAmended(e), this._emit(nGn(t));
      return;
    }
    n?.timer.dispose();
    const i = new Pt();
    $l(() => {
      this._pending.delete(e), this._emit(nGn(t)), i.dispose();
    }, this._holdMs(), i), this._pending.set(e, {
      trace: t,
      timer: i,
      hostFirst: !1
    });
  }
  onHostComplete(t) {
    const e = Soy(t),
      n = this._pending.get(e);
    if (n && !n.hostFirst) {
      n.timer.dispose(), this._pending.delete(e), this._rememberAmended(e), this._emit(nGn(n.trace));
      return;
    }
    if (n?.hostFirst) n.timer.dispose();else if (!t.hostOnly) {
      if (this._amended.has(e)) return;
      this._rememberAmended(e), this._emit(nGn(t));
      return;
    }
    if (!t.hostOnly) return;
    const i = new Pt();
    $l(() => {
      this._pending.delete(e), this._emit(nGn(t)), i.dispose();
    }, this._holdMs(), i), this._pending.set(e, {
      trace: t,
      timer: i,
      hostFirst: !0
    });
  }
  flushPending() {
    for (const [t, e] of [...this._pending]) e.timer.dispose(), this._pending.delete(t), this._emit(nGn(e.trace));
  }
  _rememberAmended(t) {
    if (this._amended.set(t, !0), this._amended.size > 1024) {
      const e = this._amended.keys().next().value;
      e !== void 0 && this._amended.delete(e);
    }
  }
  _clearPending() {
    for (const t of this._pending.values()) t.timer.dispose();
    this._pending.clear(), this._amended.clear();
  }
};
function Soy(t) {
  return `${t.hostId}:${t.connectionId}:${t.requestId}`;
}
E();
var zzx = "Utility Host RPC";
function Vzx(t) {
  return t.processTitle ?? t.hostId;
}
function Kzx(t) {
  const e = t.outcome ?? "?",
    n = t.errorCode ? ` ${t.errorCode}` : "",
    i = [];
  typeof t.decodeMs == "number" && i.push(`host decode ${t.decodeMs.toFixed(1)}ms`), typeof t.implMs == "number" && i.push(`host impl ${t.implMs.toFixed(1)}ms`), typeof t.encodeMs == "number" && i.push(`host encode ${t.encodeMs.toFixed(1)}ms`), typeof t.serializeMs == "number" && i.push(`encode ${t.serializeMs.toFixed(1)}ms`), typeof t.deserializeMs == "number" && i.push(`decode ${t.deserializeMs.toFixed(1)}ms`);
  const r = i.length > 0 ? ` \xB7 ${i.join(" \xB7 ")}` : "",
    s = [];
  typeof t.requestBytes == "number" && s.push(`req ${gro(t.requestBytes)}`), typeof t.responseBytes == "number" && s.push(`resp ${gro(t.responseBytes)}`);
  const o = s.length > 0 ? ` \xB7 ${s.join(" \xB7 ")}` : "";
  return `${t.method} \xB7 ${e}${n}${r}${o} \xB7 rid=${t.requestId}`;
}
function koy(t) {
  if (t.endTime === void 0) return;
  const e = console.timeStamp;
  if (typeof e == "function") try {
    e(Kzx(t), t.startTime, t.endTime, Vzx(t), zzx, t.outcome === "error" ? "error" : "primary");
  } catch {}
}
sa(), aN(), To(), Cn(Xmu, Gzx, 1);
var Jmu = "utilityHostRpcTrace",
  Yzx = D(11594, null),
  xtr = class extends at {
    constructor(t, e, n) {
      super(), this._configurationService = t, this._traceService = e, this._outputService = n, this._listenerDisposable = this._register(new ei()), this._outputCoalescer = this._register(new ei()), this._buffer = [], this._flushScheduler = this._register(new Wu(() => this._flush(), 100)), this._sync(), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(idt) && this._sync();
      }));
    }
    _sync() {
      const t = GIv(this._configurationService);
      if (this._traceService.setEnabled(t), t) {
        this._ensureOutputChannel(), this._outputCoalescer.value || (this._outputCoalescer.value = new qzx(i => {
          this._buffer.push(i), this._scheduleFlush();
        }, () => 75));
        const e = this._outputCoalescer.value,
          n = new Pt();
        n.add(this._traceService.onDidCompleteTrace(i => {
          koy(i), e.onClientComplete(i);
        })), n.add(this._traceService.onDidCompleteHostTrace(i => {
          e.onHostComplete(i), (typeof i.decodeMs == "number" || typeof i.implMs == "number" || typeof i.encodeMs == "number") && koy(i);
        })), this._listenerDisposable.value = n;
      } else this._outputCoalescer.value?.flushPending(), this._outputCoalescer.clear(), this._flush(), this._buffer = [], this._listenerDisposable.clear(), this._flushScheduler.cancel();
    }
    _ensureOutputChannel() {
      const t = Ui.as(cU.OutputChannels);
      t.getChannel(Jmu) || t.registerChannel({
        id: Jmu,
        label: Yzx,
        log: !1
      });
    }
    _scheduleFlush() {
      this._flushScheduler.isScheduled() || (this._flush(), this._flushScheduler.schedule());
    }
    _flush() {
      if (this._buffer.length === 0) return;
      const t = this._outputService.getChannel(Jmu);
      this._buffer = Wzx(this._buffer, t ? e => t.append(e) : void 0, 1024), this._buffer.length > 0 && !this._flushScheduler.isScheduled() && this._flushScheduler.schedule();
    }
    dispose() {
      this._outputCoalescer.value?.flushPending(), this._outputCoalescer.clear(), this._flush(), this._buffer = [], this._flushScheduler.cancel(), super.dispose();
    }
  };
xtr.ID = "workbench.contrib.utilityHostRpcTrace", xtr = Ae([F(0, fi), F(1, Xmu), F(2, KT)], xtr), Wo(xtr.ID, xtr, Ho.AfterRestored), E(), Lt(), To(), Jf(), DF(), Ri();
var Xzx = Ui.as(_p.Configuration);
Xzx.registerConfiguration({
  properties: {
    [yh.SYSTEM_COLOR_THEME]: {
      type: "string",
      enum: ["default", "auto", "light", "dark"],
      enumDescriptions: [D(13258, null), D(13259, null), D(13260, null), D(13261, null)],
      markdownDescription: D(13262, null, Q3e(yh.COLOR_THEME), Q3e(yh.DETECT_COLOR_SCHEME)),
      default: "default",
      included: !n_,
      scope: 1,
      tags: [j3t]
    }
  }
}), E(), Un(), E(), kt(), E(), Sn();
var Qzx = Qn("workspaceTagsService"),
  Zzx = class {
    getTags() {
      return Promise.resolve({});
    }
    async getTelemetryWorkspaceId(t, e) {}
    getHashedRemotesFromUri(t, e) {
      return Promise.resolve([]);
    }
  };
Cn(Qzx, Zzx, 1), E(), To(), sa(), E(), Lt(), Rr(), Pm(), _d(), jp(), id(), M_(), Sn(), kc(), au(), fs(), Xf();
var efu = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this._dialogService = t, this._environmentService = e, this._textModelResolverService = n, this._clipboardService = i, this._openerService = o, this._nativeHostService = a, this._productService = l, this._fileService = c, this._labelService = u, Promise.all([r.when(4), s.whenInstalledExtensionsRegistered()]).then(() => {
      this._stopProfiling();
    });
  }
  _stopProfiling() {
    if (!this._environmentService.args["prof-startup-prefix"]) return;
    const t = st.file(this._environmentService.args["prof-startup-prefix"]),
      e = Dc(t),
      n = Ta(t),
      i = ["--prof-startup"];
    this._fileService.readFile(t).then(s => i.push(...s.toString().split("|"))).then(() => this._fileService.del(t, {
      recursive: !0
    })).then(() => new Promise(s => {
      const o = () => {
        this._fileService.exists(t).then(a => {
          a ? s() : setTimeout(o, 500);
        });
      };
      o();
    })).then(() => this._fileService.del(t, {
      recursive: !0
    })).then(() => this._fileService.resolve(e).then(s => (s.children ? s.children.filter(o => o.resource.path.includes(n)) : []).map(o => o.resource))).then(s => {
      const o = s.reduce((a, l) => `${a}${this._labelService.getUriLabel(l)}
`, `
`);
      return this._dialogService.confirm({
        type: "info",
        message: D(8485, null),
        detail: D(8486, null, o),
        primaryButton: D(8487, null),
        cancelButton: D(8488, null)
      }).then(a => {
        a.confirmed ? Promise.all([this._nativeHostService.showItemInFolder(s[0].fsPath), this._createPerfIssue(s.map(l => Ta(l)))]).then(() => this._dialogService.confirm({
          type: "info",
          message: D(8489, null),
          detail: D(8490, null, this._productService.nameLong),
          primaryButton: D(8491, null)
        }).then(l => {
          l.confirmed && this._nativeHostService.relaunch({
            removeArgs: i
          });
        })) : this._nativeHostService.relaunch({
          removeArgs: i
        });
      });
    });
  }
  async _createPerfIssue(t) {
    const e = this._productService.reportIssueUrl;
    if (!e) return;
    const n = smt.get(),
      i = await this._textModelResolverService.createModelReference(n.getInputUri());
    try {
      await this._clipboardService.writeText(i.object.textEditorModel.getValue());
    } finally {
      i.dispose();
    }
    const r = `
1. :warning: We have copied additional data to your clipboard. Make sure to **paste** here. :warning:
1. :warning: Make sure to **attach** these files from your *home*-directory: :warning:
${t.map(a => `-\`${a}\``).join(`
`)}
`,
      s = e,
      o = s.indexOf("?") === -1 ? "?" : "&";
    this._openerService.open(st.parse(`${s}${o}body=${encodeURIComponent(r)}`));
  }
};
efu = Ae([F(0, ud), F(1, wb), F(2, zh), F(3, Wf), F(4, Cp), F(5, nd), F(6, oc), F(7, Ah), F(8, _c), F(9, Vr), F(10, Kp)], efu), E(), Xn(), bi(), jp(), au(), zv(), g$(), $o(), S9e(), fs(), Sn(), za(), qx(), r7(), E(), A0(), jp(), g$(), fU(), $o(), qx(), r7();
var tfu = class {
  constructor(t, e, n, i, r) {
    this._editorService = t, this._paneCompositeService = e, this._lifecycleService = n, this._updateService = i, this._workspaceTrustService = r;
  }
  async _isStandardStartup() {
    if (this._lifecycleService.startupKind !== 1) return $fd(this._lifecycleService.startupKind);
    if (!this._workspaceTrustService.isWorkspaceTrusted()) return "Workspace not trusted";
    const t = this._paneCompositeService.getActivePaneComposite(0);
    if (!t || t.getId() !== FMe) return "Explorer viewlet not visible";
    const e = this._editorService.visibleEditorPanes;
    if (e.length !== 1) return `Expected text editor count : 1, Actual : ${e.length}`;
    if (!Z1(e[0].getControl())) return "Active editor is not a text editor";
    const n = this._paneCompositeService.getActivePaneComposite(1);
    if (n) return `Current active panel : ${this._paneCompositeService.getPaneComposite(n.getId(), 1)?.name}`;
    if ((await this._updateService.isLatestVersion()) === !1) return "Not on latest version, updates available";
  }
};
tfu = Ae([F(0, mr), F(1, jO), F(2, Cp), F(3, pL), F(4, NM)], tfu), ho(), Ss(), NA(), MLv(), wr(), ble(), wPe(), x$(), vYt(), TZl(), ME(), hIt(), bs(), NKl(), If(), Ja(), wu(), er();