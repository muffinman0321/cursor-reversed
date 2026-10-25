var Pnl,
  _rs,
  Mnl,
  Dnl,
  Nnl,
  Erf,
  Irf,
  gEi,
  Lnl,
  brs,
  Onl,
  xrf,
  Arf,
  Rrf,
  Fnl,
  yrs,
  EP,
  jD = L({
    "ipc.js"() {
      "use strict";

      E(), ho(), Xn(), za(), fo(), uM(), bi(), qt(), Nse(), Ve(), uz(), Da(), Eo(), Pnl = 50, _rs = !1, Dnl = class {
        constructor(t) {
          this.buffer = t, this.pos = 0;
        }
        read(t) {
          const e = this.buffer.slice(this.pos, this.pos + t);
          return this.pos += e.byteLength, e;
        }
        readUInt8() {
          return this.buffer.readUInt8(this.pos++);
        }
      }, Nnl = 4 * 1024, Erf = 512 * 1024, Irf = 64 * 1024, Lnl = Ar.alloc(0), brs = class {
        constructor() {
          this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, gEi ? (this.data = gEi, gEi = void 0) : this.data = Ar.alloc(Nnl);
        }
        get buffer() {
          if (!this.fragments) {
            const t = Ar.alloc(this.length);
            return t.set(this.data.slice(0, this.length), 0), t;
          }
          return this.flushSegment(), Ar.concat(this.fragments, this.totalLength);
        }
        ensureCapacity(t) {
          const e = this.length + t;
          if (e <= this.data.byteLength) return;
          let n = Math.max(this.data.byteLength * 2, Nnl);
          for (; n < e;) n *= 2;
          const i = Ar.alloc(n);
          this.length > 0 && i.set(this.data.slice(0, this.length), 0), this.data = i;
        }
        flushSegment() {
          this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
        }
        write(t) {
          this.ensureCapacity(t.byteLength), this.data.set(t, this.length), this.length += t.byteLength, this.totalLength += t.byteLength;
        }
        writeUInt8(t) {
          this.ensureCapacity(1), this.data.buffer[this.length++] = t, this.totalLength++;
        }
        writeReference(t) {
          if (t.byteLength < Irf) {
            this.write(t);
            return;
          }
          this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(t), this.totalLength += t.byteLength;
        }
        dispose() {
          !gEi && this.data.byteLength <= Erf && this.data !== Lnl && (gEi = this.data), this.data = Lnl, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
        }
      }, Onl = typeof Buffer < "u", xrf = 64 * 1024, Arf = 8, Rrf = class {
        constructor(t, e, n = null, i = 1e3) {
          this.protocol = t, this.ctx = e, this.logger = n, this.timeoutDelay = i, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new ei(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(r => this.onRawMessage(r)), this.sendResponse({
            type: 200
          });
        }
        registerChannel(t, e) {
          this.channels.set(t, e), setTimeout(() => this.flushPendingRequests(t), 0);
        }
        sendResponse(t) {
          switch (t.type) {
            case 200:
              {
                const e = this.send([t.type]);
                this.logger?.logOutgoing(e, 0, 1, mEi(t.type));
                return;
              }
            case 201:
            case 202:
            case 204:
            case 203:
              {
                const e = this.send([t.type, t.id], t.data);
                this.logger?.logOutgoing(e, t.id, 1, mEi(t.type), t.data);
                return;
              }
          }
        }
        send(t, e = void 0) {
          const n = new brs();
          try {
            return Oxn(n, t), Oxn(n, e), this.sendBuffer(n.buffer);
          } finally {
            n.dispose();
          }
        }
        sendBuffer(t) {
          try {
            return this.protocol.send(t), t.byteLength;
          } catch {
            return 0;
          }
        }
        onRawMessage(t) {
          const e = new Dnl(t),
            n = _rs,
            i = n ? performance.now() : 0,
            r = fEi(e),
            s = r[0];
          if (s !== 100 && s !== 101 && s !== 102 && s !== 103) return;
          const o = fEi(e);
          if (n) {
            const a = performance.now() - i;
            a > Pnl && Mnl?.({
              durationMs: a,
              byteLength: t.byteLength,
              requestId: r[1] ?? 0,
              channelName: r[2],
              command: r[3],
              messageType: Qzt(s)
            });
          }
          switch (s) {
            case 100:
              return this.logger?.logIncoming(t.byteLength, r[1], 1, `${Qzt(s)}: ${r[2]}.${r[3]}`, o), this.onPromise({
                type: s,
                id: r[1],
                channelName: r[2],
                name: r[3],
                arg: o
              });
            case 102:
              return this.logger?.logIncoming(t.byteLength, r[1], 1, `${Qzt(s)}: ${r[2]}.${r[3]}`, o), this.onEventListen({
                type: s,
                id: r[1],
                channelName: r[2],
                name: r[3],
                arg: o
              });
            case 101:
              return this.logger?.logIncoming(t.byteLength, r[1], 1, `${Qzt(s)}`), this.disposeActiveRequest({
                type: s,
                id: r[1]
              });
            case 103:
              return this.logger?.logIncoming(t.byteLength, r[1], 1, `${Qzt(s)}`), this.disposeActiveRequest({
                type: s,
                id: r[1]
              });
          }
        }
        onPromise(t) {
          const e = this.channels.get(t.channelName);
          if (!e) {
            this.collectPendingRequest(t);
            return;
          }
          const n = new Al();
          let i;
          try {
            i = e.call(this.ctx, t.name, t.arg, n.token);
          } catch (o) {
            i = Promise.reject(o);
          }
          const r = t.id;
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
            s.dispose(), this.activeRequests.delete(t.id);
          });
          const s = On(() => n.cancel());
          this.activeRequests.set(t.id, s);
        }
        onEventListen(t) {
          const e = this.channels.get(t.channelName);
          if (!e) {
            this.collectPendingRequest(t);
            return;
          }
          const n = t.id,
            r = e.listen(this.ctx, t.name, t.arg)(s => this.sendResponse({
              id: n,
              data: s,
              type: 204
            }));
          this.activeRequests.set(t.id, r);
        }
        disposeActiveRequest(t) {
          const e = this.activeRequests.get(t.id);
          e && (e.dispose(), this.activeRequests.delete(t.id));
        }
        collectPendingRequest(t) {
          let e = this.pendingRequests.get(t.channelName);
          e || (e = [], this.pendingRequests.set(t.channelName, e));
          const n = $l(() => {
            console.error(`Unknown channel: ${t.channelName}`), t.type === 100 && this.sendResponse({
              id: t.id,
              data: {
                name: "Unknown channel",
                message: `Channel name '${t.channelName}' timed out after ${this.timeoutDelay}ms`,
                stack: void 0
              },
              type: 202
            }), n.dispose();
          }, this.timeoutDelay);
          e.push({
            request: t,
            timeoutTimer: n
          });
        }
        flushPendingRequests(t) {
          const e = this.pendingRequests.get(t);
          if (e) {
            for (const n of e) switch (n.timeoutTimer.dispose(), n.request.type) {
              case 100:
                this.onPromise(n.request);
                break;
              case 102:
                this.onEventListen(n.request);
                break;
            }
            this.pendingRequests.delete(t);
          }
        }
        dispose() {
          this.protocolListener.dispose(), Bc(this.activeRequests.values()), this.activeRequests.clear();
          for (const t of this.pendingRequests.values()) Bc(t.map(e => e.timeoutTimer));
          this.pendingRequests.clear();
        }
      }, Fnl = class {
        constructor(t, e = null) {
          this.protocol = t, this.isDisposed = !1, this.state = 0, this.activeRequests = new Pt(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new ei(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new Ze(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new Pt(), this.protocolListener.value = this.protocol.onMessage(n => this.onBuffer(n)), this.logger = e;
        }
        getChannel(t) {
          const e = this;
          return {
            call(n, i, r) {
              return e.isDisposed ? Promise.reject(new Mc()) : e.requestPromise(t, n, i, r);
            },
            listen(n, i) {
              return e.isDisposed ? sn.None : e.requestEvent(t, n, i);
            }
          };
        }
        requestPromise(t, e, n, i = Qs.None) {
          const r = this.lastRequestId++,
            o = {
              id: r,
              type: 100,
              channelName: t,
              name: e,
              arg: n
            };
          if (i.isCancellationRequested) return Promise.reject(new Mc());
          let a, l;
          return new Promise((u, d) => {
            if (i.isCancellationRequested) return d(new Mc());
            const h = () => {
              const g = _ => {
                switch (_.type) {
                  case 201:
                    this.handlers.delete(r), this._pendingRPCDetails.delete(r), u(_.data);
                    break;
                  case 202:
                    {
                      this.handlers.delete(r), this._pendingRPCDetails.delete(r);
                      const b = new Error(_.data.message);
                      b.stack = Array.isArray(_.data.stack) ? _.data.stack.join(`
`) : _.data.stack, b.name = _.data.name, d(b);
                      break;
                    }
                  case 203:
                    this.handlers.delete(r), this._pendingRPCDetails.delete(r), d(_.data);
                    break;
                }
              };
              this.handlers.set(r, g), this._pendingRPCDetails.set(r, {
                channelName: t,
                command: e
              });
              try {
                this.sendRequest(o);
              } catch (_) {
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), d(_);
              }
            };
            let p = null;
            this.state === 1 ? h() : (p = XE(g => this.whenInitialized()), p.then(() => {
              p = null, h();
            }, () => {}));
            const f = () => {
              p ? (p.cancel(), p = null) : this.sendRequest({
                id: r,
                type: 101
              }), d(new Mc());
            };
            a = i.onCancellationRequested(f), l = {
              dispose: aZ(() => {
                f(), a.dispose();
              })
            }, this.activeRequests.add(l);
          }).finally(() => {
            a?.dispose(), this.activeRequests.deleteAndLeak(l), nF(l);
          });
        }
        requestEvent(t, e, n) {
          const i = this.lastRequestId++,
            s = {
              id: i,
              type: 102,
              channelName: t,
              name: e,
              arg: n
            };
          let o = null;
          const a = new Ze({
            onWillAddFirstListener: () => {
              if (this.isDisposed) return;
              const l = u => a.fire(u.data);
              this.handlers.set(i, l);
              const c = () => {
                this.activeRequests.add(a), this._pendingRPCDetails.set(i, {
                  channelName: t,
                  command: e
                }), this.sendRequest(s);
              };
              this.state === 1 ? c() : (o = XE(u => this.whenInitialized()), o.then(() => {
                o = null, c();
              }, () => {}));
            },
            onDidRemoveLastListener: () => {
              const l = this.handlers.delete(i);
              o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(a), nF(a), this._pendingRPCDetails.delete(i), this.sendRequest({
                id: i,
                type: 103
              }));
            }
          });
          return a.event;
        }
        sendRequest(t) {
          switch (t.type) {
            case 100:
            case 102:
              {
                const e = this.send([t.type, t.id, t.channelName, t.name], t.arg);
                this.logger?.logOutgoing(e, t.id, 0, `${Qzt(t.type)}: ${t.channelName}.${t.name}`, t.arg);
                return;
              }
            case 101:
            case 103:
              {
                const e = this.send([t.type, t.id]);
                this.logger?.logOutgoing(e, t.id, 0, Qzt(t.type));
                return;
              }
          }
        }
        send(t, e = void 0) {
          const n = new brs();
          try {
            return Oxn(n, t), Oxn(n, e), this.sendBuffer(n.buffer);
          } finally {
            n.dispose();
          }
        }
        sendBuffer(t) {
          try {
            return this.protocol.send(t), t.byteLength;
          } catch {
            return 0;
          }
        }
        onBuffer(t) {
          const e = new Dnl(t),
            n = _rs,
            i = n ? performance.now() : 0,
            r = fEi(e),
            s = r[0];
          if (s !== 200 && s !== 201 && s !== 202 && s !== 203 && s !== 204) return;
          const o = fEi(e);
          if (n) {
            const a = performance.now() - i;
            if (a > Pnl) {
              const l = r[1] ?? 0,
                c = this._pendingRPCDetails.get(l);
              Mnl?.({
                durationMs: a,
                byteLength: t.byteLength,
                requestId: l,
                channelName: c?.channelName,
                command: c?.command,
                messageType: mEi(s)
              });
            }
          }
          switch (s) {
            case 200:
              return this.logger?.logIncoming(t.byteLength, 0, 0, mEi(s)), this.onResponse({
                type: r[0]
              });
            case 201:
            case 202:
            case 204:
            case 203:
              return this.logger?.logIncoming(t.byteLength, r[1], 0, mEi(s), o), this.onResponse({
                type: r[0],
                id: r[1],
                data: o
              });
          }
        }
        onResponse(t) {
          if (t.type === 200) {
            this.state = 1, this._onDidInitialize.fire();
            return;
          }
          this.handlers.get(t.id)?.(t);
        }
        get onDidInitializePromise() {
          return sn.toPromise(this.onDidInitialize, this.initializeListener);
        }
        whenInitialized() {
          return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
        }
        dispose() {
          this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
        }
      }, Ae([cl], Fnl.prototype, "onDidInitializePromise", null), yrs = class {
        constructor(t, e, n = null) {
          const i = new brs();
          try {
            Oxn(i, e), t.send(i.buffer);
          } finally {
            i.dispose();
          }
          this.channelClient = new Fnl(t, n), this.channelServer = new Rrf(t, e, n);
        }
        getChannel(t) {
          return this.channelClient.getChannel(t);
        }
        registerChannel(t, e) {
          this.channelServer.registerChannel(t, e);
        }
        dispose() {
          this.channelClient.dispose(), this.channelServer.dispose();
        }
      }, (t => {
        const e = () => {};
        function n(o, a, l) {
          const c = o,
            u = l && l.disableMarshalling,
            d = p => {
              const f = c[p];
              return l?.disableEventBuffering ? f : sn.buffer(f, !0, void 0, a);
            },
            h = new Map();
          for (const p in c) r(p) && h.set(p, d(p));
          return new class {
            listen(p, f, g) {
              const _ = h.get(f);
              if (_) return _;
              const b = c[f];
              if (typeof b == "function") {
                if (s(f)) return b.call(c, g);
                if (r(f)) return h.set(f, d(f)), h.get(f);
              }
              throw new uD(`Event not found: ${f}`);
            }
            call(p, f, g) {
              const _ = c[f];
              if (typeof _ == "function") {
                if (!u && Array.isArray(g)) for (let y = 0; y < g.length; y++) g[y] = _Y(g[y]);
                let b = _.apply(c, g);
                return b instanceof Promise || (b = Promise.resolve(b)), b;
              }
              throw new uD(`Method not found: ${f}`);
            }
          }();
        }
        t.fromService = n;
        function i(o, a) {
          const l = a && a.disableMarshalling;
          return new Proxy({}, {
            get(c, u) {
              if (typeof u != "symbol") {
                if (typeof u == "string") return a?.properties?.has(u) ? a.properties.get(u) : u === "dispose" ? e : s(u) ? function (d) {
                  return o.listen(u, d);
                } : r(u) ? o.listen(u) : async function (...d) {
                  let h;
                  a && !G0(a.context) ? h = [a.context, ...d] : h = d;
                  const p = await o.call(u, h);
                  return l ? p : _Y(p);
                };
                throw new uD(`Property not found: ${String(u)}`);
              }
            }
          });
        }
        t.toService = i;
        function r(o) {
          return o[0] === "o" && o[1] === "n" && dAe(o.charCodeAt(2));
        }
        function s(o) {
          return /^onDynamic/.test(o) && dAe(o.charCodeAt(9));
        }
      })(EP || (EP = {}));
    }
  });
function OTt() {
  return Srs || (Srs = Ar.alloc(0)), Srs;
}
function Prf(t) {
  switch (t) {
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