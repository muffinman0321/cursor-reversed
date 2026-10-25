function sd(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), N0(e, t);else if (x0 && Buffer.isBuffer(t)) e.writeUInt8(2), hc(e, t.byteLength), e.writeReference(ie.wrap(t));else if (t instanceof ie) e.writeUInt8(3), hc(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (q6e(t)) {
      const n = JSON.stringify(t);
      e.writeUInt8(5), N0(e, n);
      return;
    }
    e.writeUInt8(4), hc(e, t.length);
    for (const n of t) sd(e, n);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), hc(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), hc(e, t.length), e.writeReference(ie.wrap(t));else {
    const n = JSON.stringify(t);
    e.writeUInt8(5), N0(e, n);
  }
}
function id(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(pc(e)).toString();
    case 2:
      return e.read(pc(e)).buffer;
    case 3:
      return e.read(pc(e));
    case 7:
      return e.read(pc(e)).buffer;
    case 4:
      {
        const n = pc(e),
          r = [];
        for (let s = 0; s < n; s++) r.push(id(e));
        return r;
      }
    case 5:
      return JSON.parse(e.read(pc(e)).toString());
    case 6:
      return pc(e);
  }
}
function UT(e) {
  return {
    call(t, n, r) {
      return e.then(s => s.call(t, n, r));
    },
    listen(t, n) {
      const r = new VR();
      return e.then(s => r.input = s.listen(t, n)), r.event;
    }
  };
}
function K6e(e) {
  let t = !1;
  return {
    call(n, r, s) {
      return t ? e.call(n, r, s) : Rn(0).then(() => t = !0).then(() => e.call(n, r, s));
    },
    listen(n, r) {
      if (t) return e.listen(n, r);
      const s = new VR();
      return Rn(0).then(() => t = !0).then(() => s.input = e.listen(n, r)), s.event;
    }
  };
}
var D0,
  O0,
  o6,
  xT,
  L0,
  c6,
  l6,
  Tp,
  U0,
  FT,
  x0,
  d6,
  u6,
  F0,
  kp,
  W0,
  B0,
  m6,
  Oe,
  es = g({
    "ipc.js"() {
      "use strict";

      p(), $n(), le(), at(), Nt(), uc(), Ge(), re(), sT(), j(), LT(), Hn(), tt(), D0 = 50, O0 = !1, xT = class {
        constructor(e) {
          this.buffer = e, this.pos = 0;
        }
        read(e) {
          const t = this.buffer.slice(this.pos, this.pos + e);
          return this.pos += t.byteLength, t;
        }
        readUInt8() {
          return this.buffer.readUInt8(this.pos++);
        }
      }, L0 = 4 * 1024, c6 = 512 * 1024, l6 = 64 * 1024, U0 = ie.alloc(0), FT = class {
        constructor() {
          this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Tp ? (this.data = Tp, Tp = void 0) : this.data = ie.alloc(L0);
        }
        get buffer() {
          if (!this.fragments) {
            const e = ie.alloc(this.length);
            return e.set(this.data.slice(0, this.length), 0), e;
          }
          return this.flushSegment(), ie.concat(this.fragments, this.totalLength);
        }
        ensureCapacity(e) {
          const t = this.length + e;
          if (t <= this.data.byteLength) return;
          let n = Math.max(this.data.byteLength * 2, L0);
          for (; n < t;) n *= 2;
          const r = ie.alloc(n);
          this.length > 0 && r.set(this.data.slice(0, this.length), 0), this.data = r;
        }
        flushSegment() {
          this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
        }
        write(e) {
          this.ensureCapacity(e.byteLength), this.data.set(e, this.length), this.length += e.byteLength, this.totalLength += e.byteLength;
        }
        writeUInt8(e) {
          this.ensureCapacity(1), this.data.buffer[this.length++] = e, this.totalLength++;
        }
        writeReference(e) {
          if (e.byteLength < l6) {
            this.write(e);
            return;
          }
          this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
        }
        dispose() {
          !Tp && this.data.byteLength <= c6 && this.data !== U0 && (Tp = this.data), this.data = U0, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
        }
      }, x0 = typeof Buffer < "u", d6 = 64 * 1024, u6 = 8, F0 = class {
        constructor(e, t, n = null, r = 1e3) {
          this.protocol = e, this.ctx = t, this.logger = n, this.timeoutDelay = r, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new Ot(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(s => this.onRawMessage(s)), this.sendResponse({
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
                this.logger?.logOutgoing(t, 0, 1, vp(e.type));
                return;
              }
            case 201:
            case 202:
            case 204:
            case 203:
              {
                const t = this.send([e.type, e.id], e.data);
                this.logger?.logOutgoing(t, e.id, 1, vp(e.type), e.data);
                return;
              }
          }
        }
        send(e, t = void 0) {
          const n = new FT();
          try {
            return sd(n, e), sd(n, t), this.sendBuffer(n.buffer);
          } finally {
            n.dispose();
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
          const t = new xT(e),
            n = O0,
            r = n ? performance.now() : 0,
            s = id(t),
            i = s[0];
          if (i !== 100 && i !== 101 && i !== 102 && i !== 103) return;
          const a = id(t);
          if (n) {
            const o = performance.now() - r;
            o > D0 && o6?.({
              durationMs: o,
              byteLength: e.byteLength,
              requestId: s[1] ?? 0,
              channelName: s[2],
              command: s[3],
              messageType: mc(i)
            });
          }
          switch (i) {
            case 100:
              return this.logger?.logIncoming(e.byteLength, s[1], 1, `${mc(i)}: ${s[2]}.${s[3]}`, a), this.onPromise({
                type: i,
                id: s[1],
                channelName: s[2],
                name: s[3],
                arg: a
              });
            case 102:
              return this.logger?.logIncoming(e.byteLength, s[1], 1, `${mc(i)}: ${s[2]}.${s[3]}`, a), this.onEventListen({
                type: i,
                id: s[1],
                channelName: s[2],
                name: s[3],
                arg: a
              });
            case 101:
              return this.logger?.logIncoming(e.byteLength, s[1], 1, `${mc(i)}`), this.disposeActiveRequest({
                type: i,
                id: s[1]
              });
            case 103:
              return this.logger?.logIncoming(e.byteLength, s[1], 1, `${mc(i)}`), this.disposeActiveRequest({
                type: i,
                id: s[1]
              });
          }
        }
        onPromise(e) {
          const t = this.channels.get(e.channelName);
          if (!t) {
            this.collectPendingRequest(e);
            return;
          }
          const n = new pr();
          let r;
          try {
            r = t.call(this.ctx, e.name, e.arg, n.token);
          } catch (a) {
            r = Promise.reject(a);
          }
          const s = e.id;
          r.then(a => {
            this.sendResponse({
              id: s,
              data: a,
              type: 201
            });
          }, a => {
            a instanceof Error ? this.sendResponse({
              id: s,
              data: {
                message: a.message,
                name: a.name,
                stack: a.stack ? a.stack.split(`
`) : void 0
              },
              type: 202
            }) : this.sendResponse({
              id: s,
              data: a,
              type: 203
            });
          }).finally(() => {
            i.dispose(), this.activeRequests.delete(e.id);
          });
          const i = ge(() => n.cancel());
          this.activeRequests.set(e.id, i);
        }
        onEventListen(e) {
          const t = this.channels.get(e.channelName);
          if (!t) {
            this.collectPendingRequest(e);
            return;
          }
          const n = e.id,
            s = t.listen(this.ctx, e.name, e.arg)(i => this.sendResponse({
              id: n,
              data: i,
              type: 204
            }));
          this.activeRequests.set(e.id, s);
        }
        disposeActiveRequest(e) {
          const t = this.activeRequests.get(e.id);
          t && (t.dispose(), this.activeRequests.delete(e.id));
        }
        collectPendingRequest(e) {
          let t = this.pendingRequests.get(e.channelName);
          t || (t = [], this.pendingRequests.set(e.channelName, t));
          const n = Wn(() => {
            console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
              id: e.id,
              data: {
                name: "Unknown channel",
                message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
                stack: void 0
              },
              type: 202
            }), n.dispose();
          }, this.timeoutDelay);
          t.push({
            request: e,
            timeoutTimer: n
          });
        }
        flushPendingRequests(e) {
          const t = this.pendingRequests.get(e);
          if (t) {
            for (const n of t) switch (n.timeoutTimer.dispose(), n.request.type) {
              case 100:
                this.onPromise(n.request);
                break;
              case 102:
                this.onEventListen(n.request);
                break;
            }
            this.pendingRequests.delete(e);
          }
        }
        dispose() {
          this.protocolListener.dispose(), wr(this.activeRequests.values()), this.activeRequests.clear();
          for (const e of this.pendingRequests.values()) wr(e.map(t => t.timeoutTimer));
          this.pendingRequests.clear();
        }
      }, kp = class {
        constructor(e, t = null) {
          this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new Te(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new Ot(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new N(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new Te(), this.protocolListener.value = this.protocol.onMessage(n => this.onBuffer(n)), this.logger = t;
        }
        getChannel(e) {
          const t = this;
          return {
            call(n, r, s) {
              return t.isDisposed ? Promise.reject(new ct()) : t.requestPromise(e, n, r, s);
            },
            listen(n, r) {
              return t.isDisposed ? O.None : t.requestEvent(e, n, r);
            }
          };
        }
        requestPromise(e, t, n, r = Ae.None) {
          const s = this.lastRequestId++,
            a = {
              id: s,
              type: 100,
              channelName: e,
              name: t,
              arg: n
            };
          if (r.isCancellationRequested) return Promise.reject(new ct());
          let o, l;
          return new Promise((u, m) => {
            if (r.isCancellationRequested) return m(new ct());
            const f = () => {
              const S = k => {
                switch (k.type) {
                  case 201:
                    this.handlers.delete(s), this._pendingRPCDetails.delete(s), u(k.data);
                    break;
                  case 202:
                    {
                      this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                      const y = new Error(k.data.message);
                      y.stack = Array.isArray(k.data.stack) ? k.data.stack.join(`
`) : k.data.stack, y.name = k.data.name, m(y);
                      break;
                    }
                  case 203:
                    this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(k.data);
                    break;
                }
              };
              this.handlers.set(s, S), this._pendingRPCDetails.set(s, {
                channelName: e,
                command: t
              });
              try {
                this.sendRequest(a);
              } catch (k) {
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(k);
              }
            };
            let v = null;
            this.state === 1 ? f() : (v = Zl(S => this.whenInitialized()), v.then(() => {
              v = null, f();
            }, () => {}));
            const T = () => {
              v ? (v.cancel(), v = null) : this.sendRequest({
                id: s,
                type: 101
              }), m(new ct());
            };
            o = r.onCancellationRequested(T), l = {
              dispose: rT(() => {
                T(), o.dispose();
              })
            }, this.activeRequests.add(l);
          }).finally(() => {
            o?.dispose(), this.activeRequests.deleteAndLeak(l), aF(l);
          });
        }
        requestEvent(e, t, n) {
          const r = this.lastRequestId++,
            i = {
              id: r,
              type: 102,
              channelName: e,
              name: t,
              arg: n
            };
          let a = null;
          const o = new N({
            onWillAddFirstListener: () => {
              if (this.isDisposed) return;
              const l = u => o.fire(u.data);
              this.handlers.set(r, l);
              const d = () => {
                this.activeRequests.add(o), this._pendingRPCDetails.set(r, {
                  channelName: e,
                  command: t
                }), this.sendRequest(i);
              };
              this.state === 1 ? d() : (a = Zl(u => this.whenInitialized()), a.then(() => {
                a = null, d();
              }, () => {}));
            },
            onDidRemoveLastListener: () => {
              const l = this.handlers.delete(r);
              a ? (a.cancel(), a = null) : l && (this.activeRequests.deleteAndLeak(o), aF(o), this._pendingRPCDetails.delete(r), this.sendRequest({
                id: r,
                type: 103
              }));
            }
          });
          return o.event;
        }
        sendRequest(e) {
          switch (e.type) {
            case 100:
            case 102:
              {
                const t = this.send([e.type, e.id, e.channelName, e.name], e.arg);
                this.logger?.logOutgoing(t, e.id, 0, `${mc(e.type)}: ${e.channelName}.${e.name}`, e.arg);
                return;
              }
            case 101:
            case 103:
              {
                const t = this.send([e.type, e.id]);
                this.logger?.logOutgoing(t, e.id, 0, mc(e.type));
                return;
              }
          }
        }
        send(e, t = void 0) {
          const n = new FT();
          try {
            return sd(n, e), sd(n, t), this.sendBuffer(n.buffer);
          } finally {
            n.dispose();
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
          const t = new xT(e),
            n = O0,
            r = n ? performance.now() : 0,
            s = id(t),
            i = s[0];
          if (i !== 200 && i !== 201 && i !== 202 && i !== 203 && i !== 204) return;
          const a = id(t);
          if (n) {
            const o = performance.now() - r;
            if (o > D0) {
              const l = s[1] ?? 0,
                d = this._pendingRPCDetails.get(l);
              o6?.({
                durationMs: o,
                byteLength: e.byteLength,
                requestId: l,
                channelName: d?.channelName,
                command: d?.command,
                messageType: vp(i)
              });
            }
          }
          switch (i) {
            case 200:
              return this.logger?.logIncoming(e.byteLength, 0, 0, vp(i)), this.onResponse({
                type: s[0]
              });
            case 201:
            case 202:
            case 204:
            case 203:
              return this.logger?.logIncoming(e.byteLength, s[1], 0, vp(i), a), this.onResponse({
                type: s[0],
                id: s[1],
                data: a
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
          return O.toPromise(this.onDidInitialize, this.initializeListener);
        }
        whenInitialized() {
          return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
        }
        dispose() {
          this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
        }
      }, W([Fe], kp.prototype, "onDidInitializePromise", null), W0 = class {
        constructor(e, t, n) {
          this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new N(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new N(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new Te(), this.disposables.add(e(({
            protocol: r,
            onDidClientDisconnect: s
          }) => {
            const i = O.once(r.onMessage),
              a = new Te(),
              o = i(l => {
                const d = new xT(l),
                  u = id(d),
                  m = new F0(r, u, t, n),
                  f = new kp(r, t);
                this.channels.forEach((T, S) => m.registerChannel(S, T));
                const v = {
                  channelServer: m,
                  channelClient: f,
                  ctx: u
                };
                this._connections.add(v), this._onDidAddConnection.fire(v), a.add(s(() => {
                  m.dispose(), f.dispose(), this._connections.delete(v), this._onDidRemoveConnection.fire(v), this.disposables.delete(a), a.dispose();
                }));
              });
            a.add(o), this.disposables.add(a);
          }));
        }
        get connections() {
          const e = [];
          return this._connections.forEach(t => e.push(t)), e;
        }
        getChannel(e, t) {
          const n = this;
          return {
            call(r, s, i) {
              let a;
              if (PR(t)) {
                const l = GFe(n.connections.filter(t));
                a = l ? Promise.resolve(l) : O.toPromise(O.filter(n.onDidAddConnection, t));
              } else a = t.routeCall(n, r, s);
              const o = a.then(l => l.channelClient.getChannel(e));
              return UT(o).call(r, s, i);
            },
            listen(r, s) {
              if (PR(t)) return n.getMulticastEvent(e, t, r, s);
              const i = t.routeEvent(n, r, s).then(a => a.channelClient.getChannel(e));
              return UT(i).listen(r, s);
            }
          };
        }
        getMulticastEvent(e, t, n, r) {
          const s = this;
          let i;
          const a = new N({
            onWillAddFirstListener: () => {
              i = new Te();
              const o = new SF(),
                l = new Map(),
                d = m => {
                  const v = m.channelClient.getChannel(e).listen(n, r),
                    T = o.add(v);
                  l.set(m, T);
                },
                u = m => {
                  const f = l.get(m);
                  f && (f.dispose(), l.delete(m));
                };
              s.connections.filter(t).forEach(d), O.filter(s.onDidAddConnection, t)(d, void 0, i), s.onDidRemoveConnection(u, void 0, i), o.event(a.fire, a, i), i.add(o);
            },
            onDidRemoveLastListener: () => {
              i?.dispose(), i = void 0;
            }
          });
          return s.disposables.add(a), a.event;
        }
        registerChannel(e, t) {
          this.channels.set(e, t);
          for (const n of this._connections) n.channelServer.registerChannel(e, t);
        }
        dispose() {
          this.disposables.dispose();
          for (const e of this._connections) e.channelClient.dispose(), e.channelServer.dispose();
          this._connections.clear(), this.channels.clear(), this._onDidAddConnection.dispose(), this._onDidRemoveConnection.dispose();
        }
      }, B0 = class {
        constructor(e, t, n = null) {
          const r = new FT();
          try {
            sd(r, t), e.send(r.buffer);
          } finally {
            r.dispose();
          }
          this.channelClient = new kp(e, n), this.channelServer = new F0(e, t, n);
        }
        getChannel(e) {
          return this.channelClient.getChannel(e);
        }
        registerChannel(e, t) {
          this.channelServer.registerChannel(e, t);
        }
        dispose() {
          this.channelClient.dispose(), this.channelServer.dispose();
        }
      }, m6 = class {
        constructor(e) {
          this.fn = e;
        }
        routeCall(e) {
          return this.route(e);
        }
        routeEvent(e) {
          return this.route(e);
        }
        async route(e) {
          for (const t of e.connections) if (await Promise.resolve(this.fn(t.ctx))) return Promise.resolve(t);
          return await O.toPromise(e.onDidAddConnection), await this.route(e);
        }
      }, (e => {
        const t = () => {};
        function n(a, o, l) {
          const d = a,
            u = l && l.disableMarshalling,
            m = v => {
              const T = d[v];
              return l?.disableEventBuffering ? T : O.buffer(T, !0, void 0, o);
            },
            f = new Map();
          for (const v in d) s(v) && f.set(v, m(v));
          return new class {
            listen(v, T, S) {
              const k = f.get(T);
              if (k) return k;
              const y = d[T];
              if (typeof y == "function") {
                if (i(T)) return y.call(d, S);
                if (s(T)) return f.set(T, m(T)), f.get(T);
              }
              throw new bi(`Event not found: ${T}`);
            }
            call(v, T, S) {
              const k = d[T];
              if (typeof k == "function") {
                if (!u && Array.isArray(S)) for (let b = 0; b < S.length; b++) S[b] = eo(S[b]);
                let y = k.apply(d, S);
                return y instanceof Promise || (y = Promise.resolve(y)), y;
              }
              throw new bi(`Method not found: ${T}`);
            }
          }();
        }
        e.fromService = n;
        function r(a, o) {
          const l = o && o.disableMarshalling;
          return new Proxy({}, {
            get(d, u) {
              if (typeof u != "symbol") {
                if (typeof u == "string") return o?.properties?.has(u) ? o.properties.get(u) : u === "dispose" ? t : i(u) ? function (m) {
                  return a.listen(u, m);
                } : s(u) ? a.listen(u) : async function (...m) {
                  let f;
                  o && !yr(o.context) ? f = [o.context, ...m] : f = m;
                  const v = await a.call(u, f);
                  return l ? v : eo(v);
                };
                throw new bi(`Property not found: ${String(u)}`);
              }
            }
          });
        }
        e.toService = r;
        function s(a) {
          return a[0] === "o" && a[1] === "n" && OF(a.charCodeAt(2));
        }
        function i(a) {
          return /^onDynamic/.test(a) && OF(a.charCodeAt(9));
        }
      })(Oe || (Oe = {}));
    }
  });
function G0(e) {
  return p6.test(e);
}
var p6,
  tr,
  St,
  Bn = g({
    "uuid.js"() {
      "use strict";

      p(), p6 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, tr = [];
      for (let e = 0; e < 256; e++) tr.push(e.toString(16).padStart(2, "0"));
      St = (function () {
        if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
        const e = new Uint8Array(16);
        return function () {
          crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
          let n = 0,
            r = "";
          return r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r += "-", r += tr[e[n++]], r += tr[e[n++]], r += "-", r += tr[e[n++]], r += tr[e[n++]], r += "-", r += tr[e[n++]], r += tr[e[n++]], r += "-", r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r += tr[e[n++]], r;
        };
      })();
    }
  });
function to() {
  return WT || (WT = ie.alloc(0)), WT;
}
function h6(e) {
  switch (e) {
    case 0:
      return "None";
    case 1:
      return "Regular";
    case 2:
      return "Control";
    case 3:
      return "Ack";
    case 5:
      return "Disconnect";
    case 6:
      return "ReplayRequest";
    case 7:
      return "PauseWriting";
    case 8:
      return "ResumeWriting";
    case 9:
      return "KeepAlive";
  }
}