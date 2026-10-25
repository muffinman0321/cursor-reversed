function Os(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Sc(e, t);else if (jf && Buffer.isBuffer(t)) e.writeUInt8(2), lr(e, t.byteLength), e.writeReference(F.wrap(t));else if (t instanceof F) e.writeUInt8(3), lr(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (Kw(t)) {
      const i = JSON.stringify(t);
      e.writeUInt8(5), Sc(e, i);
      return;
    }
    e.writeUInt8(4), lr(e, t.length);
    for (const i of t) Os(e, i);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), lr(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), lr(e, t.length), e.writeReference(F.wrap(t));else {
    const i = JSON.stringify(t);
    e.writeUInt8(5), Sc(e, i);
  }
}
function Nr(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(cr(e)).toString();
    case 2:
      return e.read(cr(e)).buffer;
    case 3:
      return e.read(cr(e));
    case 7:
      return e.read(cr(e)).buffer;
    case 4:
      {
        const i = cr(e),
          r = [];
        for (let s = 0; s < i; s++) r.push(Nr(e));
        return r;
      }
    case 5:
      return JSON.parse(e.read(cr(e)).toString());
    case 6:
      return cr(e);
  }
}
var jw = class {
    constructor(e, t, i = null, r = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = i, this.timeoutDelay = r, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new Ft(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(s => this.onRawMessage(s)), this.sendResponse({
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
            this.logger?.logOutgoing(t, 0, 1, Cs(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, Cs(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new Kf();
      try {
        return Os(i, e), Os(i, t), this.sendBuffer(i.buffer);
      } finally {
        i.dispose();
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
      const t = new wc(e),
        i = Gf,
        r = i ? performance.now() : 0,
        s = Nr(t),
        n = s[0];
      if (n !== 100 && n !== 101 && n !== 102 && n !== 103) return;
      const o = Nr(t);
      if (i) {
        const a = performance.now() - r;
        a > Bf && qf?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: s[1] ?? 0,
          channelName: s[2],
          command: s[3],
          messageType: ar(n)
        });
      }
      switch (n) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${ar(n)}: ${s[2]}.${s[3]}`, o), this.onPromise({
            type: n,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${ar(n)}: ${s[2]}.${s[3]}`, o), this.onEventListen({
            type: n,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${ar(n)}`), this.disposeActiveRequest({
            type: n,
            id: s[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, s[1], 1, `${ar(n)}`), this.disposeActiveRequest({
            type: n,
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
      const i = new Mt();
      let r;
      try {
        r = t.call(this.ctx, e.name, e.arg, i.token);
      } catch (o) {
        r = Promise.reject(o);
      }
      const s = e.id;
      r.then(o => {
        this.sendResponse({
          id: s,
          data: o,
          type: 201
        });
      }, o => {
        o instanceof Error ? this.sendResponse({
          id: s,
          data: {
            message: o.message,
            name: o.name,
            stack: o.stack ? o.stack.split(`
`) : void 0
          },
          type: 202
        }) : this.sendResponse({
          id: s,
          data: o,
          type: 203
        });
      }).finally(() => {
        n.dispose(), this.activeRequests.delete(e.id);
      });
      const n = pe(() => i.cancel());
      this.activeRequests.set(e.id, n);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const i = e.id,
        s = t.listen(this.ctx, e.name, e.arg)(n => this.sendResponse({
          id: i,
          data: n,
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
      const i = Lr(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), i.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: i
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const i of t) switch (i.timeoutTimer.dispose(), i.request.type) {
          case 100:
            this.onPromise(i.request);
            break;
          case 102:
            this.onEventListen(i.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), ni(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) ni(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  Ec = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new ge(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new Ft(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new D(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new ge(), this.protocolListener.value = this.protocol.onMessage(i => this.onBuffer(i)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(i, r, s) {
          return t.isDisposed ? Promise.reject(new We()) : t.requestPromise(e, i, r, s);
        },
        listen(i, r) {
          return t.isDisposed ? B.None : t.requestEvent(e, i, r);
        }
      };
    }
    requestPromise(e, t, i, r = we.None) {
      const s = this.lastRequestId++,
        o = {
          id: s,
          type: 100,
          channelName: e,
          name: t,
          arg: i
        };
      if (r.isCancellationRequested) return Promise.reject(new We());
      let a, c;
      return new Promise((h, d) => {
        if (r.isCancellationRequested) return d(new We());
        const f = () => {
          const v = w => {
            switch (w.type) {
              case 201:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), h(w.data);
                break;
              case 202:
                {
                  this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                  const S = new Error(w.data.message);
                  S.stack = Array.isArray(w.data.stack) ? w.data.stack.join(`
`) : w.data.stack, S.name = w.data.name, d(S);
                  break;
                }
              case 203:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(w.data);
                break;
            }
          };
          this.handlers.set(s, v), this._pendingRPCDetails.set(s, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (w) {
            this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(w);
          }
        };
        let p = null;
        this.state === 1 ? f() : (p = Ut(v => this.whenInitialized()), p.then(() => {
          p = null, f();
        }, () => {}));
        const m = () => {
          p ? (p.cancel(), p = null) : this.sendRequest({
            id: s,
            type: 101
          }), d(new We());
        };
        a = r.onCancellationRequested(m), c = {
          dispose: ja(() => {
            m(), a.dispose();
          })
        }, this.activeRequests.add(c);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(c), Fd(c);
      });
    }
    requestEvent(e, t, i) {
      const r = this.lastRequestId++,
        n = {
          id: r,
          type: 102,
          channelName: e,
          name: t,
          arg: i
        };
      let o = null;
      const a = new D({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const c = h => a.fire(h.data);
          this.handlers.set(r, c);
          const l = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(r, {
              channelName: e,
              command: t
            }), this.sendRequest(n);
          };
          this.state === 1 ? l() : (o = Ut(h => this.whenInitialized()), o.then(() => {
            o = null, l();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const c = this.handlers.delete(r);
          o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(a), Fd(a), this._pendingRPCDetails.delete(r), this.sendRequest({
            id: r,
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
            this.logger?.logOutgoing(t, e.id, 0, `${ar(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, ar(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new Kf();
      try {
        return Os(i, e), Os(i, t), this.sendBuffer(i.buffer);
      } finally {
        i.dispose();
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
      const t = new wc(e),
        i = Gf,
        r = i ? performance.now() : 0,
        s = Nr(t),
        n = s[0];
      if (n !== 200 && n !== 201 && n !== 202 && n !== 203 && n !== 204) return;
      const o = Nr(t);
      if (i) {
        const a = performance.now() - r;
        if (a > Bf) {
          const c = s[1] ?? 0,
            l = this._pendingRPCDetails.get(c);
          qf?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: c,
            channelName: l?.channelName,
            command: l?.command,
            messageType: Cs(n)
          });
        }
      }
      switch (n) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, Cs(n)), this.onResponse({
            type: s[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, s[1], 0, Cs(n), o), this.onResponse({
            type: s[0],
            id: s[1],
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
      return B.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
C([ve], Ec.prototype, "onDidInitializePromise", null);
var Xw = class {
  constructor(e, t, i) {
    this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new D(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new D(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new ge(), this.disposables.add(e(({
      protocol: r,
      onDidClientDisconnect: s
    }) => {
      const n = B.once(r.onMessage),
        o = new ge(),
        a = n(c => {
          const l = new wc(c),
            h = Nr(l),
            d = new jw(r, h, t, i),
            f = new Ec(r, t);
          this.channels.forEach((m, v) => d.registerChannel(v, m));
          const p = {
            channelServer: d,
            channelClient: f,
            ctx: h
          };
          this._connections.add(p), this._onDidAddConnection.fire(p), o.add(s(() => {
            d.dispose(), f.dispose(), this._connections.delete(p), this._onDidRemoveConnection.fire(p), this.disposables.delete(o), o.dispose();
          }));
        });
      o.add(a), this.disposables.add(o);
    }));
  }
  get connections() {
    const e = [];
    return this._connections.forEach(t => e.push(t)), e;
  }
  getChannel(e, t) {
    const i = this;
    return {
      call(r, s, n) {
        let o;
        if (Ha(t)) {
          const c = S_(i.connections.filter(t));
          o = c ? Promise.resolve(c) : B.toPromise(B.filter(i.onDidAddConnection, t));
        } else o = t.routeCall(i, r, s);
        const a = o.then(c => c.channelClient.getChannel(e));
        return Xf(a).call(r, s, n);
      },
      listen(r, s) {
        if (Ha(t)) return i.getMulticastEvent(e, t, r, s);
        const n = t.routeEvent(i, r, s).then(o => o.channelClient.getChannel(e));
        return Xf(n).listen(r, s);
      }
    };
  }
  getMulticastEvent(e, t, i, r) {
    const s = this;
    let n;
    const o = new D({
      onWillAddFirstListener: () => {
        n = new ge();
        const a = new dy(),
          c = new Map(),
          l = d => {
            const p = d.channelClient.getChannel(e).listen(i, r),
              m = a.add(p);
            c.set(d, m);
          },
          h = d => {
            const f = c.get(d);
            f && (f.dispose(), c.delete(d));
          };
        s.connections.filter(t).forEach(l), B.filter(s.onDidAddConnection, t)(l, void 0, n), s.onDidRemoveConnection(h, void 0, n), a.event(o.fire, o, n), n.add(a);
      },
      onDidRemoveLastListener: () => {
        n?.dispose(), n = void 0;
      }
    });
    return s.disposables.add(o), o.event;
  }
  registerChannel(e, t) {
    this.channels.set(e, t);
    for (const i of this._connections) i.channelServer.registerChannel(e, t);
  }
  dispose() {
    this.disposables.dispose();
    for (const e of this._connections) e.channelClient.dispose(), e.channelServer.dispose();
    this._connections.clear(), this.channels.clear(), this._onDidAddConnection.dispose(), this._onDidRemoveConnection.dispose();
  }
};
function Xf(e) {
  return {
    call(t, i, r) {
      return e.then(s => s.call(t, i, r));
    },
    listen(t, i) {
      const r = new Zd();
      return e.then(s => r.input = s.listen(t, i)), r.event;
    }
  };
}
function Yw(e) {
  let t = !1;
  return {
    call(i, r, s) {
      return t ? e.call(i, r, s) : Ts(0).then(() => t = !0).then(() => e.call(i, r, s));
    },
    listen(i, r) {
      if (t) return e.listen(i, r);
      const s = new Zd();
      return Ts(0).then(() => t = !0).then(() => s.input = e.listen(i, r)), s.event;
    }
  };
}
var Yf = class {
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
      return await B.toPromise(e.onDidAddConnection), await this.route(e);
    }
  },
  Dt;
(e => {
  const t = () => {};
  function i(o, a, c) {
    const l = o,
      h = c && c.disableMarshalling,
      d = p => {
        const m = l[p];
        return c?.disableEventBuffering ? m : B.buffer(m, !0, void 0, a);
      },
      f = new Map();
    for (const p in l) s(p) && f.set(p, d(p));
    return new class {
      listen(p, m, v) {
        const w = f.get(m);
        if (w) return w;
        const S = l[m];
        if (typeof S == "function") {
          if (n(m)) return S.call(l, v);
          if (s(m)) return f.set(m, d(m)), f.get(m);
        }
        throw new Fi(`Event not found: ${m}`);
      }
      call(p, m, v) {
        const w = l[m];
        if (typeof w == "function") {
          if (!h && Array.isArray(v)) for (let x = 0; x < v.length; x++) v[x] = Or(v[x]);
          let S = w.apply(l, v);
          return S instanceof Promise || (S = Promise.resolve(S)), S;
        }
        throw new Fi(`Method not found: ${m}`);
      }
    }();
  }
  e.fromService = i;
  function r(o, a) {
    const c = a && a.disableMarshalling;
    return new Proxy({}, {
      get(l, h) {
        if (typeof h != "symbol") {
          if (typeof h == "string") return a?.properties?.has(h) ? a.properties.get(h) : h === "dispose" ? t : n(h) ? function (d) {
            return o.listen(h, d);
          } : s(h) ? o.listen(h) : async function (...d) {
            let f;
            a && !ot(a.context) ? f = [a.context, ...d] : f = d;
            const p = await o.call(h, f);
            return c ? p : Or(p);
          };
          throw new Fi(`Property not found: ${String(h)}`);
        }
      }
    });
  }
  e.toService = r;
  function s(o) {
    return o[0] === "o" && o[1] === "n" && rf(o.charCodeAt(2));
  }
  function n(o) {
    return /^onDynamic/.test(o) && rf(o.charCodeAt(9));
  }
})(Dt || (Dt = {})), g(), g();
function Jw(e) {
  return !!e.parentPort;
}
var Qw = class {
    constructor(e) {
      this.port = e, this.onMessage = B.fromNodeEventEmitter(this.port, "message", t => t.data ? F.wrap(t.data) : F.alloc(0)), e.start();
    }
    send(e) {
      this.port.postMessage(e.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  Zw = class kv extends Xw {
    static getOnDidClientConnect(t) {
      k_(Jw(process), "Electron Utility Process");
      const i = new D();
      return process.parentPort.on("message", r => {
        if (t?.handledClientConnection(r)) return;
        const s = r.ports.at(0);
        s && i.fire(s);
      }), B.map(i.event, r => ({
        protocol: new Qw(r),
        onDidClientDisconnect: B.fromNodeEventEmitter(r, "close")
      }));
    }
    constructor(t) {
      super(kv.getOnDidClientConnect(t));
    }
  };
function e2(e, t, i) {
  const r = s => {
    s.data === t && (e.removeListener("message", r), i());
  };
  e.on("message", r);
}
g();
import { promises as t2 } from "fs";
g();
import * as Se from "fs";
import { tmpdir as i2 } from "os";
import { promisify as Ns } from "util";
g();
var r2 = new Hn(1e4);
function bc(e) {
  return n2(e, "NFC", r2);
}
var nP = new Hn(1e4),
  s2 = /[^\u0000-\u0080]/;
function n2(e, t, i) {
  if (!e) return e;
  const r = i.get(e);
  if (r) return r;
  let s;
  return s2.test(e) ? s = e.normalize(t) : s = e, i.set(e, s), s;
}
var Jf = (e => (e[e.UNLINK = 0] = "UNLINK", e[e.MOVE = 1] = "MOVE", e))(Jf || {});
async function Qf(e, t = 0, i) {
  if (Sw(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? Ic(e) : o2(e, i);
}
async function o2(e, t = xw(i2())) {
  try {
    try {
      await Se.promises.rename(e, t);
    } catch (i) {
      return i.code === "ENOENT" ? void 0 : Ic(e);
    }
    Ic(t).catch(i => {});
  } catch (i) {
    if (i.code !== "ENOENT") throw i;
  }
}
async function Ic(e) {
  return Se.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function ho(e, t) {
  return c2(await (t ? a2(e) : Se.promises.readdir(e)));
}
async function a2(e) {
  try {
    return await Se.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (r) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", r);
  }
  const t = [],
    i = await ho(e);
  for (const r of i) {
    let s = !1,
      n = !1,
      o = !1;
    try {
      const a = await Se.promises.lstat(q(e, r));
      s = a.isFile(), n = a.isDirectory(), o = a.isSymbolicLink();
    } catch (a) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", a);
    }
    t.push({
      name: r,
      isFile: () => s,
      isDirectory: () => n,
      isSymbolicLink: () => o
    });
  }
  return t;
}
function c2(e) {
  return e.map(t => typeof t == "string" ? Si ? bc(t) : t : (t.name = Si ? bc(t.name) : t.name, t));
}
async function l2(e) {
  const t = await ho(e),
    i = [];
  for (const r of t) (await xt.existsDirectory(q(e, r))) && i.push(r);
  return i;
}
var xt;
(e => {
  async function t(s) {
    let n;
    try {
      if (n = await Se.promises.lstat(s), !n.isSymbolicLink()) return {
        stat: n
      };
    } catch {}
    try {
      return {
        stat: await Se.promises.stat(s),
        symbolicLink: n?.isSymbolicLink() ? {
          dangling: !1
        } : void 0
      };
    } catch (o) {
      if (o.code === "ENOENT" && n) return {
        stat: n,
        symbolicLink: {
          dangling: !0
        }
      };
      if (Ae && o.code === "EACCES") try {
        return {
          stat: await Se.promises.stat(await Se.promises.readlink(s)),
          symbolicLink: {
            dangling: !1
          }
        };
      } catch (a) {
        if (a.code === "ENOENT" && n) return {
          stat: n,
          symbolicLink: {
            dangling: !0
          }
        };
        throw a;
      }
      throw o;
    }
  }
  e.stat = t;
  async function i(s) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(s);
      return n.isFile() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = i;
  async function r(s) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(s);
      return n.isDirectory() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = r;
})(xt || (xt = {}));
var u2 = new Mf();
function h2(e, t, i) {
  return u2.queueFor(P.file(e), () => {
    const r = p2(i);
    return new Promise((s, n) => f2(e, t, r, o => o ? n(o) : s()));
  }, mc);
}
var Zf = !0;
function d2(e) {
  Zf = e;
}
function f2(e, t, i, r) {
  if (!Zf) return Se.writeFile(e, t, {
    mode: i.mode,
    flag: i.flag
  }, r);
  Se.open(e, i.flag, i.mode, (s, n) => {
    if (s) return r(s);
    Se.writeFile(n, t, o => {
      if (o) return Se.close(n, () => r(o));
      Se.fdatasync(n, a => (a && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", a), d2(!1)), Se.close(n, c => r(c))));
    });
  });
}
function p2(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function g2(e, t, i = 6e4) {
  if (e !== t) try {
    Ae && typeof i == "number" ? await ep(e, t, Date.now(), i) : await Se.promises.rename(e, t);
  } catch (r) {
    if (e.toLowerCase() !== t.toLowerCase() && r.code === "EXDEV" || e.endsWith(".")) await tp(e, t, {
      preserveSymlinks: !1
    }), await Qf(e, 1);else throw r;
  }
}
async function ep(e, t, i, r, s = 0) {
  try {
    return await Se.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - i >= r) throw console.error(`[node.js fs] rename failed after ${s} retries with error: ${n}`), n;
    if (s === 0) {
      let o = !1;
      try {
        const {
          stat: a
        } = await xt.stat(t);
        a.isFile() || (o = !0);
      } catch {}
      if (o) throw n;
    }
    return await Ts(Math.min(100, s * 10)), ep(e, t, i, r, s + 1);
  }
}
async function tp(e, t, i) {
  return rp(e, t, {
    root: {
      source: e,
      target: t
    },
    options: i,
    handledSourcePaths: new Set()
  });
}
var ip = 511;
async function rp(e, t, i) {
  if (i.handledSourcePaths.has(e)) return;
  i.handledSourcePaths.add(e);
  const {
    stat: r,
    symbolicLink: s
  } = await xt.stat(e);
  if (s) {
    if (i.options.preserveSymlinks) try {
      return await _2(e, t, i);
    } catch {}
    if (s.dangling) return;
  }
  return r.isDirectory() ? m2(e, t, r.mode & ip, i) : v2(e, t, r.mode & ip);
}
async function m2(e, t, i, r) {
  await Se.promises.mkdir(t, {
    recursive: !0,
    mode: i
  });
  const s = await ho(e);
  for (const n of s) await rp(q(e, n), q(t, n), r);
}
async function v2(e, t, i) {
  await Se.promises.copyFile(e, t), await Se.promises.chmod(t, i);
}
async function _2(e, t, i) {
  let r = await Se.promises.readlink(e);
  xi(r, i.root.source, !Ze) && (r = q(i.root.target, r.substr(i.root.source.length + 1))), await Se.promises.symlink(r, t);
}
var re = new class {
  get read() {
    return (e, t, i, r, s) => new Promise((n, o) => {
      Se.read(e, t, i, r, s, (a, c, l) => a ? o(a) : n({
        bytesRead: c,
        buffer: l
      }));
    });
  }
  get write() {
    return (e, t, i, r, s) => new Promise((n, o) => {
      Se.write(e, t, i, r, s, (a, c, l) => a ? o(a) : n({
        bytesWritten: c,
        buffer: l
      }));
    });
  }
  get fdatasync() {
    return Ns(Se.fdatasync);
  }
  get open() {
    return Ns(Se.open);
  }
  get close() {
    return Ns(Se.close);
  }
  get realpath() {
    return Ns(Se.realpath);
  }
  get ftruncate() {
    return Ns(Se.ftruncate);
  }
  async exists(e) {
    try {
      return await Se.promises.access(e), !0;
    } catch {
      return !1;
    }
  }
  get readdir() {
    return ho;
  }
  get readDirsInDir() {
    return l2;
  }
  get writeFile() {
    return h2;
  }
  get rm() {
    return Qf;
  }
  get rename() {
    return g2;
  }
  get copy() {
    return tp;
  }
}();
g(), g();
function Fr(e) {
  return xc(e, 0);
}
function xc(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? ki(349, t) : Array.isArray(e) ? w2(e, t) : S2(e, t);
    case "string":
      return sp(e, t);
    case "boolean":
      return y2(e, t);
    case "number":
      return ki(e, t);
    case "undefined":
      return ki(937, t);
    default:
      return ki(617, t);
  }
}
function ki(e, t) {
  return (t << 5) - t + e | 0;
}
function y2(e, t) {
  return ki(e ? 433 : 863, t);
}
function sp(e, t) {
  t = ki(149417, t);
  for (let i = 0, r = e.length; i < r; i++) t = ki(e.charCodeAt(i), t);
  return t;
}
function w2(e, t) {
  return t = ki(104579, t), e.reduce((i, r) => xc(r, i), t);
}
function S2(e, t) {
  return t = ki(181387, t), Object.keys(e).sort().reduce((i, r) => (i = sp(r, i), xc(e[r], i)), t);
}
function Pc(e, t, i = 32) {
  const r = i - t,
    s = ~((1 << r) - 1);
  return (e << t | (s & e) >>> r) >>> 0;
}
function Fs(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(i => i.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var E2 = class Tv {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const i = t.length;
    if (i === 0) return;
    const r = this._buff;
    let s = this._buffLen,
      n = this._leftoverHighSurrogate,
      o,
      a;
    for (n !== 0 ? (o = n, a = -1, n = 0) : (o = t.charCodeAt(0), a = 0);;) {
      let c = o;
      if (_y(o)) {
        if (a + 1 < i) {
          const l = t.charCodeAt(a + 1);
          nf(l) ? (a++, c = yy(o, l)) : c = 65533;
        } else {
          n = o;
          break;
        }
      } else nf(o) && (c = 65533);
      if (s = this._push(r, s, c), a++, a < i) o = t.charCodeAt(a);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = n;
  }
  _push(t, i, r) {
    return r < 128 ? t[i++] = r : r < 2048 ? (t[i++] = 192 | (r & 1984) >>> 6, t[i++] = 128 | (r & 63) >>> 0) : r < 65536 ? (t[i++] = 224 | (r & 61440) >>> 12, t[i++] = 128 | (r & 4032) >>> 6, t[i++] = 128 | (r & 63) >>> 0) : (t[i++] = 240 | (r & 1835008) >>> 18, t[i++] = 128 | (r & 258048) >>> 12, t[i++] = 128 | (r & 4032) >>> 6, t[i++] = 128 | (r & 63) >>> 0), i >= 64 && (this._step(), i -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), i;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), Fs(this._h0) + Fs(this._h1) + Fs(this._h2) + Fs(this._h3) + Fs(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = Tv._bigBlock32,
      i = this._buffDV;
    for (let d = 0; d < 64; d += 4) t.setUint32(d, i.getUint32(d, !1), !1);
    for (let d = 64; d < 320; d += 4) t.setUint32(d, Pc(t.getUint32(d - 12, !1) ^ t.getUint32(d - 32, !1) ^ t.getUint32(d - 56, !1) ^ t.getUint32(d - 64, !1), 1), !1);
    let r = this._h0,
      s = this._h1,
      n = this._h2,
      o = this._h3,
      a = this._h4,
      c,
      l,
      h;
    for (let d = 0; d < 80; d++) d < 20 ? (c = s & n | ~s & o, l = 1518500249) : d < 40 ? (c = s ^ n ^ o, l = 1859775393) : d < 60 ? (c = s & n | s & o | n & o, l = 2400959708) : (c = s ^ n ^ o, l = 3395469782), h = Pc(r, 5) + c + a + l + t.getUint32(d * 4, !1) & 4294967295, a = o, o = n, n = Pc(s, 30), s = r, r = h;
    this._h0 = this._h0 + r & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + n & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
  }
};
E2._bigBlock32 = new DataView(new ArrayBuffer(320)), g(), g();