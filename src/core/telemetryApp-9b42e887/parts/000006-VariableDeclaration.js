var r2 = class {
    constructor(e, t, r = null, s = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = r, this.timeoutDelay = s, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new rt(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(i => this.onRawMessage(i)), this.sendResponse({
        type: 200
      });
    }
    registerChannel(e, t) {
      this.channels.set(e, t), setTimeout(() => this.flushPendingRequests(e), 0);
    }
    sendResponse(e) {
      switch (e.type) {
        case 200:
          {
            const t = this.send([e.type]);
            this.logger?.logOutgoing(t, 0, 1, U1(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, U1(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const r = new sr();
      try {
        return q1(r, e), q1(r, t), this.sendBuffer(r.buffer);
      } finally {
        r.dispose();
      }
    }
    sendBuffer(e) {
      try {
        return this.protocol.send(e), e.byteLength;
      } catch {
        return 0;
      }
    }
    onRawMessage(e) {
      const t = new er(e),
        r = Zt,
        s = r ? performance.now() : 0,
        i = F1(t),
        n = i[0];
      if (n !== 100 && n !== 101 && n !== 102 && n !== 103) return;
      const o = F1(t);
      if (r) {
        const a = performance.now() - s;
        a > Yt && Xt?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: i[1] ?? 0,
          channelName: i[2],
          command: i[3],
          messageType: g1(n)
        });
      }
      switch (n) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, i[1], 1, `${g1(n)}: ${i[2]}.${i[3]}`, o), this.onPromise({
            type: n,
            id: i[1],
            channelName: i[2],
            name: i[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, i[1], 1, `${g1(n)}: ${i[2]}.${i[3]}`, o), this.onEventListen({
            type: n,
            id: i[1],
            channelName: i[2],
            name: i[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, i[1], 1, `${g1(n)}`), this.disposeActiveRequest({
            type: n,
            id: i[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, i[1], 1, `${g1(n)}`), this.disposeActiveRequest({
            type: n,
            id: i[1]
          });
      }
    }
    onPromise(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const r = new ht();
      let s;
      try {
        s = t.call(this.ctx, e.name, e.arg, r.token);
      } catch (o) {
        s = Promise.reject(o);
      }
      const i = e.id;
      s.then(o => {
        this.sendResponse({
          id: i,
          data: o,
          type: 201
        });
      }, o => {
        o instanceof Error ? this.sendResponse({
          id: i,
          data: {
            message: o.message,
            name: o.name,
            stack: o.stack ? o.stack.split(`
`) : void 0
          },
          type: 202
        }) : this.sendResponse({
          id: i,
          data: o,
          type: 203
        });
      }).finally(() => {
        n.dispose(), this.activeRequests.delete(e.id);
      });
      const n = Q1(() => r.cancel());
      this.activeRequests.set(e.id, n);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const r = e.id,
        i = t.listen(this.ctx, e.name, e.arg)(n => this.sendResponse({
          id: r,
          data: n,
          type: 204
        }));
      this.activeRequests.set(e.id, i);
    }
    disposeActiveRequest(e) {
      const t = this.activeRequests.get(e.id);
      t && (t.dispose(), this.activeRequests.delete(e.id));
    }
    collectPendingRequest(e) {
      let t = this.pendingRequests.get(e.channelName);
      t || (t = [], this.pendingRequests.set(e.channelName, t));
      const r = Ei(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), r.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: r
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const r of t) switch (r.timeoutTimer.dispose(), r.request.type) {
          case 100:
            this.onPromise(r.request);
            break;
          case 102:
            this.onEventListen(r.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), T1(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) T1(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  s2 = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new w1(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new rt(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new V(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new w1(), this.protocolListener.value = this.protocol.onMessage(r => this.onBuffer(r)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(r, s, i) {
          return t.isDisposed ? Promise.reject(new a1()) : t.requestPromise(e, r, s, i);
        },
        listen(r, s) {
          return t.isDisposed ? X.None : t.requestEvent(e, r, s);
        }
      };
    }
    requestPromise(e, t, r, s = x1.None) {
      const i = this.lastRequestId++,
        o = {
          id: i,
          type: 100,
          channelName: e,
          name: t,
          arg: r
        };
      if (s.isCancellationRequested) return Promise.reject(new a1());
      let a, c;
      return new Promise((u, h) => {
        if (s.isCancellationRequested) return h(new a1());
        const p = () => {
          const I = E => {
            switch (E.type) {
              case 201:
                this.handlers.delete(i), this._pendingRPCDetails.delete(i), u(E.data);
                break;
              case 202:
                {
                  this.handlers.delete(i), this._pendingRPCDetails.delete(i);
                  const x = new Error(E.data.message);
                  x.stack = Array.isArray(E.data.stack) ? E.data.stack.join(`
`) : E.data.stack, x.name = E.data.name, h(x);
                  break;
                }
              case 203:
                this.handlers.delete(i), this._pendingRPCDetails.delete(i), h(E.data);
                break;
            }
          };
          this.handlers.set(i, I), this._pendingRPCDetails.set(i, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (E) {
            this.handlers.delete(i), this._pendingRPCDetails.delete(i), h(E);
          }
        };
        let b = null;
        this.state === 1 ? p() : (b = Ie(I => this.whenInitialized()), b.then(() => {
          b = null, p();
        }, () => {}));
        const A = () => {
          b ? (b.cancel(), b = null) : this.sendRequest({
            id: i,
            type: 101
          }), h(new a1());
        };
        a = s.onCancellationRequested(A), c = {
          dispose: He(() => {
            A(), a.dispose();
          })
        }, this.activeRequests.add(c);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(c), et(c);
      });
    }
    requestEvent(e, t, r) {
      const s = this.lastRequestId++,
        n = {
          id: s,
          type: 102,
          channelName: e,
          name: t,
          arg: r
        };
      let o = null;
      const a = new V({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const c = u => a.fire(u.data);
          this.handlers.set(s, c);
          const l = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(s, {
              channelName: e,
              command: t
            }), this.sendRequest(n);
          };
          this.state === 1 ? l() : (o = Ie(u => this.whenInitialized()), o.then(() => {
            o = null, l();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const c = this.handlers.delete(s);
          o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(a), et(a), this._pendingRPCDetails.delete(s), this.sendRequest({
            id: s,
            type: 103
          }));
        }
      });
      return a.event;
    }
    sendRequest(e) {
      switch (e.type) {
        case 100:
        case 102:
          {
            const t = this.send([e.type, e.id, e.channelName, e.name], e.arg);
            this.logger?.logOutgoing(t, e.id, 0, `${g1(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, g1(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const r = new sr();
      try {
        return q1(r, e), q1(r, t), this.sendBuffer(r.buffer);
      } finally {
        r.dispose();
      }
    }
    sendBuffer(e) {
      try {
        return this.protocol.send(e), e.byteLength;
      } catch {
        return 0;
      }
    }
    onBuffer(e) {
      const t = new er(e),
        r = Zt,
        s = r ? performance.now() : 0,
        i = F1(t),
        n = i[0];
      if (n !== 200 && n !== 201 && n !== 202 && n !== 203 && n !== 204) return;
      const o = F1(t);
      if (r) {
        const a = performance.now() - s;
        if (a > Yt) {
          const c = i[1] ?? 0,
            l = this._pendingRPCDetails.get(c);
          Xt?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: c,
            channelName: l?.channelName,
            command: l?.command,
            messageType: U1(n)
          });
        }
      }
      switch (n) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, U1(n)), this.onResponse({
            type: i[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, i[1], 0, U1(n), o), this.onResponse({
            type: i[0],
            id: i[1],
            data: o
          });
      }
    }
    onResponse(e) {
      if (e.type === 200) {
        this.state = 1, this._onDidInitialize.fire();
        return;
      }
      this.handlers.get(e.id)?.(e);
    }
    get onDidInitializePromise() {
      return X.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
_r([Ki], s2.prototype, "onDidInitializePromise", null);
var nr;
(e => {
  const t = () => {};
  function r(o, a, c) {
    const l = o,
      u = c && c.disableMarshalling,
      h = b => {
        const A = l[b];
        return c?.disableEventBuffering ? A : X.buffer(A, !0, void 0, a);
      },
      p = new Map();
    for (const b in l) i(b) && p.set(b, h(b));
    return new class {
      listen(b, A, I) {
        const E = p.get(A);
        if (E) return E;
        const x = l[A];
        if (typeof x == "function") {
          if (n(A)) return x.call(l, I);
          if (i(A)) return p.set(A, h(A)), p.get(A);
        }
        throw new k1(`Event not found: ${A}`);
      }
      call(b, A, I) {
        const E = l[A];
        if (typeof E == "function") {
          if (!u && Array.isArray(I)) for (let G = 0; G < I.length; G++) I[G] = le(I[G]);
          let x = E.apply(l, I);
          return x instanceof Promise || (x = Promise.resolve(x)), x;
        }
        throw new k1(`Method not found: ${A}`);
      }
    }();
  }
  e.fromService = r;
  function s(o, a) {
    const c = a && a.disableMarshalling;
    return new Proxy({}, {
      get(l, u) {
        if (typeof u != "symbol") {
          if (typeof u == "string") return a?.properties?.has(u) ? a.properties.get(u) : u === "dispose" ? t : n(u) ? function (h) {
            return o.listen(u, h);
          } : i(u) ? o.listen(u) : async function (...h) {
            let p;
            a && !Ur(a.context) ? p = [a.context, ...h] : p = h;
            const b = await o.call(u, p);
            return c ? b : le(b);
          };
          throw new k1(`Property not found: ${String(u)}`);
        }
      }
    });
  }
  e.toService = s;
  function i(o) {
    return o[0] === "o" && o[1] === "n" && At(o.charCodeAt(2));
  }
  function n(o) {
    return /^onDynamic/.test(o) && At(o.charCodeAt(9));
  }
})(nr || (nr = {}));
var i2 = class extends r2 {
    constructor(e) {
      super({
        send: t => {
          try {
            process.send?.(t.buffer);
          } catch {}
        },
        onMessage: X.fromNodeEventEmitter(process, "message", t => {
          if (t instanceof Uint8Array) return K.wrap(t);
          throw new Error("ipc.cp: expected Uint8Array IPC frame from parent");
        })
      }, e), process.once("disconnect", () => this.dispose());
    }
  },
  n2 = class {
    constructor(e) {
      this.appenders = e;
    }
    listen(e, t) {
      throw new Error(`Event not found: ${t}`);
    }
    call(e, t, {
      eventName: r,
      data: s
    }) {
      return t === "capture" ? (this.appenders.forEach(i => i.capture(r, s)), Promise.resolve(null)) : t === "registerAuthId" ? (this.appenders.forEach(i => i.registerAuthId(s)), Promise.resolve(null)) : (this.appenders.forEach(i => i.log(r, s)), Promise.resolve(null));
    }
  },
  z = [];
for (let e = 0; e < 256; e++) z.push(e.toString(16).padStart(2, "0"));
var sn = (function () {
    if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
    const e = new Uint8Array(16);
    return function () {
      crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
      let r = 0,
        s = "";
      return s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s += "-", s += z[e[r++]], s += z[e[r++]], s += "-", s += z[e[r++]], s += z[e[r++]], s += "-", s += z[e[r++]], s += z[e[r++]], s += "-", s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s += z[e[r++]], s;
    };
  })(),
  o1;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(r) {
    return r[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(o1 || (o1 = {}));
var nn = ce("instantiationService");
function o2(e, t, r) {
  t[o1.DI_TARGET] === t ? t[o1.DI_DEPENDENCIES].push({
    id: e,
    index: r
  }) : (t[o1.DI_DEPENDENCIES] = [{
    id: e,
    index: r
  }], t[o1.DI_TARGET] = t);
}
function ce(e) {
  if (o1.serviceIds.has(e)) return o1.serviceIds.get(e);
  const t = function (r, s, i) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    o2(t, r, i);
  };
  return t.toString = () => e, o1.serviceIds.set(e, t), t;
}
var on = ce("telemetryService"),
  an = ce("customEndpointTelemetryService"),
  ln = ce("mainProcessPerformanceTelemetryService"),
  a2 = class {
    constructor() {
      this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
    }
    registerAuthId() {}
    publicLogError() {}
    publicLogError2() {}
    publicLogCapture() {}
    setExperimentProperty() {}
  },
  cn = new a2(),
  l2 = "telemetry",
  hn = {
    id: l2,
    name: is(2254, null)
  },
  c2 = {
    registerAuthId: () => null,
    log: () => null,
    flush: () => Promise.resolve(null),
    capture: () => null
  },
  or = c2;
process.once("exit", () => or.flush());
var h2 = new n2([or]),
  u2 = new i2("telemetry");
u2.registerChannel("telemetryAppender", h2);