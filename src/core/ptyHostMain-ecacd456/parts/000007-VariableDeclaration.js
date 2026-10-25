var Rn = class {
    constructor(e, t, i = null, s = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = i, this.timeoutDelay = s, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new Xe(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(r => this.onRawMessage(r)), this.sendResponse({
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
            this.logger?.logOutgoing(t, 0, 1, $t(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, $t(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new In();
      try {
        return qt(i, e), qt(i, t), this.sendBuffer(i.buffer);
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
      const t = new ws(e),
        i = Sn,
        s = i ? performance.now() : 0,
        r = yt(t),
        n = r[0];
      if (n !== 100 && n !== 101 && n !== 102 && n !== 103) return;
      const o = yt(t);
      if (i) {
        const a = performance.now() - s;
        a > En && kn?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: r[1] ?? 0,
          channelName: r[2],
          command: r[3],
          messageType: Ze(n)
        });
      }
      switch (n) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${Ze(n)}: ${r[2]}.${r[3]}`, o), this.onPromise({
            type: n,
            id: r[1],
            channelName: r[2],
            name: r[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${Ze(n)}: ${r[2]}.${r[3]}`, o), this.onEventListen({
            type: n,
            id: r[1],
            channelName: r[2],
            name: r[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${Ze(n)}`), this.disposeActiveRequest({
            type: n,
            id: r[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${Ze(n)}`), this.disposeActiveRequest({
            type: n,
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
      const i = new hs();
      let s;
      try {
        s = t.call(this.ctx, e.name, e.arg, i.token);
      } catch (o) {
        s = Promise.reject(o);
      }
      const r = e.id;
      s.then(o => {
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
        n.dispose(), this.activeRequests.delete(e.id);
      });
      const n = _e(() => i.cancel());
      this.activeRequests.set(e.id, n);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const i = e.id,
        r = t.listen(this.ctx, e.name, e.arg)(n => this.sendResponse({
          id: i,
          data: n,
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
      const i = mn(() => {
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
      this.protocolListener.dispose(), je(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) je(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  Tn = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new Ee(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new Xe(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new k(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new Ee(), this.protocolListener.value = this.protocol.onMessage(i => this.onBuffer(i)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(i, s, r) {
          return t.isDisposed ? Promise.reject(new $e()) : t.requestPromise(e, i, s, r);
        },
        listen(i, s) {
          return t.isDisposed ? Z.None : t.requestEvent(e, i, s);
        }
      };
    }
    requestPromise(e, t, i, s = Nt.None) {
      const r = this.lastRequestId++,
        o = {
          id: r,
          type: 100,
          channelName: e,
          name: t,
          arg: i
        };
      if (s.isCancellationRequested) return Promise.reject(new $e());
      let a, l;
      return new Promise((h, u) => {
        if (s.isCancellationRequested) return u(new $e());
        const d = () => {
          const E = g => {
            switch (g.type) {
              case 201:
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), h(g.data);
                break;
              case 202:
                {
                  this.handlers.delete(r), this._pendingRPCDetails.delete(r);
                  const y = new Error(g.data.message);
                  y.stack = Array.isArray(g.data.stack) ? g.data.stack.join(`
`) : g.data.stack, y.name = g.data.name, u(y);
                  break;
                }
              case 203:
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), u(g.data);
                break;
            }
          };
          this.handlers.set(r, E), this._pendingRPCDetails.set(r, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (g) {
            this.handlers.delete(r), this._pendingRPCDetails.delete(r), u(g);
          }
        };
        let f = null;
        this.state === 1 ? d() : (f = ms(E => this.whenInitialized()), f.then(() => {
          f = null, d();
        }, () => {}));
        const _ = () => {
          f ? (f.cancel(), f = null) : this.sendRequest({
            id: r,
            type: 101
          }), u(new $e());
        };
        a = s.onCancellationRequested(_), l = {
          dispose: Yi(() => {
            _(), a.dispose();
          })
        }, this.activeRequests.add(l);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(l), Lr(l);
      });
    }
    requestEvent(e, t, i) {
      const s = this.lastRequestId++,
        n = {
          id: s,
          type: 102,
          channelName: e,
          name: t,
          arg: i
        };
      let o = null;
      const a = new k({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const l = h => a.fire(h.data);
          this.handlers.set(s, l);
          const c = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(s, {
              channelName: e,
              command: t
            }), this.sendRequest(n);
          };
          this.state === 1 ? c() : (o = ms(h => this.whenInitialized()), o.then(() => {
            o = null, c();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const l = this.handlers.delete(s);
          o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(a), Lr(a), this._pendingRPCDetails.delete(s), this.sendRequest({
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
            this.logger?.logOutgoing(t, e.id, 0, `${Ze(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, Ze(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new In();
      try {
        return qt(i, e), qt(i, t), this.sendBuffer(i.buffer);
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
      const t = new ws(e),
        i = Sn,
        s = i ? performance.now() : 0,
        r = yt(t),
        n = r[0];
      if (n !== 200 && n !== 201 && n !== 202 && n !== 203 && n !== 204) return;
      const o = yt(t);
      if (i) {
        const a = performance.now() - s;
        if (a > En) {
          const l = r[1] ?? 0,
            c = this._pendingRPCDetails.get(l);
          kn?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: l,
            channelName: c?.channelName,
            command: c?.command,
            messageType: $t(n)
          });
        }
      }
      switch (n) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, $t(n)), this.onResponse({
            type: r[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, r[1], 0, $t(n), o), this.onResponse({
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
      return Z.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
v([q], Tn.prototype, "onDidInitializePromise", null);
var Xl = class {
  constructor(e, t, i) {
    this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new k(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new k(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new Ee(), this.disposables.add(e(({
      protocol: s,
      onDidClientDisconnect: r
    }) => {
      const n = Z.once(s.onMessage),
        o = new Ee(),
        a = n(l => {
          const c = new ws(l),
            h = yt(c),
            u = new Rn(s, h, t, i),
            d = new Tn(s, t);
          this.channels.forEach((_, E) => u.registerChannel(E, _));
          const f = {
            channelServer: u,
            channelClient: d,
            ctx: h
          };
          this._connections.add(f), this._onDidAddConnection.fire(f), o.add(r(() => {
            u.dispose(), d.dispose(), this._connections.delete(f), this._onDidRemoveConnection.fire(f), this.disposables.delete(o), o.dispose();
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
      call(s, r, n) {
        let o;
        if (Ji(t)) {
          const l = xa(i.connections.filter(t));
          o = l ? Promise.resolve(l) : Z.toPromise(Z.filter(i.onDidAddConnection, t));
        } else o = t.routeCall(i, s, r);
        const a = o.then(l => l.channelClient.getChannel(e));
        return An(a).call(s, r, n);
      },
      listen(s, r) {
        if (Ji(t)) return i.getMulticastEvent(e, t, s, r);
        const n = t.routeEvent(i, s, r).then(o => o.channelClient.getChannel(e));
        return An(n).listen(s, r);
      }
    };
  }
  getMulticastEvent(e, t, i, s) {
    const r = this;
    let n;
    const o = new k({
      onWillAddFirstListener: () => {
        n = new Ee();
        const a = new z1(),
          l = new Map(),
          c = u => {
            const f = u.channelClient.getChannel(e).listen(i, s),
              _ = a.add(f);
            l.set(u, _);
          },
          h = u => {
            const d = l.get(u);
            d && (d.dispose(), l.delete(u));
          };
        r.connections.filter(t).forEach(c), Z.filter(r.onDidAddConnection, t)(c, void 0, n), r.onDidRemoveConnection(h, void 0, n), a.event(o.fire, o, n), n.add(a);
      },
      onDidRemoveLastListener: () => {
        n?.dispose(), n = void 0;
      }
    });
    return r.disposables.add(o), o.event;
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
function An(e) {
  return {
    call(t, i, s) {
      return e.then(r => r.call(t, i, s));
    },
    listen(t, i) {
      const s = new V1();
      return e.then(r => s.input = r.listen(t, i)), s.event;
    }
  };
}
var Li;
(e => {
  const t = () => {};
  function i(o, a, l) {
    const c = o,
      h = l && l.disableMarshalling,
      u = f => {
        const _ = c[f];
        return l?.disableEventBuffering ? _ : Z.buffer(_, !0, void 0, a);
      },
      d = new Map();
    for (const f in c) r(f) && d.set(f, u(f));
    return new class {
      listen(f, _, E) {
        const g = d.get(_);
        if (g) return g;
        const y = c[_];
        if (typeof y == "function") {
          if (n(_)) return y.call(c, E);
          if (r(_)) return d.set(_, u(_)), d.get(_);
        }
        throw new ut(`Event not found: ${_}`);
      }
      call(f, _, E) {
        const g = c[_];
        if (typeof g == "function") {
          if (!h && Array.isArray(E)) for (let R = 0; R < E.length; R++) E[R] = ki(E[R]);
          let y = g.apply(c, E);
          return y instanceof Promise || (y = Promise.resolve(y)), y;
        }
        throw new ut(`Method not found: ${_}`);
      }
    }();
  }
  e.fromService = i;
  function s(o, a) {
    const l = a && a.disableMarshalling;
    return new Proxy({}, {
      get(c, h) {
        if (typeof h != "symbol") {
          if (typeof h == "string") return a?.properties?.has(h) ? a.properties.get(h) : h === "dispose" ? t : n(h) ? function (u) {
            return o.listen(h, u);
          } : r(h) ? o.listen(h) : async function (...u) {
            let d;
            a && !Ba(a.context) ? d = [a.context, ...u] : d = u;
            const f = await o.call(h, d);
            return l ? f : ki(f);
          };
          throw new ut(`Property not found: ${String(h)}`);
        }
      }
    });
  }
  e.toService = s;
  function r(o) {
    return o[0] === "o" && o[1] === "n" && en(o.charCodeAt(2));
  }
  function n(o) {
    return /^onDynamic/.test(o) && en(o.charCodeAt(9));
  }
})(Li || (Li = {})), p();
import "child_process";
p(), p();
function xi(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let i, s;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (i = 0; i < e.length; i++) if (!xi(e[i], t[i])) return !1;
  } else {
    const r = [];
    for (s in e) r.push(s);
    r.sort();
    const n = [];
    for (s in t) n.push(s);
    if (n.sort(), !xi(r, n)) return !1;
    for (i = 0; i < r.length; i++) if (!xi(e[r[i]], t[r[i]])) return !1;
  }
  return !0;
}
function Pn(e, t) {
  const i = t.toLowerCase(),
    s = Object.keys(e).find(r => r.toLowerCase() === i);
  return s ? e[s] : e[t];
}
p();
import { promises as Cn } from "fs";
p(), p();
import * as K from "fs";
import { tmpdir as Yl } from "os";
import { promisify as Wt } from "util";
p();
var Ql = new Er(1e4);
function Mn(e) {
  return Zl(e, "NFC", Ql);
}
var n0 = new Er(1e4),
  Jl = /[^\u0000-\u0080]/;
function Zl(e, t, i) {
  if (!e) return e;
  const s = i.get(e);
  if (s) return s;
  let r;
  return Jl.test(e) ? r = e.normalize(t) : r = e, i.set(e, r), r;
}
async function On(e, t = 0, i) {
  if (Dl(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? Es(e) : ec(e, i);
}
async function ec(e, t = Pl(Yl())) {
  try {
    try {
      await K.promises.rename(e, t);
    } catch (i) {
      return i.code === "ENOENT" ? void 0 : Es(e);
    }
    Es(t).catch(i => {});
  } catch (i) {
    if (i.code !== "ENOENT") throw i;
  }
}
async function Es(e) {
  return K.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function Ii(e, t) {
  return ic(await (t ? tc(e) : K.promises.readdir(e)));
}
async function tc(e) {
  try {
    return await K.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (s) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", s);
  }
  const t = [],
    i = await Ii(e);
  for (const s of i) {
    let r = !1,
      n = !1,
      o = !1;
    try {
      const a = await K.promises.lstat(O(e, s));
      r = a.isFile(), n = a.isDirectory(), o = a.isSymbolicLink();
    } catch (a) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", a);
    }
    t.push({
      name: s,
      isFile: () => r,
      isDirectory: () => n,
      isSymbolicLink: () => o
    });
  }
  return t;
}
function ic(e) {
  return e.map(t => typeof t == "string" ? qe ? Mn(t) : t : (t.name = qe ? Mn(t.name) : t.name, t));
}
async function sc(e) {
  const t = await Ii(e),
    i = [];
  for (const s of t) (await Ce.existsDirectory(O(e, s))) && i.push(s);
  return i;
}
var Ce;
(e => {
  async function t(r) {
    let n;
    try {
      if (n = await K.promises.lstat(r), !n.isSymbolicLink()) return {
        stat: n
      };
    } catch {}
    try {
      return {
        stat: await K.promises.stat(r),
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
      if (N && o.code === "EACCES") try {
        return {
          stat: await K.promises.stat(await K.promises.readlink(r)),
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
  async function i(r) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(r);
      return n.isFile() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = i;
  async function s(r) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(r);
      return n.isDirectory() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = s;
})(Ce || (Ce = {}));
var rc = new Fl();
function nc(e, t, i) {
  return rc.queueFor(H.file(e), () => {
    const s = lc(i);
    return new Promise((r, n) => ac(e, t, s, o => o ? n(o) : r()));
  }, Cl);
}
var Un = !0;
function oc(e) {
  Un = e;
}
function ac(e, t, i, s) {
  if (!Un) return K.writeFile(e, t, {
    mode: i.mode,
    flag: i.flag
  }, s);
  K.open(e, i.flag, i.mode, (r, n) => {
    if (r) return s(r);
    K.writeFile(n, t, o => {
      if (o) return K.close(n, () => s(o));
      K.fdatasync(n, a => (a && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", a), oc(!1)), K.close(n, l => s(l))));
    });
  });
}
function lc(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function cc(e, t, i = 6e4) {
  if (e !== t) try {
    N && typeof i == "number" ? await Nn(e, t, Date.now(), i) : await K.promises.rename(e, t);
  } catch (s) {
    if (e.toLowerCase() !== t.toLowerCase() && s.code === "EXDEV" || e.endsWith(".")) await Fn(e, t, {
      preserveSymlinks: !1
    }), await On(e, 1);else throw s;
  }
}
async function Nn(e, t, i, s, r = 0) {
  try {
    return await K.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - i >= s) throw console.error(`[node.js fs] rename failed after ${r} retries with error: ${n}`), n;
    if (r === 0) {
      let o = !1;
      try {
        const {
          stat: a
        } = await Ce.stat(t);
        a.isFile() || (o = !0);
      } catch {}
      if (o) throw n;
    }
    return await ze(Math.min(100, r * 10)), Nn(e, t, i, s, r + 1);
  }
}
async function Fn(e, t, i) {
  return $n(e, t, {
    root: {
      source: e,
      target: t
    },
    options: i,
    handledSourcePaths: new Set()
  });
}
var Bn = 511;
async function $n(e, t, i) {
  if (i.handledSourcePaths.has(e)) return;
  i.handledSourcePaths.add(e);
  const {
    stat: s,
    symbolicLink: r
  } = await Ce.stat(e);
  if (r) {
    if (i.options.preserveSymlinks) try {
      return await dc(e, t, i);
    } catch {}
    if (r.dangling) return;
  }
  return s.isDirectory() ? hc(e, t, s.mode & Bn, i) : uc(e, t, s.mode & Bn);
}
async function hc(e, t, i, s) {
  await K.promises.mkdir(t, {
    recursive: !0,
    mode: i
  });
  const r = await Ii(e);
  for (const n of r) await $n(O(e, n), O(t, n), s);
}
async function uc(e, t, i) {
  await K.promises.copyFile(e, t), await K.promises.chmod(t, i);
}
async function dc(e, t, i) {
  let s = await K.promises.readlink(e);
  _s(s, i.root.source, !pt) && (s = O(i.root.target, s.substr(i.root.source.length + 1))), await K.promises.symlink(s, t);
}
var Ss = new class {
  get read() {
    return (e, t, i, s, r) => new Promise((n, o) => {
      K.read(e, t, i, s, r, (a, l, c) => a ? o(a) : n({
        bytesRead: l,
        buffer: c
      }));
    });
  }
  get write() {
    return (e, t, i, s, r) => new Promise((n, o) => {
      K.write(e, t, i, s, r, (a, l, c) => a ? o(a) : n({
        bytesWritten: l,
        buffer: c
      }));
    });
  }
  get fdatasync() {
    return Wt(K.fdatasync);
  }
  get open() {
    return Wt(K.open);
  }
  get close() {
    return Wt(K.close);
  }
  get realpath() {
    return Wt(K.realpath);
  }
  get ftruncate() {
    return Wt(K.ftruncate);
  }
  async exists(e) {
    try {
      return await K.promises.access(e), !0;
    } catch {
      return !1;
    }
  }
  get readdir() {
    return Ii;
  }
  get readDirsInDir() {
    return sc;
  }
  get writeFile() {
    return nc;
  }
  get rm() {
    return On;
  }
  get rename() {
    return cc;
  }
  get copy() {
    return Fn;
  }
}();
function fc(e = Ie) {
  return e.comspec || "cmd.exe";
}
async function _c(e) {
  if (await Ss.exists(e)) {
    let t;
    try {
      t = await Cn.stat(e);
    } catch (i) {
      i.message.startsWith("EACCES") && (t = await Cn.lstat(e));
    }
    return t ? !t.isDirectory() : !1;
  }
  return !1;
}
async function pc(e, t, i, s = Ie, r = _c) {
  if (Wr(e)) return (await r(e)) ? e : void 0;
  if (t === void 0 && (t = Mt()), Ut(e) !== ".") {
    const a = O(t, e);
    return (await r(a)) ? a : void 0;
  }
  const o = Pn(s, "PATH");
  if (i === void 0 && dt(o) && (i = o.split(Gr)), !(i === void 0 || i.length === 0)) for (const a of i) {
    let l;
    if (Wr(a) ? l = O(a, e) : l = O(t, a, e), N) {
      const h = (Pn(s, "PATHEXT") || ".COM;.EXE;.BAT;.CMD").split(";").map(async u => {
        const d = l + u;
        return (await r(d)) ? d : void 0;
      });
      for (const u of h) {
        const d = await u;
        if (d) return d;
      }
    }
    if (await r(l)) return l;
  }
}
var mc = class extends Rn {
  constructor(e) {
    super({
      send: t => {
        try {
          process.send?.(t.buffer);
        } catch {}
      },
      onMessage: Z.fromNodeEventEmitter(process, "message", t => {
        if (t instanceof Uint8Array) return de.wrap(t);
        throw new Error("ipc.cp: expected Uint8Array IPC frame from parent");
      })
    }, e), process.once("disconnect", () => this.dispose());
  }
};
p(), p();
function Hn(e) {
  return !!e.parentPort;
}
var gc = class {
    constructor(e) {
      this.port = e, this.onMessage = Z.fromNodeEventEmitter(this.port, "message", t => t.data ? de.wrap(t.data) : de.alloc(0)), e.start();
    }
    send(e) {
      this.port.postMessage(e.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  vc = class Go extends Xl {
    static getOnDidClientConnect(t) {
      $a(Hn(process), "Electron Utility Process");
      const i = new k();
      return process.parentPort.on("message", s => {
        if (t?.handledClientConnection(s)) return;
        const r = s.ports.at(0);
        r && i.fire(r);
      }), Z.map(i.event, s => ({
        protocol: new gc(s),
        onDidClientDisconnect: Z.fromNodeEventEmitter(s, "close")
      }));
    }
    constructor(t) {
      super(Go.getOnDidClientConnect(t));
    }
  };
p();