var $yo,
  oZi,
  Hyo,
  Wyo,
  Gyo,
  Pdh,
  Ldh,
  Y3n,
  jyo,
  aZi,
  Vyo,
  Ndh,
  Odh,
  Fdh,
  qyo,
  cZi,
  Nx,
  NR = W({
    "ipc.js"() {
      "use strict";

      I(), br(), gn(), Fo(), Lr(), dw(), ii(), Ct(), r$(), we(), f2(), Ls(), Ir(), $yo = 50, oZi = !1, Wyo = class {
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
      }, Gyo = 4 * 1024, Pdh = 512 * 1024, Ldh = 64 * 1024, jyo = Ai.alloc(0), aZi = class {
        constructor() {
          this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Y3n ? (this.data = Y3n, Y3n = void 0) : this.data = Ai.alloc(Gyo);
        }
        get buffer() {
          if (!this.fragments) {
            const e = Ai.alloc(this.length);
            return e.set(this.data.slice(0, this.length), 0), e;
          }
          return this.flushSegment(), Ai.concat(this.fragments, this.totalLength);
        }
        ensureCapacity(e) {
          const t = this.length + e;
          if (t <= this.data.byteLength) return;
          let n = Math.max(this.data.byteLength * 2, Gyo);
          for (; n < t;) n *= 2;
          const i = Ai.alloc(n);
          this.length > 0 && i.set(this.data.slice(0, this.length), 0), this.data = i;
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
          if (e.byteLength < Ldh) {
            this.write(e);
            return;
          }
          this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
        }
        dispose() {
          !Y3n && this.data.byteLength <= Pdh && this.data !== jyo && (Y3n = this.data), this.data = jyo, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
        }
      }, Vyo = typeof Buffer < "u", Ndh = 64 * 1024, Odh = 8, Fdh = class {
        constructor(e, t, n = null, i = 1e3) {
          this.protocol = e, this.ctx = t, this.logger = n, this.timeoutDelay = i, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new on(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(r => this.onRawMessage(r)), this.sendResponse({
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
                this.logger?.logOutgoing(t, 0, 1, z3n(e.type));
                return;
              }
            case 201:
            case 202:
            case 204:
            case 203:
              {
                const t = this.send([e.type, e.id], e.data);
                this.logger?.logOutgoing(t, e.id, 1, z3n(e.type), e.data);
                return;
              }
          }
        }
        send(e, t = void 0) {
          const n = new aZi();
          try {
            return jVt(n, e), jVt(n, t), this.sendBuffer(n.buffer);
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
          const t = new Wyo(e),
            n = oZi,
            i = n ? performance.now() : 0,
            r = K3n(t),
            s = r[0];
          if (s !== 100 && s !== 101 && s !== 102 && s !== 103) return;
          const o = K3n(t);
          if (n) {
            const a = performance.now() - i;
            a > $yo && Hyo?.({
              durationMs: a,
              byteLength: e.byteLength,
              requestId: r[1] ?? 0,
              channelName: r[2],
              command: r[3],
              messageType: C0t(s)
            });
          }
          switch (s) {
            case 100:
              return this.logger?.logIncoming(e.byteLength, r[1], 1, `${C0t(s)}: ${r[2]}.${r[3]}`, o), this.onPromise({
                type: s,
                id: r[1],
                channelName: r[2],
                name: r[3],
                arg: o
              });
            case 102:
              return this.logger?.logIncoming(e.byteLength, r[1], 1, `${C0t(s)}: ${r[2]}.${r[3]}`, o), this.onEventListen({
                type: s,
                id: r[1],
                channelName: r[2],
                name: r[3],
                arg: o
              });
            case 101:
              return this.logger?.logIncoming(e.byteLength, r[1], 1, `${C0t(s)}`), this.disposeActiveRequest({
                type: s,
                id: r[1]
              });
            case 103:
              return this.logger?.logIncoming(e.byteLength, r[1], 1, `${C0t(s)}`), this.disposeActiveRequest({
                type: s,
                id: r[1]
              });
          }
        }
        onPromise(e) {
          const t = this.channels.get(e.channelName);
          if (!t) {
            this.collectPendingRequest(e);
            return;
          }
          const n = new So();
          let i;
          try {
            i = t.call(this.ctx, e.name, e.arg, n.token);
          } catch (o) {
            i = Promise.reject(o);
          }
          const r = e.id;
          i.then(o => {
            this.sendResponse({
              id: r,
              data: o,
              type: 201
            });
          }, o => {
            o instanceof Error ? this.sendResponse({
              id: r,
              data: {
                message: o.message,
                name: o.name,
                stack: o.stack ? o.stack.split(`
`) : void 0
              },
              type: 202
            }) : this.sendResponse({
              id: r,
              data: o,
              type: 203
            });
          }).finally(() => {
            s.dispose(), this.activeRequests.delete(e.id);
          });
          const s = en(() => n.cancel());
          this.activeRequests.set(e.id, s);
        }
        onEventListen(e) {
          const t = this.channels.get(e.channelName);
          if (!t) {
            this.collectPendingRequest(e);
            return;
          }
          const n = e.id,
            r = t.listen(this.ctx, e.name, e.arg)(s => this.sendResponse({
              id: n,
              data: s,
              type: 204
            }));
          this.activeRequests.set(e.id, r);
        }
        disposeActiveRequest(e) {
          const t = this.activeRequests.get(e.id);
          t && (t.dispose(), this.activeRequests.delete(e.id));
        }
        collectPendingRequest(e) {
          let t = this.pendingRequests.get(e.channelName);
          t || (t = [], this.pendingRequests.set(e.channelName, t));
          const n = nl(() => {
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
          this.protocolListener.dispose(), Oo(this.activeRequests.values()), this.activeRequests.clear();
          for (const e of this.pendingRequests.values()) Oo(e.map(t => t.timeoutTimer));
          this.pendingRequests.clear();
        }
      }, qyo = class {
        constructor(e, t = null) {
          this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new We(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new on(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new be(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new We(), this.protocolListener.value = this.protocol.onMessage(n => this.onBuffer(n)), this.logger = t;
        }
        getChannel(e) {
          const t = this;
          return {
            call(n, i, r) {
              return t.isDisposed ? Promise.reject(new Ml()) : t.requestPromise(e, n, i, r);
            },
            listen(n, i) {
              return t.isDisposed ? It.None : t.requestEvent(e, n, i);
            }
          };
        }
        requestPromise(e, t, n, i = ur.None) {
          const r = this.lastRequestId++,
            o = {
              id: r,
              type: 100,
              channelName: e,
              name: t,
              arg: n
            };
          if (i.isCancellationRequested) return Promise.reject(new Ml());
          let a, c;
          return new Promise((u, h) => {
            if (i.isCancellationRequested) return h(new Ml());
            const p = () => {
              const v = b => {
                switch (b.type) {
                  case 201:
                    this.handlers.delete(r), this._pendingRPCDetails.delete(r), u(b.data);
                    break;
                  case 202:
                    {
                      this.handlers.delete(r), this._pendingRPCDetails.delete(r);
                      const y = new Error(b.data.message);
                      y.stack = Array.isArray(b.data.stack) ? b.data.stack.join(`
`) : b.data.stack, y.name = b.data.name, h(y);
                      break;
                    }
                  case 203:
                    this.handlers.delete(r), this._pendingRPCDetails.delete(r), h(b.data);
                    break;
                }
              };
              this.handlers.set(r, v), this._pendingRPCDetails.set(r, {
                channelName: e,
                command: t
              });
              try {
                this.sendRequest(o);
              } catch (b) {
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), h(b);
              }
            };
            let g = null;
            this.state === 1 ? p() : (g = Vb(v => this.whenInitialized()), g.then(() => {
              g = null, p();
            }, () => {}));
            const f = () => {
              g ? (g.cancel(), g = null) : this.sendRequest({
                id: r,
                type: 101
              }), h(new Ml());
            };
            a = i.onCancellationRequested(f), c = {
              dispose: f6(() => {
                f(), a.dispose();
              })
            }, this.activeRequests.add(c);
          }).finally(() => {
            a?.dispose(), this.activeRequests.deleteAndLeak(c), $O(c);
          });
        }
        requestEvent(e, t, n) {
          const i = this.lastRequestId++,
            s = {
              id: i,
              type: 102,
              channelName: e,
              name: t,
              arg: n
            };
          let o = null;
          const a = new be({
            onWillAddFirstListener: () => {
              if (this.isDisposed) return;
              const c = u => a.fire(u.data);
              this.handlers.set(i, c);
              const l = () => {
                this.activeRequests.add(a), this._pendingRPCDetails.set(i, {
                  channelName: e,
                  command: t
                }), this.sendRequest(s);
              };
              this.state === 1 ? l() : (o = Vb(u => this.whenInitialized()), o.then(() => {
                o = null, l();
              }, () => {}));
            },
            onDidRemoveLastListener: () => {
              const c = this.handlers.delete(i);
              o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(a), $O(a), this._pendingRPCDetails.delete(i), this.sendRequest({
                id: i,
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
                this.logger?.logOutgoing(t, e.id, 0, `${C0t(e.type)}: ${e.channelName}.${e.name}`, e.arg);
                return;
              }
            case 101:
            case 103:
              {
                const t = this.send([e.type, e.id]);
                this.logger?.logOutgoing(t, e.id, 0, C0t(e.type));
                return;
              }
          }
        }
        send(e, t = void 0) {
          const n = new aZi();
          try {
            return jVt(n, e), jVt(n, t), this.sendBuffer(n.buffer);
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
          const t = new Wyo(e),
            n = oZi,
            i = n ? performance.now() : 0,
            r = K3n(t),
            s = r[0];
          if (s !== 200 && s !== 201 && s !== 202 && s !== 203 && s !== 204) return;
          const o = K3n(t);
          if (n) {
            const a = performance.now() - i;
            if (a > $yo) {
              const c = r[1] ?? 0,
                l = this._pendingRPCDetails.get(c);
              Hyo?.({
                durationMs: a,
                byteLength: e.byteLength,
                requestId: c,
                channelName: l?.channelName,
                command: l?.command,
                messageType: z3n(s)
              });
            }
          }
          switch (s) {
            case 200:
              return this.logger?.logIncoming(e.byteLength, 0, 0, z3n(s)), this.onResponse({
                type: r[0]
              });
            case 201:
            case 202:
            case 204:
            case 203:
              return this.logger?.logIncoming(e.byteLength, r[1], 0, z3n(s), o), this.onResponse({
                type: r[0],
                id: r[1],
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
          return It.toPromise(this.onDidInitialize, this.initializeListener);
        }
        whenInitialized() {
          return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
        }
        dispose() {
          this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
        }
      }, re([Po], qyo.prototype, "onDidInitializePromise", null), cZi = class {
        constructor(e, t, n = null) {
          const i = new aZi();
          try {
            jVt(i, t), e.send(i.buffer);
          } finally {
            i.dispose();
          }
          this.channelClient = new qyo(e, n), this.channelServer = new Fdh(e, t, n);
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
      }, (e => {
        const t = () => {};
        function n(o, a, c) {
          const l = o,
            u = c && c.disableMarshalling,
            h = g => {
              const f = l[g];
              return c?.disableEventBuffering ? f : It.buffer(f, !0, void 0, a);
            },
            p = new Map();
          for (const g in l) r(g) && p.set(g, h(g));
          return new class {
            listen(g, f, v) {
              const b = p.get(f);
              if (b) return b;
              const y = l[f];
              if (typeof y == "function") {
                if (s(f)) return y.call(l, v);
                if (r(f)) return p.set(f, h(f)), p.get(f);
              }
              throw new $T(`Event not found: ${f}`);
            }
            call(g, f, v) {
              const b = l[f];
              if (typeof b == "function") {
                if (!u && Array.isArray(v)) for (let w = 0; w < v.length; w++) v[w] = d$(v[w]);
                let y = b.apply(l, v);
                return y instanceof Promise || (y = Promise.resolve(y)), y;
              }
              throw new $T(`Method not found: ${f}`);
            }
          }();
        }
        e.fromService = n;
        function i(o, a) {
          const c = a && a.disableMarshalling;
          return new Proxy({}, {
            get(l, u) {
              if (typeof u != "symbol") {
                if (typeof u == "string") return a?.properties?.has(u) ? a.properties.get(u) : u === "dispose" ? t : s(u) ? function (h) {
                  return o.listen(u, h);
                } : r(u) ? o.listen(u) : async function (...h) {
                  let p;
                  a && !wf(a.context) ? p = [a.context, ...h] : p = h;
                  const g = await o.call(u, p);
                  return c ? g : d$(g);
                };
                throw new $T(`Property not found: ${String(u)}`);
              }
            }
          });
        }
        e.toService = i;
        function r(o) {
          return o[0] === "o" && o[1] === "n" && $fe(o.charCodeAt(2));
        }
        function s(o) {
          return /^onDynamic/.test(o) && $fe(o.charCodeAt(9));
        }
      })(Nx || (Nx = {}));
    }
  });
function Tnt() {
  return lZi || (lZi = Ai.alloc(0)), lZi;
}
function Bdh(e) {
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