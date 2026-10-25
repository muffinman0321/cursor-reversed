var ti = class {
    constructor(e, t, s = null, i = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = s, this.timeoutDelay = i, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new Ce(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(r => this.onRawMessage(r)), this.sendResponse({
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
            this.logger?.logOutgoing(t, 0, 1, nt(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, nt(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const s = new Z1();
      try {
        return at(s, e), at(s, t), this.sendBuffer(s.buffer);
      } finally {
        s.dispose();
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
      const t = new Cs(e),
        s = Q1,
        i = s ? performance.now() : 0,
        r = je(t),
        n = r[0];
      if (n !== 100 && n !== 101 && n !== 102 && n !== 103) return;
      const o = je(t);
      if (s) {
        const a = performance.now() - i;
        a > V1 && J1?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: r[1] ?? 0,
          channelName: r[2],
          command: r[3],
          messageType: ke(n)
        });
      }
      switch (n) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${ke(n)}: ${r[2]}.${r[3]}`, o), this.onPromise({
            type: n,
            id: r[1],
            channelName: r[2],
            name: r[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${ke(n)}: ${r[2]}.${r[3]}`, o), this.onEventListen({
            type: n,
            id: r[1],
            channelName: r[2],
            name: r[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${ke(n)}`), this.disposeActiveRequest({
            type: n,
            id: r[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, r[1], 1, `${ke(n)}`), this.disposeActiveRequest({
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
      const s = new Ne();
      let i;
      try {
        i = t.call(this.ctx, e.name, e.arg, s.token);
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
        n.dispose(), this.activeRequests.delete(e.id);
      });
      const n = G(() => s.cancel());
      this.activeRequests.set(e.id, n);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const s = e.id,
        r = t.listen(this.ctx, e.name, e.arg)(n => this.sendResponse({
          id: s,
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
      const s = Ro(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), s.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: s
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const s of t) switch (s.timeoutTimer.dispose(), s.request.type) {
          case 100:
            this.onPromise(s.request);
            break;
          case 102:
            this.onEventListen(s.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), tt(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) tt(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  si = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new V(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new Ce(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new W(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new V(), this.protocolListener.value = this.protocol.onMessage(s => this.onBuffer(s)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(s, i, r) {
          return t.isDisposed ? Promise.reject(new ae()) : t.requestPromise(e, s, i, r);
        },
        listen(s, i) {
          return t.isDisposed ? x.None : t.requestEvent(e, s, i);
        }
      };
    }
    requestPromise(e, t, s, i = st.None) {
      const r = this.lastRequestId++,
        o = {
          id: r,
          type: 100,
          channelName: e,
          name: t,
          arg: s
        };
      if (i.isCancellationRequested) return Promise.reject(new ae());
      let a, l;
      return new Promise((u, c) => {
        if (i.isCancellationRequested) return c(new ae());
        const f = () => {
          const C = b => {
            switch (b.type) {
              case 201:
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), u(b.data);
                break;
              case 202:
                {
                  this.handlers.delete(r), this._pendingRPCDetails.delete(r);
                  const k = new Error(b.data.message);
                  k.stack = Array.isArray(b.data.stack) ? b.data.stack.join(`
`) : b.data.stack, k.name = b.data.name, c(k);
                  break;
                }
              case 203:
                this.handlers.delete(r), this._pendingRPCDetails.delete(r), c(b.data);
                break;
            }
          };
          this.handlers.set(r, C), this._pendingRPCDetails.set(r, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (b) {
            this.handlers.delete(r), this._pendingRPCDetails.delete(r), c(b);
          }
        };
        let d = null;
        this.state === 1 ? f() : (d = vs(C => this.whenInitialized()), d.then(() => {
          d = null, f();
        }, () => {}));
        const _ = () => {
          d ? (d.cancel(), d = null) : this.sendRequest({
            id: r,
            type: 101
          }), c(new ae());
        };
        a = i.onCancellationRequested(_), l = {
          dispose: Yt(() => {
            _(), a.dispose();
          })
        }, this.activeRequests.add(l);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(l), s1(l);
      });
    }
    requestEvent(e, t, s) {
      const i = this.lastRequestId++,
        n = {
          id: i,
          type: 102,
          channelName: e,
          name: t,
          arg: s
        };
      let o = null;
      const a = new W({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const l = u => a.fire(u.data);
          this.handlers.set(i, l);
          const h = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(i, {
              channelName: e,
              command: t
            }), this.sendRequest(n);
          };
          this.state === 1 ? h() : (o = vs(u => this.whenInitialized()), o.then(() => {
            o = null, h();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const l = this.handlers.delete(i);
          o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(a), s1(a), this._pendingRPCDetails.delete(i), this.sendRequest({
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
            this.logger?.logOutgoing(t, e.id, 0, `${ke(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, ke(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const s = new Z1();
      try {
        return at(s, e), at(s, t), this.sendBuffer(s.buffer);
      } finally {
        s.dispose();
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
      const t = new Cs(e),
        s = Q1,
        i = s ? performance.now() : 0,
        r = je(t),
        n = r[0];
      if (n !== 200 && n !== 201 && n !== 202 && n !== 203 && n !== 204) return;
      const o = je(t);
      if (s) {
        const a = performance.now() - i;
        if (a > V1) {
          const l = r[1] ?? 0,
            h = this._pendingRPCDetails.get(l);
          J1?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: l,
            channelName: h?.channelName,
            command: h?.command,
            messageType: nt(n)
          });
        }
      }
      switch (n) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, nt(n)), this.onResponse({
            type: r[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, r[1], 0, nt(n), o), this.onResponse({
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
      return x.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
rr([To], si.prototype, "onDidInitializePromise", null);
var Oo = class {
  constructor(e, t, s) {
    this.channels = new Map(), this._connections = new Set(), this._onDidAddConnection = new W(), this.onDidAddConnection = this._onDidAddConnection.event, this._onDidRemoveConnection = new W(), this.onDidRemoveConnection = this._onDidRemoveConnection.event, this.disposables = new V(), this.disposables.add(e(({
      protocol: i,
      onDidClientDisconnect: r
    }) => {
      const n = x.once(i.onMessage),
        o = new V(),
        a = n(l => {
          const h = new Cs(l),
            u = je(h),
            c = new ti(i, u, t, s),
            f = new si(i, t);
          this.channels.forEach((_, C) => c.registerChannel(C, _));
          const d = {
            channelServer: c,
            channelClient: f,
            ctx: u
          };
          this._connections.add(d), this._onDidAddConnection.fire(d), o.add(r(() => {
            c.dispose(), f.dispose(), this._connections.delete(d), this._onDidRemoveConnection.fire(d), this.disposables.delete(o), o.dispose();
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
    const s = this;
    return {
      call(i, r, n) {
        let o;
        if (e1(t)) {
          const l = mr(s.connections.filter(t));
          o = l ? Promise.resolve(l) : x.toPromise(x.filter(s.onDidAddConnection, t));
        } else o = t.routeCall(s, i, r);
        const a = o.then(l => l.channelClient.getChannel(e));
        return ii(a).call(i, r, n);
      },
      listen(i, r) {
        if (e1(t)) return s.getMulticastEvent(e, t, i, r);
        const n = t.routeEvent(s, i, r).then(o => o.channelClient.getChannel(e));
        return ii(n).listen(i, r);
      }
    };
  }
  getMulticastEvent(e, t, s, i) {
    const r = this;
    let n;
    const o = new W({
      onWillAddFirstListener: () => {
        n = new V();
        const a = new Vr(),
          l = new Map(),
          h = c => {
            const d = c.channelClient.getChannel(e).listen(s, i),
              _ = a.add(d);
            l.set(c, _);
          },
          u = c => {
            const f = l.get(c);
            f && (f.dispose(), l.delete(c));
          };
        r.connections.filter(t).forEach(h), x.filter(r.onDidAddConnection, t)(h, void 0, n), r.onDidRemoveConnection(u, void 0, n), a.event(o.fire, o, n), n.add(a);
      },
      onDidRemoveLastListener: () => {
        n?.dispose(), n = void 0;
      }
    });
    return r.disposables.add(o), o.event;
  }
  registerChannel(e, t) {
    this.channels.set(e, t);
    for (const s of this._connections) s.channelServer.registerChannel(e, t);
  }
  dispose() {
    this.disposables.dispose();
    for (const e of this._connections) e.channelClient.dispose(), e.channelServer.dispose();
    this._connections.clear(), this.channels.clear(), this._onDidAddConnection.dispose(), this._onDidRemoveConnection.dispose();
  }
};
function ii(e) {
  return {
    call(t, s, i) {
      return e.then(r => r.call(t, s, i));
    },
    listen(t, s) {
      const i = new Qr();
      return e.then(r => i.input = r.listen(t, s)), i.event;
    }
  };
}
var Es;
(e => {
  const t = () => {};
  function s(o, a, l) {
    const h = o,
      u = l && l.disableMarshalling,
      c = d => {
        const _ = h[d];
        return l?.disableEventBuffering ? _ : x.buffer(_, !0, void 0, a);
      },
      f = new Map();
    for (const d in h) r(d) && f.set(d, c(d));
    return new class {
      listen(d, _, C) {
        const b = f.get(_);
        if (b) return b;
        const k = h[_];
        if (typeof k == "function") {
          if (n(_)) return k.call(h, C);
          if (r(_)) return f.set(_, c(_)), f.get(_);
        }
        throw new Je(`Event not found: ${_}`);
      }
      call(d, _, C) {
        const b = h[_];
        if (typeof b == "function") {
          if (!u && Array.isArray(C)) for (let z = 0; z < C.length; z++) C[z] = Tt(C[z]);
          let k = b.apply(h, C);
          return k instanceof Promise || (k = Promise.resolve(k)), k;
        }
        throw new Je(`Method not found: ${_}`);
      }
    }();
  }
  e.fromService = s;
  function i(o, a) {
    const l = a && a.disableMarshalling;
    return new Proxy({}, {
      get(h, u) {
        if (typeof u != "symbol") {
          if (typeof u == "string") return a?.properties?.has(u) ? a.properties.get(u) : u === "dispose" ? t : n(u) ? function (c) {
            return o.listen(u, c);
          } : r(u) ? o.listen(u) : async function (...c) {
            let f;
            a && !Sr(a.context) ? f = [a.context, ...c] : f = c;
            const d = await o.call(u, f);
            return l ? d : Tt(d);
          };
          throw new Je(`Property not found: ${String(u)}`);
        }
      }
    });
  }
  e.toService = i;
  function r(o) {
    return o[0] === "o" && o[1] === "n" && A1(o.charCodeAt(2));
  }
  function n(o) {
    return /^onDynamic/.test(o) && A1(o.charCodeAt(9));
  }
})(Es || (Es = {}));
import "child_process";
import "fs";
import * as S from "fs";
import { tmpdir as Uo } from "os";
import { promisify as lt } from "util";
var Bo = new Jt(1e4);
function Wt(e) {
  return Ho(e, "NFC", Bo);
}
var B2 = new Jt(1e4),
  zo = /[^\u0000-\u0080]/;
function Ho(e, t, s) {
  if (!e) return e;
  const i = s.get(e);
  if (i) return i;
  let r;
  return zo.test(e) ? r = e.normalize(t) : r = e, s.set(e, r), r;
}
async function ri(e, t = 0, s) {
  if (zn(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? As(e) : jo(e, s);
}
async function jo(e, t = S1(Uo())) {
  try {
    try {
      await S.promises.rename(e, t);
    } catch (s) {
      return s.code === "ENOENT" ? void 0 : As(e);
    }
    As(t).catch(s => {});
  } catch (s) {
    if (s.code !== "ENOENT") throw s;
  }
}
async function As(e) {
  return S.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function xt(e, t) {
  return Go(await (t ? Ko(e) : S.promises.readdir(e)));
}
async function Ko(e) {
  try {
    return await S.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (i) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", i);
  }
  const t = [],
    s = await xt(e);
  for (const i of s) {
    let r = !1,
      n = !1,
      o = !1;
    try {
      const a = await S.promises.lstat(te(e, i));
      r = a.isFile(), n = a.isDirectory(), o = a.isSymbolicLink();
    } catch (a) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", a);
    }
    t.push({
      name: i,
      isFile: () => r,
      isDirectory: () => n,
      isSymbolicLink: () => o
    });
  }
  return t;
}
function Go(e) {
  return e.map(t => typeof t == "string" ? Oe ? Wt(t) : t : (t.name = Oe ? Wt(t.name) : t.name, t));
}
async function Vo(e) {
  const t = await xt(e),
    s = [];
  for (const i of t) (await ht.existsDirectory(te(e, i))) && s.push(i);
  return s;
}
var ht;
(e => {
  async function t(r) {
    let n;
    try {
      if (n = await S.promises.lstat(r), !n.isSymbolicLink()) return {
        stat: n
      };
    } catch {}
    try {
      return {
        stat: await S.promises.stat(r),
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
      if (Y && o.code === "EACCES") try {
        return {
          stat: await S.promises.stat(await S.promises.readlink(r)),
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
  async function s(r) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(r);
      return n.isFile() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = s;
  async function i(r) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(r);
      return n.isDirectory() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = i;
})(ht || (ht = {}));
var Qo = new ko();
function Jo(e, t, s) {
  return Qo.queueFor(U.file(e), () => {
    const i = Zo(s);
    return new Promise((r, n) => Xo(e, t, i, o => o ? n(o) : r()));
  }, wo);
}
var ni = !0;
function Yo(e) {
  ni = e;
}
function Xo(e, t, s, i) {
  if (!ni) return S.writeFile(e, t, {
    mode: s.mode,
    flag: s.flag
  }, i);
  S.open(e, s.flag, s.mode, (r, n) => {
    if (r) return i(r);
    S.writeFile(n, t, o => {
      if (o) return S.close(n, () => i(o));
      S.fdatasync(n, a => (a && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", a), Yo(!1)), S.close(n, l => i(l))));
    });
  });
}
function Zo(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function ea(e, t, s = 6e4) {
  if (e !== t) try {
    Y && typeof s == "number" ? await oi(e, t, Date.now(), s) : await S.promises.rename(e, t);
  } catch (i) {
    if (e.toLowerCase() !== t.toLowerCase() && i.code === "EXDEV" || e.endsWith(".")) await ai(e, t, {
      preserveSymlinks: !1
    }), await ri(e, 1);else throw i;
  }
}
async function oi(e, t, s, i, r = 0) {
  try {
    return await S.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - s >= i) throw console.error(`[node.js fs] rename failed after ${r} retries with error: ${n}`), n;
    if (r === 0) {
      let o = !1;
      try {
        const {
          stat: a
        } = await ht.stat(t);
        a.isFile() || (o = !0);
      } catch {}
      if (o) throw n;
    }
    return await K1(Math.min(100, r * 10)), oi(e, t, s, i, r + 1);
  }
}
async function ai(e, t, s) {
  return hi(e, t, {
    root: {
      source: e,
      target: t
    },
    options: s,
    handledSourcePaths: new Set()
  });
}
var li = 511;
async function hi(e, t, s) {
  if (s.handledSourcePaths.has(e)) return;
  s.handledSourcePaths.add(e);
  const {
    stat: i,
    symbolicLink: r
  } = await ht.stat(e);
  if (r) {
    if (s.options.preserveSymlinks) try {
      return await ia(e, t, s);
    } catch {}
    if (r.dangling) return;
  }
  return i.isDirectory() ? ta(e, t, i.mode & li, s) : sa(e, t, i.mode & li);
}
async function ta(e, t, s, i) {
  await S.promises.mkdir(t, {
    recursive: !0,
    mode: s
  });
  const r = await xt(e);
  for (const n of r) await hi(te(e, n), te(t, n), i);
}
async function sa(e, t, s) {
  await S.promises.copyFile(e, t), await S.promises.chmod(t, s);
}
async function ia(e, t, s) {
  let i = await S.promises.readlink(e);
  ie(i, s.root.source, !F) && (i = te(s.root.target, i.substr(s.root.source.length + 1))), await S.promises.symlink(i, t);
}
var We = new class {
    get read() {
      return (e, t, s, i, r) => new Promise((n, o) => {
        S.read(e, t, s, i, r, (a, l, h) => a ? o(a) : n({
          bytesRead: l,
          buffer: h
        }));
      });
    }
    get write() {
      return (e, t, s, i, r) => new Promise((n, o) => {
        S.write(e, t, s, i, r, (a, l, h) => a ? o(a) : n({
          bytesWritten: l,
          buffer: h
        }));
      });
    }
    get fdatasync() {
      return lt(S.fdatasync);
    }
    get open() {
      return lt(S.open);
    }
    get close() {
      return lt(S.close);
    }
    get realpath() {
      return lt(S.realpath);
    }
    get ftruncate() {
      return lt(S.ftruncate);
    }
    async exists(e) {
      try {
        return await S.promises.access(e), !0;
      } catch {
        return !1;
      }
    }
    get readdir() {
      return xt;
    }
    get readDirsInDir() {
      return Vo;
    }
    get writeFile() {
      return Jo;
    }
    get rm() {
      return ri;
    }
    get rename() {
      return ea;
    }
    get copy() {
      return ai;
    }
  }(),
  ra = class extends ti {
    constructor(e) {
      super({
        send: t => {
          try {
            process.send?.(t.buffer);
          } catch {}
        },
        onMessage: x.fromNodeEventEmitter(process, "message", t => {
          if (t instanceof Uint8Array) return Q.wrap(t);
          throw new Error("ipc.cp: expected Uint8Array IPC frame from parent");
        })
      }, e), process.once("disconnect", () => this.dispose());
    }
  };
function ci(e) {
  return !!e.parentPort;
}
var na = class {
    constructor(e) {
      this.port = e, this.onMessage = x.fromNodeEventEmitter(this.port, "message", t => t.data ? Q.wrap(t.data) : Q.alloc(0)), e.start();
    }
    send(e) {
      this.port.postMessage(e.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  oa = class Qi extends Oo {
    static getOnDidClientConnect(t) {
      kr(ci(process), "Electron Utility Process");
      const s = new W();
      return process.parentPort.on("message", i => {
        if (t?.handledClientConnection(i)) return;
        const r = i.ports.at(0);
        r && s.fire(r);
      }), x.map(s.event, i => ({
        protocol: new na(i),
        onDidClientDisconnect: x.fromNodeEventEmitter(i, "close")
      }));
    }
    constructor(t) {
      super(Qi.getOnDidClientConnect(t));
    }
  },
  Ke = "**",
  ui = "/",
  $t = "[/\\\\]",
  qt = "[^/\\\\]",
  aa = /\//g;
function fi(e, t) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${qt}*?`;
    default:
      return `(?:${$t}|${qt}+${$t}${t ? `|${$t}${qt}+` : ""})*?`;
  }
}
function di(e, t) {
  if (!e) return [];
  const s = [];
  let i = !1,
    r = !1,
    n = "";
  for (const o of e) {
    switch (o) {
      case t:
        if (!i && !r) {
          s.push(n), n = "";
          continue;
        }
        break;
      case "{":
        i = !0;
        break;
      case "}":
        i = !1;
        break;
      case "[":
        r = !0;
        break;
      case "]":
        r = !1;
        break;
    }
    n += o;
  }
  return n && s.push(n), s;
}
function gi(e) {
  if (!e) return "";
  let t = "";
  const s = di(e, ui);
  if (s.every(i => i === Ke)) t = ".*";else {
    let i = !1;
    s.forEach((r, n) => {
      if (r === Ke) {
        if (i) return;
        t += fi(2, n === s.length - 1);
      } else {
        let o = !1,
          a = "",
          l = !1,
          h = "";
        for (const u of r) {
          if (u !== "}" && o) {
            a += u;
            continue;
          }
          if (l && (u !== "]" || !h)) {
            let c;
            u === "-" ? c = u : (u === "^" || u === "!") && !h ? c = "^" : u === ui ? c = "" : c = C1(u), h += c;
            continue;
          }
          switch (u) {
            case "{":
              o = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const f = `(?:${di(a, ",").map(d => gi(d)).join("|")})`;
                t += f, o = !1, a = "";
                break;
              }
            case "]":
              {
                t += "[" + h + "]", l = !1, h = "";
                break;
              }
            case "?":
              t += qt;
              continue;
            case "*":
              t += fi(1);
              continue;
            default:
              t += C1(u);
          }
        }
        n < s.length - 1 && (s[n + 1] !== Ke || n + 2 < s.length) && (t += $t);
      }
      i = r === Ke;
    });
  }
  return t;
}
var la = /^\*\*\/\*\.[\w\.-]+$/,
  ha = /^\*\*\/([\w\.-]+)\/?$/,
  ca = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/,
  ua = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/,
  fa = /^\*\*((\/[\w\.-]+)+)\/?$/,
  da = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/,
  pi = new Jt(1e4),
  mi = function () {
    return !1;
  },
  he = function () {
    return null;
  };
function Ls(e, t) {
  if (!e) return he;
  let s;
  typeof e != "string" ? s = e.pattern : s = e, s = s.trim();
  const i = t.ignoreCase ?? !1,
    r = t.ignoreCase ?? !F,
    n = {
      ...t,
      equals: i ? us : (h, u) => h === u,
      endsWith: i ? In : (h, u) => h.endsWith(u),
      isEqualOrParent: (h, u) => ie(h, u, r)
    },
    o = `${i ? s.toLowerCase() : s}_${!!t.trimForExclusions}_${i}`;
  let a = pi.get(o);
  if (a) return vi(a, e, n);
  let l;
  return la.test(s) ? a = pa(s.substring(4), s, n) : (l = ha.exec(Ds(s, n))) ? a = ma(l[1], s, n) : (t.trimForExclusions ? ua : ca).test(s) ? a = va(s, n) : (l = fa.exec(Ds(s, n))) ? a = _i(l[1].substring(1), s, !0, n) : (l = da.exec(Ds(s, n))) ? a = _i(l[1], s, !1, n) : a = _a(s, n), pi.set(o, a), vi(a, e, n);
}
function ga(e, t) {
  const s = t.length;
  if (s === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const i = se.charCodeAt(0),
    r = t.charCodeAt(s - 1) === i;
  let n = !0;
  for (let o = 0; o < s; o++) if (t.charCodeAt(o) > 127) {
    n = !1;
    break;
  }
  if (n) {
    const o = t.toLowerCase(),
      a = u => u >= 65 && u <= 90 ? u + 32 : u,
      l = a(o.charCodeAt(0)),
      h = s > 1 ? a(o.charCodeAt(s - 1)) : l;
    return {
      ...e,
      isEqualOrParent(u, c) {
        if (u.length < s) return !1;
        if (u.length > s) {
          const d = r ? s - 1 : s;
          if (u.charCodeAt(d) !== i) return !1;
        }
        let f = u.charCodeAt(0);
        if (f !== l) {
          if (f > 127) return ie(u, t, !0);
          if (f = a(f), f !== l) return !1;
        }
        if (s > 1) {
          let d = u.charCodeAt(s - 1);
          if (d !== h) {
            if (d > 127) return ie(u, t, !0);
            if (d = a(d), d !== h) return !1;
          }
        }
        for (let d = 0; d < s; d++) {
          const _ = u.charCodeAt(d),
            C = o.charCodeAt(d);
          if (_ === C) continue;
          if (_ > 127) return ie(u, t, !0);
          let b = _;
          if (b >= 65 && b <= 90 && (b += 32), b !== C) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(o, a) {
      return ie(o, t, !0);
    }
  };
}
function vi(e, t, s) {
  if (typeof t == "string") return e;
  const i = t.base,
    r = i.length,
    o = s.ignoreCase ?? !F ? ga(s, i) : s,
    a = se.charCodeAt(0),
    l = function (h, u) {
      if (!o.isEqualOrParent(h, i)) return null;
      let c = r;
      for (; c < h.length && h.charCodeAt(c) === a;) c++;
      return e(h.substring(c), u);
    };
  return l.allBasenames = e.allBasenames, l.allPaths = e.allPaths, l.basenames = e.basenames, l.patterns = e.patterns, l;
}
function Ds(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function pa(e, t, s) {
  return function (i, r) {
    return typeof i == "string" && s.endsWith(i, e) ? t : null;
  };
}
function ma(e, t, s) {
  const i = `/${e}`,
    r = `\\${e}`,
    n = function (a, l) {
      return typeof a != "string" ? null : l ? s.equals(l, e) ? t : null : s.equals(a, e) || s.endsWith(a, i) || s.endsWith(a, r) ? t : null;
    },
    o = [e];
  return n.basenames = o, n.patterns = [t], n.allBasenames = o, n;
}
function va(e, t) {
  const s = wi(e.slice(1, -1).split(",").map(a => Ls(a, t)).filter(a => a !== he), e),
    i = s.length;
  if (!i) return he;
  if (i === 1) return s[0];
  const r = function (a, l) {
      for (let h = 0, u = s.length; h < u; h++) if (s[h](a, l)) return e;
      return null;
    },
    n = s.find(a => !!a.allBasenames);
  n && (r.allBasenames = n.allBasenames);
  const o = s.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function _i(e, t, s, i) {
  const r = se === D.sep,
    n = r ? e : e.replace(aa, se),
    o = se + n,
    a = D.sep + e;
  let l;
  return s ? l = function (h, u) {
    return typeof h == "string" && (i.equals(h, n) || i.endsWith(h, o) || !r && (i.equals(h, e) || i.endsWith(h, a))) ? t : null;
  } : l = function (h, u) {
    return typeof h == "string" && (i.equals(h, n) || !r && i.equals(h, e)) ? t : null;
  }, l.allPaths = [(s ? "*/" : "./") + e], l;
}
function _a(e, t) {
  try {
    const s = new RegExp(`^${gi(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (i) {
      return s.lastIndex = 0, typeof i == "string" && s.test(i) ? e : null;
    };
  } catch {
    return he;
  }
}
function wa(e, t = {}) {
  if (!e) return mi;
  if (typeof e == "string" || ya(e)) {
    const s = Ls(e, t);
    if (s === he) return mi;
    const i = function (r, n) {
      return !!s(r, n);
    };
    return s.allBasenames && (i.allBasenames = s.allBasenames), s.allPaths && (i.allPaths = s.allPaths), i;
  }
  return Ca(e, t);
}
function ya(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function Ca(e, t) {
  const s = wi(Object.getOwnPropertyNames(e).map(a => ba(a, e[a], t)).filter(a => a !== he)),
    i = s.length;
  if (!i) return he;
  if (!s.some(a => !!a.requiresSiblings)) {
    if (i === 1) return s[0];
    const a = function (u, c) {
        for (let f = 0, d = s.length; f < d; f++) {
          const _ = s[f](u, c);
          if (typeof _ == "string") return _;
        }
        return null;
      },
      l = s.find(u => !!u.allBasenames);
    l && (a.allBasenames = l.allBasenames);
    const h = s.reduce((u, c) => c.allPaths ? u.concat(c.allPaths) : u, []);
    return h.length && (a.allPaths = h), a;
  }
  const r = function (a, l, h) {
      let u, c;
      for (let f = 0, d = s.length; f < d; f++) {
        const _ = s[f];
        _.requiresSiblings && h && (l || (l = Rt(a)), u || (u = l.substr(0, l.length - Dn(a).length)));
        const C = _(a, l, u, h);
        if (typeof C == "string") return C;
        j1(C) && (c || (c = []), c.push(C));
      }
      return c ? (async () => {
        for (const f of c) {
          const d = await f;
          if (typeof d == "string") return d;
        }
        return null;
      })() : null;
    },
    n = s.find(a => !!a.allBasenames);
  n && (r.allBasenames = n.allBasenames);
  const o = s.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function ba(e, t, s) {
  if (t === !1) return he;
  const i = Ls(e, s);
  if (i === he) return he;
  if (typeof t == "boolean") return i;
  if (t) {
    const r = t.when;
    if (typeof r == "string") {
      const n = (o, a, l, h) => {
        if (!h || !i(o, a)) return null;
        const u = r.replace("$(basename)", () => l),
          c = h(u);
        return j1(c) ? c.then(f => f ? e : null) : c ? e : null;
      };
      return n.requiresSiblings = !0, n;
    }
  }
  return i;
}
function wi(e, t) {
  const s = e.filter(a => !!a.basenames);
  if (s.length < 2) return e;
  const i = s.reduce((a, l) => {
    const h = l.basenames;
    return h ? a.concat(h) : a;
  }, []);
  let r;
  if (t) {
    r = [];
    for (let a = 0, l = i.length; a < l; a++) r.push(t);
  } else r = s.reduce((a, l) => {
    const h = l.patterns;
    return h ? a.concat(h) : a;
  }, []);
  const n = function (a, l) {
    if (typeof a != "string") return null;
    if (!l) {
      let u;
      for (u = a.length; u > 0; u--) {
        const c = a.charCodeAt(u - 1);
        if (c === 47 || c === 92) break;
      }
      l = a.substr(u);
    }
    const h = i.indexOf(l);
    return h !== -1 ? r[h] : null;
  };
  n.basenames = i, n.patterns = r, n.allBasenames = i;
  const o = e.filter(a => !a.basenames);
  return o.push(n), o;
}
function Mt(e, t) {
  return gr(e, t, (s, i) => typeof s == "string" && typeof i == "string" ? s === i : typeof s != "string" && typeof i != "string" ? s.base === i.base && s.pattern === i.pattern : !1);
}