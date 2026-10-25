function Bi(e) {
  let t = 0;
  for (let i = 0;; i += 7) {
    const r = e.readUInt8();
    if (t |= (r & 127) << i, !(r & 128)) return t;
  }
}
function qi(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let i = t & 127;
    t = t >>> 7, t > 0 && (i |= 128), e.writeUInt8(i);
  } while (t !== 0);
}
var Z4 = class {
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
  },
  Sf = 4 * 1024,
  e2 = 512 * 1024,
  t2 = 64 * 1024,
  ds,
  bf = $.alloc(0),
  i2 = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, ds ? (this.data = ds, ds = void 0) : this.data = $.alloc(Sf);
    }
    get buffer() {
      if (!this.fragments) {
        const e = $.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), $.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let i = Math.max(this.data.byteLength * 2, Sf);
      for (; i < t;) i *= 2;
      const r = $.alloc(i);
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
      if (e.byteLength < t2) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !ds && this.data.byteLength <= e2 && this.data !== bf && (ds = this.data), this.data = bf, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  xf = typeof Buffer < "u",
  r2 = 64 * 1024,
  s2 = 8;
function n2(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof $ || e instanceof Uint8Array || xf && Buffer.isBuffer(e));
}
function o2(e) {
  if (e.length < s2) return !1;
  for (let t = 0; t < e.length; t++) if (!n2(e[t])) return !1;
  return !0;
}
function Ya(e, t) {
  if (t.length >= r2) {
    const i = $.fromString(t);
    qi(e, i.byteLength), e.writeReference(i);
    return;
  }
  $.withPooledString(t, i => {
    qi(e, i.byteLength), e.write(i);
  });
}
function Za(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), Ya(e, t);else if (xf && Buffer.isBuffer(t)) e.writeUInt8(2), qi(e, t.byteLength), e.writeReference($.wrap(t));else if (t instanceof $) e.writeUInt8(3), qi(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (o2(t)) {
      const i = JSON.stringify(t);
      e.writeUInt8(5), Ya(e, i);
      return;
    }
    e.writeUInt8(4), qi(e, t.length);
    for (const i of t) Za(e, i);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), qi(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), qi(e, t.length), e.writeReference($.wrap(t));else {
    const i = JSON.stringify(t);
    e.writeUInt8(5), Ya(e, i);
  }
}
function el(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(Bi(e)).toString();
    case 2:
      return e.read(Bi(e)).buffer;
    case 3:
      return e.read(Bi(e));
    case 7:
      return e.read(Bi(e)).buffer;
    case 4:
      {
        const i = Bi(e),
          r = [];
        for (let s = 0; s < i; s++) r.push(el(e));
        return r;
      }
    case 5:
      return JSON.parse(e.read(Bi(e)).toString());
    case 6:
      return Bi(e);
  }
}
var If = class {
  constructor(e, t = null) {
    this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new Ve(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new li(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new M(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new Ve(), this.protocolListener.value = this.protocol.onMessage(i => this.onBuffer(i)), this.logger = t;
  }
  getChannel(e) {
    const t = this;
    return {
      call(i, r, s) {
        return t.isDisposed ? Promise.reject(new Le()) : t.requestPromise(e, i, r, s);
      },
      listen(i, r) {
        return t.isDisposed ? ne.None : t.requestEvent(e, i, r);
      }
    };
  }
  requestPromise(e, t, i, r = ve.None) {
    const s = this.lastRequestId++,
      o = {
        id: s,
        type: 100,
        channelName: e,
        name: t,
        arg: i
      };
    if (r.isCancellationRequested) return Promise.reject(new Le());
    let a, l;
    return new Promise((h, f) => {
      if (r.isCancellationRequested) return f(new Le());
      const d = () => {
        const y = E => {
          switch (E.type) {
            case 201:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), h(E.data);
              break;
            case 202:
              {
                this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                const w = new Error(E.data.message);
                w.stack = Array.isArray(E.data.stack) ? E.data.stack.join(`
`) : E.data.stack, w.name = E.data.name, f(w);
                break;
              }
            case 203:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), f(E.data);
              break;
          }
        };
        this.handlers.set(s, y), this._pendingRPCDetails.set(s, {
          channelName: e,
          command: t
        });
        try {
          this.sendRequest(o);
        } catch (E) {
          this.handlers.delete(s), this._pendingRPCDetails.delete(s), f(E);
        }
      };
      let p = null;
      this.state === 1 ? d() : (p = Qt(y => this.whenInitialized()), p.then(() => {
        p = null, d();
      }, () => {}));
      const v = () => {
        p ? (p.cancel(), p = null) : this.sendRequest({
          id: s,
          type: 101
        }), f(new Le());
      };
      a = r.onCancellationRequested(v), l = {
        dispose: zl(() => {
          v(), a.dispose();
        })
      }, this.activeRequests.add(l);
    }).finally(() => {
      a?.dispose(), this.activeRequests.deleteAndLeak(l), tc(l);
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
    const a = new M({
      onWillAddFirstListener: () => {
        if (this.isDisposed) return;
        const l = h => a.fire(h.data);
        this.handlers.set(r, l);
        const c = () => {
          this.activeRequests.add(a), this._pendingRPCDetails.set(r, {
            channelName: e,
            command: t
          }), this.sendRequest(n);
        };
        this.state === 1 ? c() : (o = Qt(h => this.whenInitialized()), o.then(() => {
          o = null, c();
        }, () => {}));
      },
      onDidRemoveLastListener: () => {
        const l = this.handlers.delete(r);
        o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(a), tc(a), this._pendingRPCDetails.delete(r), this.sendRequest({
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
          this.logger?.logOutgoing(t, e.id, 0, `${Ef(e.type)}: ${e.channelName}.${e.name}`, e.arg);
          return;
        }
      case 101:
      case 103:
        {
          const t = this.send([e.type, e.id]);
          this.logger?.logOutgoing(t, e.id, 0, Ef(e.type));
          return;
        }
    }
  }
  send(e, t = void 0) {
    const i = new i2();
    try {
      return Za(i, e), Za(i, t), this.sendBuffer(i.buffer);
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
    const t = new Z4(e),
      i = J4,
      r = i ? performance.now() : 0,
      s = el(t),
      n = s[0];
    if (n !== 200 && n !== 201 && n !== 202 && n !== 203 && n !== 204) return;
    const o = el(t);
    if (i) {
      const a = performance.now() - r;
      if (a > Q4) {
        const l = s[1] ?? 0,
          c = this._pendingRPCDetails.get(l);
        Y4?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: l,
          channelName: c?.channelName,
          command: c?.command,
          messageType: Ja(n)
        });
      }
    }
    switch (n) {
      case 200:
        return this.logger?.logIncoming(e.byteLength, 0, 0, Ja(n)), this.onResponse({
          type: s[0]
        });
      case 201:
      case 202:
      case 204:
      case 203:
        return this.logger?.logIncoming(e.byteLength, s[1], 0, Ja(n), o), this.onResponse({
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
    return ne.toPromise(this.onDidInitialize, this.initializeListener);
  }
  whenInitialized() {
    return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
  }
  dispose() {
    this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
  }
};
N([he], If.prototype, "onDidInitializePromise", null);
function a2(e) {
  let t = !1;
  return {
    call(i, r, s) {
      return t ? e.call(i, r, s) : Nr(0).then(() => t = !0).then(() => e.call(i, r, s));
    },
    listen(i, r) {
      if (t) return e.listen(i, r);
      const s = new f1();
      return Nr(0).then(() => t = !0).then(() => s.input = e.listen(i, r)), s.event;
    }
  };
}
var tl;
(e => {
  const t = () => {};
  function i(o, a, l) {
    const c = o,
      h = l && l.disableMarshalling,
      f = p => {
        const v = c[p];
        return l?.disableEventBuffering ? v : ne.buffer(v, !0, void 0, a);
      },
      d = new Map();
    for (const p in c) s(p) && d.set(p, f(p));
    return new class {
      listen(p, v, y) {
        const E = d.get(v);
        if (E) return E;
        const w = c[v];
        if (typeof w == "function") {
          if (n(v)) return w.call(c, y);
          if (s(v)) return d.set(v, f(v)), d.get(v);
        }
        throw new ji(`Event not found: ${v}`);
      }
      call(p, v, y) {
        const E = c[v];
        if (typeof E == "function") {
          if (!h && Array.isArray(y)) for (let I = 0; I < y.length; I++) y[I] = vr(y[I]);
          let w = E.apply(c, y);
          return w instanceof Promise || (w = Promise.resolve(w)), w;
        }
        throw new ji(`Method not found: ${v}`);
      }
    }();
  }
  e.fromService = i;
  function r(o, a) {
    const l = a && a.disableMarshalling;
    return new Proxy({}, {
      get(c, h) {
        if (typeof h != "symbol") {
          if (typeof h == "string") return a?.properties?.has(h) ? a.properties.get(h) : h === "dispose" ? t : n(h) ? function (f) {
            return o.listen(h, f);
          } : s(h) ? o.listen(h) : async function (...f) {
            let d;
            a && !Ze(a.context) ? d = [a.context, ...f] : d = f;
            const p = await o.call(h, d);
            return l ? p : vr(p);
          };
          throw new ji(`Property not found: ${String(h)}`);
        }
      }
    });
  }
  e.toService = r;
  function s(o) {
    return o[0] === "o" && o[1] === "n" && Dc(o.charCodeAt(2));
  }
  function n(o) {
    return /^onDynamic/.test(o) && Dc(o.charCodeAt(9));
  }
})(tl || (tl = {})), b();
import { fork as l2 } from "child_process";
b();
function c2(e) {
  const t = e;
  return t && typeof t.type == "string" && typeof t.severity == "string";
}
function u2(e) {
  const t = [];
  let i;
  try {
    const r = JSON.parse(e.arguments),
      s = r[r.length - 1];
    s && s.__$stack && (r.pop(), i = s.__$stack), t.push(...r);
  } catch {
    t.push("Unable to log remote console arguments", e.arguments);
  }
  return {
    args: t,
    stack: i
  };
}
function h2(e) {
  if (!e) return e;
  const t = e.indexOf(`
`);
  return t === -1 ? e : e.substring(0, t);
}
function f2(e, t) {
  const {
      args: i,
      stack: r
    } = u2(e),
    s = typeof i[0] == "string" && i.length === 1;
  let n = h2(r);
  n && (n = `(${n.trim()})`);
  let o = [];
  if (typeof i[0] == "string" ? n && s ? o = [`%c[${t}] %c${i[0]} %c${n}`, _r("blue"), _r(""), _r("grey")] : o = [`%c[${t}] %c${i[0]}`, _r("blue"), _r(""), ...i.slice(1)] : o = [`%c[${t}]%`, _r("blue"), ...i], n && !s && o.push(n), typeof console[e.severity] != "function") throw new Error("Unknown console method");
  console[e.severity].apply(console, o);
}
function _r(e) {
  return `color: ${e}`;
}
b();
import "fs";
b();
function d2(e) {
  if (!e) return;
  const t = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const i of Object.keys(e)) t.has(i.toUpperCase()) && delete e[i];
}
function p2(e = Ut) {
  return e.comspec || "cmd.exe";
}
function g2(e) {
  let t = [],
    i = !1;
  const r = function (s) {
    if (i) {
      t.push(s);
      return;
    }
    (!e.send(s, o => {
      if (o && console.error(o), i = !1, t.length > 0) {
        const a = t.slice(0);
        t = [], a.forEach(l => r(l));
      }
    }) || Re) && (i = !0);
  };
  return {
    send: r
  };
}
var m2 = class {
    constructor(e, t) {
      this.modulePath = e, this.options = t, this.activeRequests = new Ve(), this.channels = new Map(), this._onDidProcessExit = new M(), this.onDidProcessExit = this._onDidProcessExit.event;
      const i = t && t.timeout ? t.timeout : 6e4;
      this.disposeDelayer = new ru(i), this.child = null, this._client = null;
    }
    getChannel(e) {
      const t = this;
      return {
        call(i, r, s) {
          return t.requestPromise(e, i, r, s);
        },
        listen(i, r) {
          return t.requestEvent(e, i, r);
        }
      };
    }
    requestPromise(e, t, i, r = ve.None) {
      if (!this.disposeDelayer) return Promise.reject(new Error("disposed"));
      if (r.isCancellationRequested) return Promise.reject($l());
      this.disposeDelayer.cancel();
      const s = this.getCachedChannel(e),
        n = Qt(c => s.call(t, i, c)),
        o = r.onCancellationRequested(() => n.cancel()),
        a = Ee(() => n.cancel());
      this.activeRequests.add(a);
      const l = () => {
        o.dispose(), this.activeRequests.deleteAndLeak(a), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
      };
      return n.then(l, l), n;
    }
    requestEvent(e, t, i) {
      if (!this.disposeDelayer) return ne.None;
      this.disposeDelayer.cancel();
      let r;
      const s = new M({
        onWillAddFirstListener: () => {
          r = this.getCachedChannel(e).listen(t, i)(s.fire, s), this.activeRequests.add(r);
        },
        onDidRemoveLastListener: () => {
          this.activeRequests.delete(r), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
        }
      });
      return s.event;
    }
    get client() {
      if (!this._client) {
        const e = this.options && this.options.args ? this.options.args : [],
          t = Object.create(null);
        t.env = {
          ...Yt(process.env),
          VSCODE_PARENT_PID: String(process.pid)
        }, this.options && this.options.env && (t.env = {
          ...t.env,
          ...this.options.env
        }), this.options && this.options.freshExecArgv && (t.execArgv = []), this.options && typeof this.options.debug == "number" && (t.execArgv = ["--nolazy", "--inspect=" + this.options.debug]), this.options && typeof this.options.debugBrk == "number" && (t.execArgv = ["--nolazy", "--inspect-brk=" + this.options.debugBrk]), t.execArgv === void 0 && (t.execArgv = process.execArgv.filter(h => !/^--inspect(-brk)?=/.test(h)).filter(h => !h.startsWith("--vscode-"))), t.serialization = "advanced", d2(t.env), this.child = l2(this.modulePath, e, t);
        const i = new M(),
          s = ne.fromNodeEventEmitter(this.child, "message", h => h)(h => {
            if (c2(h)) {
              f2(h, `IPC Library: ${this.options.serverName}`);
              return;
            }
            h instanceof Uint8Array ? i.fire($.wrap(h)) : console.warn(`IPC "${this.options.serverName}" dropped an unexpected non-binary message`);
          }),
          n = this.options.useQueue ? g2(this.child) : this.child,
          o = h => this.child && this.child.connected && n.send(h.buffer),
          a = i.event,
          l = {
            send: o,
            onMessage: a
          };
        this._client = new If(l);
        const c = () => this.disposeClient();
        process.once("exit", c), this.child.on("error", h => console.warn('IPC "' + this.options.serverName + '" errored with ' + h)), this.child.on("exit", (h, f) => {
          process.removeListener("exit", c), s.dispose(), this.activeRequests.clear(), h !== 0 && f !== "SIGTERM" && console.warn('IPC "' + this.options.serverName + '" crashed with exit code ' + h + " and signal " + f), this.disposeDelayer?.cancel(), this.disposeClient(), this._onDidProcessExit.fire({
            code: h,
            signal: f
          });
        });
      }
      return this._client;
    }
    getCachedChannel(e) {
      let t = this.channels.get(e);
      return t || (t = this.client.getChannel(e), this.channels.set(e, t)), t;
    }
    disposeClient() {
      this._client && (this.child && (this.child.kill(), this.child = null), this._client = null, this.channels.clear());
    }
    dispose() {
      this._onDidProcessExit.dispose(), this.disposeDelayer?.cancel(), this.disposeDelayer = void 0, this.disposeClient(), this.activeRequests.dispose();
    }
  },
  v2 = class extends q4 {
    constructor(e, t, i) {
      super(e, t, i), this.init();
    }
    createWatcher(e) {
      const t = e.add(new m2(qs.asFileUri("bootstrap-fork").fsPath, {
        serverName: "File Watcher",
        args: ["--type=fileWatcher"],
        env: {
          VSCODE_ESM_ENTRYPOINT: "vs/platform/files/node/watcher/watcherMain",
          VSCODE_PIPE_LOGGING: "true",
          VSCODE_VERBOSE_LOGGING: "true"
        }
      }));
      return e.add(t.onDidProcessExit(({
        code: i,
        signal: r
      }) => this.onError(`terminated by itself with code ${i}, signal: ${r} (ETERM)`))), tl.toService(a2(t.getChannel("watcher")));
    }
  };
b(), b(), b();
import { watchFile as y2, unwatchFile as w2 } from "fs";
var _2 = class extends Q {
  constructor() {
    super(), this._onDidChangeFile = this._register(new M()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidLogMessage = this._register(new M()), this.onDidLogMessage = this._onDidLogMessage.event, this._onDidWatchFail = this._register(new M()), this.onDidWatchFail = this._onDidWatchFail.event, this.correlatedWatchRequests = new Map(), this.nonCorrelatedWatchRequests = new Map(), this.suspendedWatchRequests = this._register(new As()), this.suspendedWatchRequestsWithPolling = new Set(), this.updateWatchersDelayer = this._register(new Ti(this.getUpdateWatchersDelay())), this.suspendedWatchRequestPollingInterval = 5007, this.joinWatch = new yo(), this.verboseLogging = !1, this._register(this.onDidWatchFail(e => this.suspendWatchRequest({
      id: this.computeId(e),
      correlationId: this.isCorrelated(e) ? e.correlationId : void 0,
      path: e.path
    })));
  }
  isCorrelated(e) {
    return mf(e);
  }
  computeId(e) {
    return this.isCorrelated(e) ? e.correlationId : cr(e);
  }
  async watch(e) {
    this.joinWatch.isSettled || this.joinWatch.complete(), this.joinWatch = new yo();
    try {
      this.correlatedWatchRequests.clear(), this.nonCorrelatedWatchRequests.clear();
      for (const t of e) this.isCorrelated(t) ? this.correlatedWatchRequests.set(t.correlationId, t) : this.nonCorrelatedWatchRequests.set(this.computeId(t), t);
      for (const [t] of this.suspendedWatchRequests) !this.nonCorrelatedWatchRequests.has(t) && !this.correlatedWatchRequests.has(t) && (this.suspendedWatchRequests.deleteAndDispose(t), this.suspendedWatchRequestsWithPolling.delete(t));
      return await this.updateWatchers(!1);
    } finally {
      this.joinWatch.complete();
    }
  }
  updateWatchers(e) {
    const t = [];
    for (const [i, r] of [...this.nonCorrelatedWatchRequests, ...this.correlatedWatchRequests]) this.suspendedWatchRequests.has(i) || t.push(r);
    return this.updateWatchersDelayer.trigger(() => this.doWatch(t), e ? this.getUpdateWatchersDelay() : 0).catch(i => yt(i));
  }
  getUpdateWatchersDelay() {
    return 800;
  }
  isSuspended(e) {
    const t = this.computeId(e);
    return this.suspendedWatchRequestsWithPolling.has(t) ? "polling" : this.suspendedWatchRequests.has(t);
  }
  async suspendWatchRequest(e) {
    if (this.suspendedWatchRequests.has(e.id)) return;
    const t = new Ve();
    this.suspendedWatchRequests.set(e.id, t), await this.joinWatch.p, !t.isDisposed && (this.monitorSuspendedWatchRequest(e, t), this.updateWatchers(!0));
  }
  resumeWatchRequest(e) {
    this.suspendedWatchRequests.deleteAndDispose(e.id), this.suspendedWatchRequestsWithPolling.delete(e.id), this.updateWatchers(!1);
  }
  monitorSuspendedWatchRequest(e, t) {
    this.doMonitorWithExistingWatcher(e, t) ? (this.trace(`reusing an existing recursive watcher to monitor ${e.path}`), this.suspendedWatchRequestsWithPolling.delete(e.id)) : (this.doMonitorWithNodeJS(e, t), this.suspendedWatchRequestsWithPolling.add(e.id));
  }
  doMonitorWithExistingWatcher(e, t) {
    const i = this.recursiveWatcher?.subscribe(e.path, (r, s) => {
      t.isDisposed || (r ? this.monitorSuspendedWatchRequest(e, t) : s?.type === 1 && this.onMonitoredPathAdded(e));
    });
    return i ? (t.add(i), !0) : !1;
  }
  doMonitorWithNodeJS(e, t) {
    let i = !1;
    const r = (s, n) => {
      if (t.isDisposed) return;
      const o = this.isPathNotFound(s),
        a = this.isPathNotFound(n),
        l = i;
      i = o, !o && (a || l) && this.onMonitoredPathAdded(e);
    };
    this.trace(`starting fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
    try {
      y2(e.path, {
        persistent: !1,
        interval: this.suspendedWatchRequestPollingInterval
      }, r);
    } catch (s) {
      this.warn(`fs.watchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
    }
    t.add(Ee(() => {
      this.trace(`stopping fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
      try {
        w2(e.path, r);
      } catch (s) {
        this.warn(`fs.unwatchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
      }
    }));
  }
  onMonitoredPathAdded(e) {
    this.trace(`detected ${e.path} exists again, resuming watcher (correlationId: ${e.correlationId})`);
    const t = {
      resource: k.file(e.path),
      type: 1,
      cId: e.correlationId
    };
    this._onDidChangeFile.fire([t]), this.traceEvent(t, e), this.resumeWatchRequest(e);
  }
  isPathNotFound(e) {
    return e.ctimeMs === 0 && e.ino === 0;
  }
  async stop() {
    this.suspendedWatchRequests.clearAndDisposeAll(), this.suspendedWatchRequestsWithPolling.clear();
  }
  traceEvent(e, t) {
    if (this.verboseLogging) {
      const i = ` >> normalized ${e.type === 1 ? "[ADDED]" : e.type === 2 ? "[DELETED]" : "[CHANGED]"} ${e.resource.fsPath}`;
      this.traceWithCorrelation(i, t);
    }
  }
  traceWithCorrelation(e, t) {
    this.verboseLogging && this.trace(`${e}${typeof t.correlationId == "number" ? ` <${t.correlationId}> ` : ""}`);
  }
  requestToString(e) {
    return `${e.path} (excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${H4(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"})`;
  }
  async setVerboseLogging(e) {
    this.verboseLogging = e;
  }
};
b();
import { watch as E2, promises as S2 } from "fs";
b();
var Si,
  Pf = new Set();
function b2(e) {
  return Pf.add(e), Ee(() => Pf.delete(e));
}
var il = class qn extends Q {
  constructor(t, i, r, s, n, o) {
    super(), this.request = t, this.recursiveWatcher = i, this.onDidFilesChange = r, this.onDidWatchFail = s, this.onLogMessage = n, this.verboseLogging = o, this.throttledFileChangesEmitter = this._register(new ou({
      maxWorkChunkSize: 100,
      throttleDelay: 200,
      maxBufferedWork: 1e4
    }, a => this.onDidFilesChange(a))), this.fileChangesAggregator = this._register(new Jp(a => this.handleFileChanges(a), qn.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new Pi(), this.realPath = new hi(async () => {
      let a = this.request.path;
      try {
        a = await gf(this.request.path), this.request.path !== a && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${a})`);
      } catch {}
      return a;
    }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = _f(this.request.path, this.request.excludes), this.includes = this.request.includes ? _f(this.request.path, this.request.includes) : void 0, this.filter = mf(this.request) ? this.request.filter : void 0, this.ready = this.watch();
  }
  get isReusingRecursiveWatcher() {
    return this._isReusingRecursiveWatcher;
  }
  get failed() {
    return this.didFail;
  }
  async watch() {
    try {
      const t = await S2.stat(this.request.path);
      if (this.cts.token.isCancellationRequested) return;
      await Yn(this.doWatch(t.isDirectory()), this._store);
    } catch (t) {
      t.code !== "ENOENT" ? this.error(t) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${t})`), this.notifyWatchFailed();
    }
  }
  notifyWatchFailed() {
    this.didFail = !0, this.onDidWatchFail?.();
  }
  async doWatch(t) {
    const i = new Ve();
    return this.doWatchWithExistingWatcher(t, i) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(t, i)), i;
  }
  doWatchWithExistingWatcher(t, i) {
    if (t) return !1;
    const r = k.file(this.request.path),
      s = this.recursiveWatcher?.subscribe(this.request.path, async (n, o) => {
        i.isDisposed || (n ? await Yn(this.doWatch(t), i) : o && (typeof o.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
          resource: r,
          type: o.type,
          cId: this.request.correlationId
        }, !0));
      });
    return s ? (i.add(s), !0) : !1;
  }
  async doWatchWithNodeJS(t, i) {
    const r = await this.realPath.value;
    if (this.cts.token.isCancellationRequested) return;
    if (Tt && Ht(r, "/Volumes/", !0)) {
      this.error(`Refusing to watch ${r} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
      return;
    }
    const s = new Pi(this.cts.token);
    i.add(Ee(() => s.dispose(!0)));
    const n = new Ve();
    i.add(n);
    try {
      const o = k.file(this.request.path),
        a = Pt(r),
        l = E2(r);
      n.add(Ee(() => {
        l.removeAllListeners(), l.close();
      })), this.trace(`Started watching: '${r}'`);
      const c = new Set();
      if (this.watchedKind = t ? "folder" : "file", t) try {
        for (const f of await de.readdir(r)) c.add(f);
      } catch (f) {
        this.error(f);
      }
      if (this.folderChildren = c, s.token.isCancellationRequested) return;
      const h = new Map();
      n.add(Ee(() => {
        for (const [, f] of h) f.dispose();
        h.clear();
      })), l.on("error", (f, d) => {
        s.token.isCancellationRequested || (this.error(`Failed to watch ${r} for changes using fs.watch() (${f}, ${d})`), this.notifyWatchFailed());
      }), l.on("change", (f, d) => {
        if (s.token.isCancellationRequested) return;
        Si?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${f}"] ${d}`);
        let p = "";
        if (d && (p = d.toString(), Tt && (p = La(p))), !(!p || f !== "change" && f !== "rename")) if (t) {
          if (f === "rename") {
            h.get(p)?.dispose(), Si?.onProbeScheduled();
            const v = setTimeout(async () => {
              if (h.delete(p), Ms(p, a, !tt) && !(await de.exists(r))) {
                this.onWatchedPathDeleted(o);
                return;
              }
              if (s.token.isCancellationRequested) return;
              const y = Si?.active ? performance.now() : void 0,
                E = await this.existsChildStrictCase(H(r, p));
              if (y !== void 0 && Si?.onProbeCompleted(performance.now() - y), s.token.isCancellationRequested) return;
              let w;
              E ? c.has(p) ? w = 0 : (w = 1, c.add(p)) : (c.delete(p), w = 2), this.onFileChange({
                resource: z(o, p),
                type: w,
                cId: this.request.correlationId
              });
            }, qn.FILE_DELETE_HANDLER_DELAY);
            h.set(p, Ee(() => clearTimeout(v)));
          } else {
            let v;
            c.has(p) ? v = 0 : (v = 1, c.add(p)), this.onFileChange({
              resource: z(o, p),
              type: v,
              cId: this.request.correlationId
            });
          }
        } else if (f === "rename" || !Ms(p, a, !tt)) {
          const v = setTimeout(async () => {
            const y = await de.exists(r);
            s.token.isCancellationRequested || (y ? (this.onFileChange({
              resource: o,
              type: 0,
              cId: this.request.correlationId
            }, !0), await Yn(this.doWatch(!1), n)) : this.onWatchedPathDeleted(o));
          }, qn.FILE_DELETE_HANDLER_DELAY);
          n.clear(), n.add(Ee(() => clearTimeout(v)));
        } else this.onFileChange({
          resource: o,
          type: 0,
          cId: this.request.correlationId
        }, !0);
      });
    } catch (o) {
      if (s.token.isCancellationRequested) return;
      this.error(`Failed to watch ${r} for changes using fs.watch() (${o.toString()})`), this.notifyWatchFailed();
    }
  }
  onWatchedPathDeleted(t) {
    this.warn("Watcher shutdown because watched path got deleted"), this.onFileChange({
      resource: t,
      type: 2,
      cId: this.request.correlationId
    }, !0), this.inDeletedPathFlush = !0;
    try {
      this.fileChangesAggregator.flush();
    } finally {
      this.inDeletedPathFlush = !1;
    }
    this.notifyWatchFailed();
  }
  onFileChange(t, i = !1) {
    this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${t.type === 1 ? "[ADDED]" : t.type === 2 ? "[DELETED]" : "[CHANGED]"} ${t.resource.fsPath}`), !i && this.excludes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${t.resource.fsPath}`) : !i && this.includes && this.includes.length > 0 && !this.includes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${t.resource.fsPath}`) : this.fileChangesAggregator.work(t));
  }
  handleFileChanges(t) {
    const i = Si?.active ? performance.now() : void 0,
      r = z4(t),
      s = i !== void 0 ? performance.now() : 0,
      n = [];
    for (const l of r) {
      if (j4(l, this.filter)) {
        this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${l.resource.fsPath}`);
        continue;
      }
      n.push(l);
    }
    if (n.length === 0) {
      i !== void 0 && this.reportFlush({
        flushStart: i,
        coalesceDone: s,
        emitStart: 0,
        fileChanges: t,
        filteredEvents: n,
        emitted: !1
      });
      return;
    }
    if (this.verboseLogging) for (const l of n) this.traceWithCorrelation(` >> normalized ${l.type === 1 ? "[ADDED]" : l.type === 2 ? "[DELETED]" : "[CHANGED]"} ${l.resource.fsPath}`);
    const o = i !== void 0 ? performance.now() : 0,
      a = this.throttledFileChangesEmitter.work(n);
    i !== void 0 && this.reportFlush({
      flushStart: i,
      coalesceDone: s,
      emitStart: o,
      fileChanges: t,
      filteredEvents: n,
      emitted: a
    }), a ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${n.length}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
  }
  reportFlush(t) {
    const i = performance.now();
    Si?.onFlush({
      flushMs: i - t.flushStart,
      coalesceMs: t.coalesceDone - t.flushStart,
      emitMs: t.emitStart ? i - t.emitStart : 0,
      inEvents: t.fileChanges.length,
      outEvents: t.filteredEvents.length,
      emitted: t.emitted,
      pending: this.throttledFileChangesEmitter.pending,
      entry: this.inDeletedPathFlush ? "deleted_path_flush" : "timer",
      request: this.request,
      targetKind: this.watchedKind,
      folderChildren: this.folderChildren?.size ?? 0,
      fileChanges: t.fileChanges
    });
  }
  async existsChildStrictCase(t) {
    if (tt) return de.exists(t);
    try {
      const i = Pt(t);
      return (await de.readdir(ui(t))).some(s => s === i);
    } catch (i) {
      return this.trace(i), !1;
    }
  }
  setVerboseLogging(t) {
    this.verboseLogging = t;
  }
  error(t) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "error",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  warn(t) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "warn",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  trace(t) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.onLogMessage?.({
      type: "trace",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  traceWithCorrelation(t) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.trace(`${t}${typeof this.request.correlationId == "number" ? ` <${this.request.correlationId}> ` : ""}`);
  }
  dispose() {
    this.cts.dispose(!0), super.dispose();
  }
};
il.FILE_DELETE_HANDLER_DELAY = 100, il.FILE_CHANGES_HANDLER_DELAY = 75;