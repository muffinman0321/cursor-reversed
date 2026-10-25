var ChannelServer = class {
    constructor(n, e, t = null, a = 1e3) {
      this.protocol = n, this.ctx = e, this.logger = t, this.timeoutDelay = a, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new MutableDisposable(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(s => this.onRawMessage(s)), this.sendResponse({
        type: 200
      });
    }
    registerChannel(n, e) {
      this.channels.set(n, e), setTimeout(() => this.flushPendingRequests(n), 0);
    }
    sendResponse(n) {
      switch (n.type) {
        case 200:
          {
            const e = this.send([n.type]);
            this.logger?.logOutgoing(e, 0, 1, responseTypeToStr(n.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const e = this.send([n.type, n.id], n.data);
            this.logger?.logOutgoing(e, n.id, 1, responseTypeToStr(n.type), n.data);
            return;
          }
      }
    }
    send(n, e = void 0) {
      const t = new BufferWriter();
      try {
        return serialize(t, n), serialize(t, e), this.sendBuffer(t.buffer);
      } finally {
        t.dispose();
      }
    }
    sendBuffer(n) {
      try {
        return this.protocol.send(n), n.byteLength;
      } catch {
        return 0;
      }
    }
    onRawMessage(n) {
      const e = new BufferReader(n),
        t = _slowIPCDeserializeEnabled,
        a = t ? performance.now() : 0,
        s = deserialize(e),
        r = s[0];
      if (r !== 100 && r !== 101 && r !== 102 && r !== 103) return;
      const o = deserialize(e);
      if (t) {
        const i = performance.now() - a;
        i > IPC_SLOW_DESERIALIZE_THRESHOLD_MS && _slowIPCDeserializeHandler?.({
          durationMs: i,
          byteLength: n.byteLength,
          requestId: s[1] ?? 0,
          channelName: s[2],
          command: s[3],
          messageType: requestTypeToStr(r)
        });
      }
      switch (r) {
        case 100:
          return this.logger?.logIncoming(n.byteLength, s[1], 1, `${requestTypeToStr(r)}: ${s[2]}.${s[3]}`, o), this.onPromise({
            type: r,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(n.byteLength, s[1], 1, `${requestTypeToStr(r)}: ${s[2]}.${s[3]}`, o), this.onEventListen({
            type: r,
            id: s[1],
            channelName: s[2],
            name: s[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(n.byteLength, s[1], 1, `${requestTypeToStr(r)}`), this.disposeActiveRequest({
            type: r,
            id: s[1]
          });
        case 103:
          return this.logger?.logIncoming(n.byteLength, s[1], 1, `${requestTypeToStr(r)}`), this.disposeActiveRequest({
            type: r,
            id: s[1]
          });
      }
    }
    onPromise(n) {
      const e = this.channels.get(n.channelName);
      if (!e) {
        this.collectPendingRequest(n);
        return;
      }
      const t = new CancellationTokenSource();
      let a;
      try {
        a = e.call(this.ctx, n.name, n.arg, t.token);
      } catch (o) {
        a = Promise.reject(o);
      }
      const s = n.id;
      a.then(o => {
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
        r.dispose(), this.activeRequests.delete(n.id);
      });
      const r = toDisposable(() => t.cancel());
      this.activeRequests.set(n.id, r);
    }
    onEventListen(n) {
      const e = this.channels.get(n.channelName);
      if (!e) {
        this.collectPendingRequest(n);
        return;
      }
      const t = n.id,
        s = e.listen(this.ctx, n.name, n.arg)(r => this.sendResponse({
          id: t,
          data: r,
          type: 204
        }));
      this.activeRequests.set(n.id, s);
    }
    disposeActiveRequest(n) {
      const e = this.activeRequests.get(n.id);
      e && (e.dispose(), this.activeRequests.delete(n.id));
    }
    collectPendingRequest(n) {
      let e = this.pendingRequests.get(n.channelName);
      e || (e = [], this.pendingRequests.set(n.channelName, e));
      const t = disposableTimeout(() => {
        console.error(`Unknown channel: ${n.channelName}`), n.type === 100 && this.sendResponse({
          id: n.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${n.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), t.dispose();
      }, this.timeoutDelay);
      e.push({
        request: n,
        timeoutTimer: t
      });
    }
    flushPendingRequests(n) {
      const e = this.pendingRequests.get(n);
      if (e) {
        for (const t of e) switch (t.timeoutTimer.dispose(), t.request.type) {
          case 100:
            this.onPromise(t.request);
            break;
          case 102:
            this.onEventListen(t.request);
            break;
        }
        this.pendingRequests.delete(n);
      }
    }
    dispose() {
      this.protocolListener.dispose(), dispose(this.activeRequests.values()), this.activeRequests.clear();
      for (const n of this.pendingRequests.values()) dispose(n.map(e => e.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  ChannelClient = class {
    constructor(n, e = null) {
      this.protocol = n, this.isDisposed = !1, this.state = 0, this.activeRequests = new DisposableStore(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new MutableDisposable(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new Emitter(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new DisposableStore(), this.protocolListener.value = this.protocol.onMessage(t => this.onBuffer(t)), this.logger = e;
    }
    getChannel(n) {
      const e = this;
      return {
        call(t, a, s) {
          return e.isDisposed ? Promise.reject(new CancellationError()) : e.requestPromise(n, t, a, s);
        },
        listen(t, a) {
          return e.isDisposed ? Event.None : e.requestEvent(n, t, a);
        }
      };
    }
    requestPromise(n, e, t, a = CancellationToken.None) {
      const s = this.lastRequestId++,
        o = {
          id: s,
          type: 100,
          channelName: n,
          name: e,
          arg: t
        };
      if (a.isCancellationRequested) return Promise.reject(new CancellationError());
      let i, l;
      return new Promise((u, m) => {
        if (a.isCancellationRequested) return m(new CancellationError());
        const d = () => {
          const y = b => {
            switch (b.type) {
              case 201:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), u(b.data);
                break;
              case 202:
                {
                  this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                  const N = new Error(b.data.message);
                  N.stack = Array.isArray(b.data.stack) ? b.data.stack.join(`
`) : b.data.stack, N.name = b.data.name, m(N);
                  break;
                }
              case 203:
                this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(b.data);
                break;
            }
          };
          this.handlers.set(s, y), this._pendingRPCDetails.set(s, {
            channelName: n,
            command: e
          });
          try {
            this.sendRequest(o);
          } catch (b) {
            this.handlers.delete(s), this._pendingRPCDetails.delete(s), m(b);
          }
        };
        let g = null;
        this.state === 1 ? d() : (g = createCancelablePromise(y => this.whenInitialized()), g.then(() => {
          g = null, d();
        }, () => {}));
        const k = () => {
          g ? (g.cancel(), g = null) : this.sendRequest({
            id: s,
            type: 101
          }), m(new CancellationError());
        };
        i = a.onCancellationRequested(k), l = {
          dispose: createSingleCallFunction(() => {
            k(), i.dispose();
          })
        }, this.activeRequests.add(l);
      }).finally(() => {
        i?.dispose(), this.activeRequests.deleteAndLeak(l), markAsSingleton(l);
      });
    }
    requestEvent(n, e, t) {
      const a = this.lastRequestId++,
        r = {
          id: a,
          type: 102,
          channelName: n,
          name: e,
          arg: t
        };
      let o = null;
      const i = new Emitter({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const l = u => i.fire(u.data);
          this.handlers.set(a, l);
          const c = () => {
            this.activeRequests.add(i), this._pendingRPCDetails.set(a, {
              channelName: n,
              command: e
            }), this.sendRequest(r);
          };
          this.state === 1 ? c() : (o = createCancelablePromise(u => this.whenInitialized()), o.then(() => {
            o = null, c();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const l = this.handlers.delete(a);
          o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(i), markAsSingleton(i), this._pendingRPCDetails.delete(a), this.sendRequest({
            id: a,
            type: 103
          }));
        }
      });
      return i.event;
    }
    sendRequest(n) {
      switch (n.type) {
        case 100:
        case 102:
          {
            const e = this.send([n.type, n.id, n.channelName, n.name], n.arg);
            this.logger?.logOutgoing(e, n.id, 0, `${requestTypeToStr(n.type)}: ${n.channelName}.${n.name}`, n.arg);
            return;
          }
        case 101:
        case 103:
          {
            const e = this.send([n.type, n.id]);
            this.logger?.logOutgoing(e, n.id, 0, requestTypeToStr(n.type));
            return;
          }
      }
    }
    send(n, e = void 0) {
      const t = new BufferWriter();
      try {
        return serialize(t, n), serialize(t, e), this.sendBuffer(t.buffer);
      } finally {
        t.dispose();
      }
    }
    sendBuffer(n) {
      try {
        return this.protocol.send(n), n.byteLength;
      } catch {
        return 0;
      }
    }
    onBuffer(n) {
      const e = new BufferReader(n),
        t = _slowIPCDeserializeEnabled,
        a = t ? performance.now() : 0,
        s = deserialize(e),
        r = s[0];
      if (r !== 200 && r !== 201 && r !== 202 && r !== 203 && r !== 204) return;
      const o = deserialize(e);
      if (t) {
        const i = performance.now() - a;
        if (i > IPC_SLOW_DESERIALIZE_THRESHOLD_MS) {
          const l = s[1] ?? 0,
            c = this._pendingRPCDetails.get(l);
          _slowIPCDeserializeHandler?.({
            durationMs: i,
            byteLength: n.byteLength,
            requestId: l,
            channelName: c?.channelName,
            command: c?.command,
            messageType: responseTypeToStr(r)
          });
        }
      }
      switch (r) {
        case 200:
          return this.logger?.logIncoming(n.byteLength, 0, 0, responseTypeToStr(r)), this.onResponse({
            type: s[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(n.byteLength, s[1], 0, responseTypeToStr(r), o), this.onResponse({
            type: s[0],
            id: s[1],
            data: o
          });
      }
    }
    onResponse(n) {
      if (n.type === 200) {
        this.state = 1, this._onDidInitialize.fire();
        return;
      }
      this.handlers.get(n.id)?.(n);
    }
    get onDidInitializePromise() {
      return Event.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
__decorate([memoize], ChannelClient.prototype, "onDidInitializePromise", null);
var IPCClient = class {
    constructor(n, e, t = null) {
      const a = new BufferWriter();
      try {
        serialize(a, e), n.send(a.buffer);
      } finally {
        a.dispose();
      }
      this.channelClient = new ChannelClient(n, t), this.channelServer = new ChannelServer(n, e, t);
    }
    getChannel(n) {
      return this.channelClient.getChannel(n);
    }
    registerChannel(n, e) {
      this.channelServer.registerChannel(n, e);
    }
    dispose() {
      this.channelClient.dispose(), this.channelServer.dispose();
    }
  },
  ProxyChannel;
(n => {
  const e = () => {};
  function t(o, i, l) {
    const c = o,
      u = l && l.disableMarshalling,
      m = g => {
        const k = c[g];
        return l?.disableEventBuffering ? k : Event.buffer(k, !0, void 0, i);
      },
      d = new Map();
    for (const g in c) s(g) && d.set(g, m(g));
    return new class {
      listen(g, k, y) {
        const b = d.get(k);
        if (b) return b;
        const N = c[k];
        if (typeof N == "function") {
          if (r(k)) return N.call(c, y);
          if (s(k)) return d.set(k, m(k)), d.get(k);
        }
        throw new ErrorNoTelemetry(`Event not found: ${k}`);
      }
      call(g, k, y) {
        const b = c[k];
        if (typeof b == "function") {
          if (!u && Array.isArray(y)) for (let I = 0; I < y.length; I++) y[I] = revive(y[I]);
          let N = b.apply(c, y);
          return N instanceof Promise || (N = Promise.resolve(N)), N;
        }
        throw new ErrorNoTelemetry(`Method not found: ${k}`);
      }
    }();
  }
  n.fromService = t;
  function a(o, i) {
    const l = i && i.disableMarshalling;
    return new Proxy({}, {
      get(c, u) {
        if (typeof u != "symbol") {
          if (typeof u == "string") return i?.properties?.has(u) ? i.properties.get(u) : u === "dispose" ? e : r(u) ? function (m) {
            return o.listen(u, m);
          } : s(u) ? o.listen(u) : async function (...m) {
            let d;
            i && !isUndefinedOrNull(i.context) ? d = [i.context, ...m] : d = m;
            const g = await o.call(u, d);
            return l ? g : revive(g);
          };
          throw new ErrorNoTelemetry(`Property not found: ${String(u)}`);
        }
      }
    });
  }
  n.toService = a;
  function s(o) {
    return o[0] === "o" && o[1] === "n" && isUpperAsciiLetter(o.charCodeAt(2));
  }
  function r(o) {
    return /^onDynamic/.test(o) && isUpperAsciiLetter(o.charCodeAt(9));
  }
})(ProxyChannel || (ProxyChannel = {}));
var Protocol = class {
    constructor(n) {
      this.port = n;
      const e = Event.fromDOMEventEmitter(this.port, "message", t => t.data ? VSBuffer.wrap(t.data) : VSBuffer.alloc(0));
      this.onMessage = Event.filter(e, t => t.byteLength > 0), n.start();
    }
    send(n) {
      this.port.postMessage(n.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  Client = class extends IPCClient {
    constructor(n, e) {
      const t = new Protocol(n);
      super(t, e), this.protocol = t;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  },
  Client2 = class extends Client {
    constructor(n, e) {
      super(n, e);
    }
  },
  ConversationSearchProcessChannels = {
    search: "conversationSearch.search"
  },
  MAX_CONVERSATION_BODY_BYTES = 256 * 1024,
  MAX_CLOUD_CACHE_BODY_PAYLOAD_BYTES = 512 * 1024,
  MAX_CLOUD_CACHE_RECORDS_PER_COMMAND = 100;
function cloudCacheBodyEnvelopeByteLength(n) {
  return VSBuffer.fromString(JSON.stringify(n)).byteLength;
}
var CONVERSATION_SEARCH_RESTART_WINDOW_MS = 600 * 1e3;
function assert2(n, e) {
  if (!n) throw new Error(e);
}
var FLOAT32_MAX = 34028234663852886e22,
  FLOAT32_MIN = -34028234663852886e22,
  UINT32_MAX = 4294967295,
  INT32_MAX = 2147483647,
  INT32_MIN = -2147483648;
function assertInt32(n) {
  if (typeof n != "number") throw new Error("invalid int 32: " + typeof n);
  if (!Number.isInteger(n) || n > INT32_MAX || n < INT32_MIN) throw new Error("invalid int 32: " + n);
}
function assertUInt32(n) {
  if (typeof n != "number") throw new Error("invalid uint 32: " + typeof n);
  if (!Number.isInteger(n) || n > UINT32_MAX || n < 0) throw new Error("invalid uint 32: " + n);
}
function assertFloat32(n) {
  if (typeof n != "number") throw new Error("invalid float 32: " + typeof n);
  if (Number.isFinite(n) && (n > FLOAT32_MAX || n < FLOAT32_MIN)) throw new Error("invalid float 32: " + n);
}
var enumTypeSymbol = Symbol("@bufbuild/protobuf/enum-type");
function getEnumType(n) {
  const e = n[enumTypeSymbol];
  return assert2(e, "missing enum type on enum object"), e;
}
function setEnumType(n, e, t, a) {
  n[enumTypeSymbol] = makeEnumType(e, t.map(s => ({
    no: s.no,
    name: s.name,
    localName: n[s.no]
  })), a);
}
function makeEnumType(n, e, t) {
  const a = Object.create(null),
    s = Object.create(null),
    r = [];
  for (const o of e) {
    const i = normalizeEnumValue(o);
    r.push(i), a[o.name] = i, s[o.no] = i;
  }
  return {
    typeName: n,
    values: r,
    findName(o) {
      return a[o];
    },
    findNumber(o) {
      return s[o];
    }
  };
}
function makeEnum(n, e, t) {
  const a = {};
  for (const s of e) {
    const r = normalizeEnumValue(s);
    a[r.localName] = r.no, a[r.no] = r.localName;
  }
  return setEnumType(a, n, e, t), a;
}
function normalizeEnumValue(n) {
  return "localName" in n ? n : {
    ...n,
    localName: n.name
  };
}
var Message = class {
  equals(n) {
    return this.getType().runtime.util.equals(this.getType(), this, n);
  }
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  fromBinary(n, e) {
    const t = this.getType(),
      a = t.runtime.bin,
      s = a.makeReadOptions(e);
    return a.readMessage(this, s.readerFactory(n), n.byteLength, s), this;
  }
  fromJson(n, e) {
    const t = this.getType(),
      a = t.runtime.json,
      s = a.makeReadOptions(e);
    return a.readMessage(t, n, s, this), this;
  }
  fromJsonString(n, e) {
    let t;
    try {
      t = JSON.parse(n);
    } catch (a) {
      throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${a instanceof Error ? a.message : String(a)}`);
    }
    return this.fromJson(t, e);
  }
  toBinary(n) {
    const e = this.getType(),
      t = e.runtime.bin,
      a = t.makeWriteOptions(n),
      s = a.writerFactory();
    return t.writeMessage(this, s, a), s.finish();
  }
  toJson(n) {
    const e = this.getType(),
      t = e.runtime.json,
      a = t.makeWriteOptions(n);
    return t.writeMessage(this, a);
  }
  toJsonString(n) {
    const e = this.toJson(n);
    return JSON.stringify(e, null, n?.prettySpaces ?? 0);
  }
  toJSON() {
    return this.toJson({
      emitDefaultValues: !0
    });
  }
  getType() {
    return Object.getPrototypeOf(this).constructor;
  }
};
function makeMessageType(n, e, t, a) {
  const s = a?.localName ?? e.substring(e.lastIndexOf(".") + 1),
    r = {
      [s]: function (o) {
        n.util.initFields(this), n.util.initPartial(o, this);
      }
    }[s];
  return Object.setPrototypeOf(r.prototype, new Message()), Object.assign(r, {
    runtime: n,
    typeName: e,
    fields: n.util.newFieldList(t),
    fromBinary(o, i) {
      return new r().fromBinary(o, i);
    },
    fromJson(o, i) {
      return new r().fromJson(o, i);
    },
    fromJsonString(o, i) {
      return new r().fromJsonString(o, i);
    },
    equals(o, i) {
      return n.util.equals(r, o, i);
    }
  }), r;
}
function varint64read() {
  let n = 0,
    e = 0;
  for (let a = 0; a < 28; a += 7) {
    let s = this.buf[this.pos++];
    if (n |= (s & 127) << a, (s & 128) == 0) return this.assertBounds(), [n, e];
  }
  let t = this.buf[this.pos++];
  if (n |= (t & 15) << 28, e = (t & 112) >> 4, (t & 128) == 0) return this.assertBounds(), [n, e];
  for (let a = 3; a <= 31; a += 7) {
    let s = this.buf[this.pos++];
    if (e |= (s & 127) << a, (s & 128) == 0) return this.assertBounds(), [n, e];
  }
  throw new Error("invalid varint");
}
function varint64write(n, e, t) {
  for (let r = 0; r < 28; r = r + 7) {
    const o = n >>> r,
      i = !(!(o >>> 7) && e == 0),
      l = (i ? o | 128 : o) & 255;
    if (t.push(l), !i) return;
  }
  const a = n >>> 28 & 15 | (e & 7) << 4,
    s = e >> 3 != 0;
  if (t.push((s ? a | 128 : a) & 255), !!s) {
    for (let r = 3; r < 31; r = r + 7) {
      const o = e >>> r,
        i = !!(o >>> 7),
        l = (i ? o | 128 : o) & 255;
      if (t.push(l), !i) return;
    }
    t.push(e >>> 31 & 1);
  }
}
var TWO_PWR_32_DBL = 4294967296;
function int64FromString(n) {
  const e = n[0] === "-";
  e && (n = n.slice(1));
  const t = 1e6;
  let a = 0,
    s = 0;
  function r(o, i) {
    const l = Number(n.slice(o, i));
    s *= t, a = a * t + l, a >= TWO_PWR_32_DBL && (s = s + (a / TWO_PWR_32_DBL | 0), a = a % TWO_PWR_32_DBL);
  }
  return r(-24, -18), r(-18, -12), r(-12, -6), r(-6), e ? negate(a, s) : newBits(a, s);
}
function int64ToString(n, e) {
  let t = newBits(n, e);
  const a = t.hi & 2147483648;
  a && (t = negate(t.lo, t.hi));
  const s = uInt64ToString(t.lo, t.hi);
  return a ? "-" + s : s;
}
function uInt64ToString(n, e) {
  if ({
    lo: n,
    hi: e
  } = toUnsigned(n, e), e <= 2097151) return String(TWO_PWR_32_DBL * e + n);
  const t = n & 16777215,
    a = (n >>> 24 | e << 8) & 16777215,
    s = e >> 16 & 65535;
  let r = t + a * 6777216 + s * 6710656,
    o = a + s * 8147497,
    i = s * 2;
  const l = 1e7;
  return r >= l && (o += Math.floor(r / l), r %= l), o >= l && (i += Math.floor(o / l), o %= l), i.toString() + decimalFrom1e7WithLeadingZeros(o) + decimalFrom1e7WithLeadingZeros(r);
}
function toUnsigned(n, e) {
  return {
    lo: n >>> 0,
    hi: e >>> 0
  };
}
function newBits(n, e) {
  return {
    lo: n | 0,
    hi: e | 0
  };
}
function negate(n, e) {
  return e = ~e, n ? n = ~n + 1 : e += 1, newBits(n, e);
}
var decimalFrom1e7WithLeadingZeros = n => {
  const e = String(n);
  return "0000000".slice(e.length) + e;
};
function varint32write(n, e) {
  if (n >= 0) {
    for (; n > 127;) e.push(n & 127 | 128), n = n >>> 7;
    e.push(n);
  } else {
    for (let t = 0; t < 9; t++) e.push(n & 127 | 128), n = n >> 7;
    e.push(1);
  }
}
function varint32read() {
  let n = this.buf[this.pos++],
    e = n & 127;
  if ((n & 128) == 0) return this.assertBounds(), e;
  if (n = this.buf[this.pos++], e |= (n & 127) << 7, (n & 128) == 0) return this.assertBounds(), e;
  if (n = this.buf[this.pos++], e |= (n & 127) << 14, (n & 128) == 0) return this.assertBounds(), e;
  if (n = this.buf[this.pos++], e |= (n & 127) << 21, (n & 128) == 0) return this.assertBounds(), e;
  n = this.buf[this.pos++], e |= (n & 15) << 28;
  for (let t = 5; (n & 128) !== 0 && t < 10; t++) n = this.buf[this.pos++];
  if ((n & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), e >>> 0;
}
function makeInt64Support() {
  const n = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof n.getBigInt64 == "function" && typeof n.getBigUint64 == "function" && typeof n.setBigInt64 == "function" && typeof n.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const s = BigInt("-9223372036854775808"),
      r = BigInt("9223372036854775807"),
      o = BigInt("0"),
      i = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(l) {
        const c = typeof l == "bigint" ? l : BigInt(l);
        if (c > r || c < s) throw new Error(`int64 invalid: ${l}`);
        return c;
      },
      uParse(l) {
        const c = typeof l == "bigint" ? l : BigInt(l);
        if (c > i || c < o) throw new Error(`uint64 invalid: ${l}`);
        return c;
      },
      enc(l) {
        return n.setBigInt64(0, this.parse(l), !0), {
          lo: n.getInt32(0, !0),
          hi: n.getInt32(4, !0)
        };
      },
      uEnc(l) {
        return n.setBigInt64(0, this.uParse(l), !0), {
          lo: n.getInt32(0, !0),
          hi: n.getInt32(4, !0)
        };
      },
      dec(l, c) {
        return n.setInt32(0, l, !0), n.setInt32(4, c, !0), n.getBigInt64(0, !0);
      },
      uDec(l, c) {
        return n.setInt32(0, l, !0), n.setInt32(4, c, !0), n.getBigUint64(0, !0);
      }
    };
  }
  const t = s => assert2(/^-?[0-9]+$/.test(s), `int64 invalid: ${s}`),
    a = s => assert2(/^[0-9]+$/.test(s), `uint64 invalid: ${s}`);
  return {
    zero: "0",
    supported: !1,
    parse(s) {
      return typeof s != "string" && (s = s.toString()), t(s), s;
    },
    uParse(s) {
      return typeof s != "string" && (s = s.toString()), a(s), s;
    },
    enc(s) {
      return typeof s != "string" && (s = s.toString()), t(s), int64FromString(s);
    },
    uEnc(s) {
      return typeof s != "string" && (s = s.toString()), a(s), int64FromString(s);
    },
    dec(s, r) {
      return int64ToString(s, r);
    },
    uDec(s, r) {
      return uInt64ToString(s, r);
    }
  };
}
var protoInt64 = makeInt64Support(),
  ScalarType = (n => (n[n.DOUBLE = 1] = "DOUBLE", n[n.FLOAT = 2] = "FLOAT", n[n.INT64 = 3] = "INT64", n[n.UINT64 = 4] = "UINT64", n[n.INT32 = 5] = "INT32", n[n.FIXED64 = 6] = "FIXED64", n[n.FIXED32 = 7] = "FIXED32", n[n.BOOL = 8] = "BOOL", n[n.STRING = 9] = "STRING", n[n.BYTES = 12] = "BYTES", n[n.UINT32 = 13] = "UINT32", n[n.SFIXED32 = 15] = "SFIXED32", n[n.SFIXED64 = 16] = "SFIXED64", n[n.SINT32 = 17] = "SINT32", n[n.SINT64 = 18] = "SINT64", n))(ScalarType || {}),
  LongType = (n => (n[n.BIGINT = 0] = "BIGINT", n[n.STRING = 1] = "STRING", n))(LongType || {});
function scalarEquals(n, e, t) {
  if (e === t) return !0;
  if (n == ScalarType.BYTES) {
    if (!(e instanceof Uint8Array) || !(t instanceof Uint8Array) || e.length !== t.length) return !1;
    for (let a = 0; a < e.length; a++) if (e[a] !== t[a]) return !1;
    return !0;
  }
  switch (n) {
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return e == t;
  }
  return !1;
}
function scalarZeroValue(n, e) {
  switch (n) {
    case ScalarType.BOOL:
      return !1;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return e == 0 ? protoInt64.zero : "0";
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    case ScalarType.STRING:
      return "";
    default:
      return 0;
  }
}
function isScalarZeroValue(n, e) {
  switch (n) {
    case ScalarType.BOOL:
      return e === !1;
    case ScalarType.STRING:
      return e === "";
    case ScalarType.BYTES:
      return e instanceof Uint8Array && !e.byteLength;
    default:
      return e == 0;
  }
}
function makeExtension(n, e, t, a) {
  let s;
  return {
    typeName: e,
    extendee: t,
    get field() {
      if (!s) {
        const r = typeof a == "function" ? a() : a;
        r.name = e.split(".").pop(), r.jsonName = `[${e}]`, s = n.util.newFieldList([r]).list()[0];
      }
      return s;
    },
    runtime: n
  };
}
function createExtensionContainer(n) {
  const e = n.field.localName,
    t = Object.create(null);
  return t[e] = initExtensionField(n), [t, () => t[e]];
}
function initExtensionField(n) {
  const e = n.field;
  if (e.repeated) return [];
  if (e.default !== void 0) return e.default;
  switch (e.kind) {
    case "enum":
      return e.T.values[0].no;
    case "scalar":
      return scalarZeroValue(e.T, e.L);
    case "message":
      const t = e.T,
        a = new t();
      return t.fieldWrapper ? t.fieldWrapper.unwrapField(a) : a;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function filterUnknownFields(n, e) {
  if (!e.repeated && (e.kind == "enum" || e.kind == "scalar")) {
    for (let t = n.length - 1; t >= 0; --t) if (n[t].no == e.no) return [n[t]];
    return [];
  }
  return n.filter(t => t.no === e.no);
}
var encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
  decTable = [];
for (let n = 0; n < encTable.length; n++) decTable[encTable[n].charCodeAt(0)] = n;
decTable[45] = encTable.indexOf("+"), decTable[95] = encTable.indexOf("/");
var protoBase64 = {
  dec(n) {
    let e = n.length * 3 / 4;
    n[n.length - 2] == "=" ? e -= 2 : n[n.length - 1] == "=" && (e -= 1);
    let t = new Uint8Array(e),
      a = 0,
      s = 0,
      r,
      o = 0;
    for (let i = 0; i < n.length; i++) {
      if (r = decTable[n.charCodeAt(i)], r === void 0) switch (n[i]) {
        case "=":
          s = 0;
        case `
`:
        case "\r":
        case "	":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string.");
      }
      switch (s) {
        case 0:
          o = r, s = 1;
          break;
        case 1:
          t[a++] = o << 2 | (r & 48) >> 4, o = r, s = 2;
          break;
        case 2:
          t[a++] = (o & 15) << 4 | (r & 60) >> 2, o = r, s = 3;
          break;
        case 3:
          t[a++] = (o & 3) << 6 | r, s = 0;
          break;
      }
    }
    if (s == 1) throw Error("invalid base64 string.");
    return t.subarray(0, a);
  },
  enc(n) {
    let e = "",
      t = 0,
      a,
      s = 0;
    for (let r = 0; r < n.length; r++) switch (a = n[r], t) {
      case 0:
        e += encTable[a >> 2], s = (a & 3) << 4, t = 1;
        break;
      case 1:
        e += encTable[s | a >> 4], s = (a & 15) << 2, t = 2;
        break;
      case 2:
        e += encTable[s | a >> 6], e += encTable[a & 63], t = 0;
        break;
    }
    return t && (e += encTable[s], e += "=", t == 1 && (e += "=")), e;
  }
};
function getExtension(n, e, t) {
  assertExtendee(e, n);
  const a = e.runtime.bin.makeReadOptions(t),
    s = filterUnknownFields(n.getType().runtime.bin.listUnknownFields(n), e.field),
    [r, o] = createExtensionContainer(e);
  for (const i of s) e.runtime.bin.readField(r, a.readerFactory(i.data), e.field, i.wireType, a);
  return o();
}
function setExtension(n, e, t, a) {
  assertExtendee(e, n);
  const s = e.runtime.bin.makeReadOptions(a),
    r = e.runtime.bin.makeWriteOptions(a);
  if (hasExtension(n, e)) {
    const c = n.getType().runtime.bin.listUnknownFields(n).filter(u => u.no != e.field.no);
    n.getType().runtime.bin.discardUnknownFields(n);
    for (const u of c) n.getType().runtime.bin.onUnknownField(n, u.no, u.wireType, u.data);
  }
  const o = r.writerFactory();
  let i = e.field;
  !i.opt && !i.repeated && (i.kind == "enum" || i.kind == "scalar") && (i = {
    ...e.field,
    opt: !0
  }), e.runtime.bin.writeField(i, t, o, r);
  const l = s.readerFactory(o.finish());
  for (; l.pos < l.len;) {
    const [c, u] = l.tag(),
      m = l.skip(u, c);
    n.getType().runtime.bin.onUnknownField(n, c, u, m);
  }
}
function hasExtension(n, e) {
  const t = n.getType();
  return e.extendee.typeName === t.typeName && !!t.runtime.bin.listUnknownFields(n).find(a => a.no == e.field.no);
}
function assertExtendee(n, e) {
  assert2(n.extendee.typeName == e.getType().typeName, `extension ${n.typeName} can only be applied to message ${n.extendee.typeName}`);
}
function isFieldSet(n, e) {
  const t = n.localName;
  if (n.repeated) return e[t].length > 0;
  if (n.oneof) return e[n.oneof.localName].case === t;
  switch (n.kind) {
    case "enum":
    case "scalar":
      return n.opt || n.req ? e[t] !== void 0 : n.kind == "enum" ? e[t] !== n.T.values[0].no : !isScalarZeroValue(n.T, e[t]);
    case "message":
      return e[t] !== void 0;
    case "map":
      return Object.keys(e[t]).length > 0;
  }
}
function clearField(n, e) {
  const t = n.localName,
    a = !n.opt && !n.req;
  if (n.repeated) e[t] = [];else if (n.oneof) e[n.oneof.localName] = {
    case: void 0
  };else switch (n.kind) {
    case "map":
      e[t] = {};
      break;
    case "enum":
      e[t] = a ? n.T.values[0].no : void 0;
      break;
    case "scalar":
      e[t] = a ? scalarZeroValue(n.T, n.L) : void 0;
      break;
    case "message":
      e[t] = void 0;
      break;
  }
}
function isMessage(n, e) {
  if (n === null || typeof n != "object" || !Object.getOwnPropertyNames(Message.prototype).every(a => a in n && typeof n[a] == "function")) return !1;
  const t = n.getType();
  return t === null || typeof t != "function" || !("typeName" in t) || typeof t.typeName != "string" ? !1 : e === void 0 ? !0 : t.typeName == e.typeName;
}
function wrapField(n, e) {
  const t = isMessage(e);
  return !t && !n.fieldWrapper ? new n(e) : t || !n.fieldWrapper ? e : n.fieldWrapper.wrapField(e);
}
var wktWrapperToScalarType = {
    "google.protobuf.DoubleValue": ScalarType.DOUBLE,
    "google.protobuf.FloatValue": ScalarType.FLOAT,
    "google.protobuf.Int64Value": ScalarType.INT64,
    "google.protobuf.UInt64Value": ScalarType.UINT64,
    "google.protobuf.Int32Value": ScalarType.INT32,
    "google.protobuf.UInt32Value": ScalarType.UINT32,
    "google.protobuf.BoolValue": ScalarType.BOOL,
    "google.protobuf.StringValue": ScalarType.STRING,
    "google.protobuf.BytesValue": ScalarType.BYTES
  },
  jsonReadDefaults = {
    ignoreUnknownFields: !1
  },
  jsonWriteDefaults = {
    emitDefaultValues: !1,
    enumAsInteger: !1,
    useProtoFieldName: !1,
    prettySpaces: 0
  };
function makeReadOptions(n) {
  return n ? {
    ...jsonReadDefaults,
    ...n
  } : jsonReadDefaults;
}
function makeWriteOptions(n) {
  return n ? {
    ...jsonWriteDefaults,
    ...n
  } : jsonWriteDefaults;
}
var tokenNull = Symbol(),
  tokenIgnoredUnknownEnum = Symbol();