var pi = class {
    constructor(e, t, i, r) {
      this.type = e, this.id = t, this.ack = i, this.data = r, this.writtenTime = 0;
    }
    get size() {
      return this.data.byteLength;
    }
  },
  Y1 = class extends $ {
    constructor(e) {
      super(), this._onMessage = this._register(new D()), this.onMessage = this._onMessage.event, this._state = {
        readHead: !0,
        readLen: 13,
        messageType: 0,
        id: 0,
        ack: 0
      }, this._socket = e, this._isDisposed = !1, this._incomingData = new Ab(), this._register(this._socket.onData(t => this.acceptChunk(t))), this.lastReadTime = Date.now();
    }
    acceptChunk(e) {
      if (!(!e || e.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) {
        const t = this._incomingData.read(this._state.readLen);
        if (this._state.readHead) this._state.readHead = !1, this._state.readLen = t.readUInt32BE(9), this._state.messageType = t.readUInt8(0), this._state.id = t.readUInt32BE(1), this._state.ack = t.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
          messageType: X1(this._state.messageType),
          id: this._state.id,
          ack: this._state.ack,
          messageSize: this._state.readLen
        });else {
          const i = this._state.messageType,
            r = this._state.id,
            s = this._state.ack;
          if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", t), this._onMessage.fire(new pi(i, r, s, t)), this._isDisposed) break;
        }
      }
    }
    readEntireBuffer() {
      return this._incomingData.read(this._incomingData.byteLength);
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
  },
  J1 = class {
    constructor(e) {
      this._writeNowTimeout = null, this._isDisposed = !1, this._isPaused = !1, this._socket = e, this._data = [], this._totalLength = 0, this.lastWriteTime = 0;
    }
    dispose() {
      try {
        this.flush();
      } catch {}
      this._isDisposed = !0;
    }
    drain() {
      return this.flush(), this._socket.drain();
    }
    flush() {
      this._writeNow();
    }
    pause() {
      this._isPaused = !0;
    }
    resume() {
      this._isPaused = !1, this._scheduleWriting();
    }
    write(e) {
      if (this._isDisposed) return;
      e.writtenTime = Date.now(), this.lastWriteTime = Date.now();
      const t = F.alloc(13);
      t.writeUInt8(e.type, 0), t.writeUInt32BE(e.id, 1), t.writeUInt32BE(e.ack, 5), t.writeUInt32BE(e.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
        messageType: X1(e.type),
        id: e.id,
        ack: e.ack,
        messageSize: e.data.byteLength
      }), this._socket.traceSocketEvent("protocolMessageWrite", e.data), this._writeSoon(t, e.data);
    }
    _bufferAdd(e, t) {
      const i = this._totalLength === 0;
      return this._data.push(e, t), this._totalLength += e.byteLength + t.byteLength, i;
    }
    _bufferTake() {
      const e = F.concat(this._data, this._totalLength);
      return this._data.length = 0, this._totalLength = 0, e;
    }
    _writeSoon(e, t) {
      this._bufferAdd(e, t) && this._scheduleWriting();
    }
    _scheduleWriting() {
      this._writeNowTimeout || (this._writeNowTimeout = setTimeout(() => {
        this._writeNowTimeout = null, this._writeNow();
      }));
    }
    _writeNow() {
      if (this._totalLength === 0 || this._isPaused) return;
      const e = this._bufferTake();
      this._socket.traceSocketEvent("protocolWrite", {
        byteLength: e.byteLength
      }), this._socket.write(e);
    }
  },
  vn = class {
    constructor() {
      this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new D({
        onWillAddFirstListener: () => {
          this._hasListeners = !0, queueMicrotask(() => this._deliverMessages());
        },
        onDidRemoveLastListener: () => {
          this._hasListeners = !1;
        }
      }), this.event = this._emitter.event;
    }
    _deliverMessages() {
      if (!this._isDeliveringMessages) {
        for (this._isDeliveringMessages = !0; this._hasListeners && this._bufferedMessages.length > 0;) this._emitter.fire(this._bufferedMessages.shift());
        this._isDeliveringMessages = !1;
      }
    }
    fire(e) {
      this._hasListeners ? this._bufferedMessages.length > 0 ? this._bufferedMessages.push(e) : this._emitter.fire(e) : this._bufferedMessages.push(e);
    }
    flushBuffer() {
      this._bufferedMessages = [];
    }
  },
  Db = class {
    constructor(e) {
      this.data = e, this.next = null;
    }
  },
  Cb = class {
    constructor() {
      this._first = null, this._last = null;
    }
    length() {
      let e = 0,
        t = this._first;
      for (; t;) t = t.next, e++;
      return e;
    }
    peek() {
      return this._first ? this._first.data : null;
    }
    toArray() {
      const e = [];
      let t = 0,
        i = this._first;
      for (; i;) e[t++] = i.data, i = i.next;
      return e;
    }
    pop() {
      if (this._first) {
        if (this._first === this._last) {
          this._first = null, this._last = null;
          return;
        }
        this._first = this._first.next;
      }
    }
    push(e) {
      const t = new Db(e);
      if (!this._first) {
        this._first = t, this._last = t;
        return;
      }
      this._last.next = t, this._last = t;
    }
    clear() {
      this._first = null, this._last = null;
    }
  },
  ku = class vi {
    static getInstance() {
      return vi._INSTANCE || (vi._INSTANCE = new vi()), vi._INSTANCE;
    }
    constructor() {
      this.lastRuns = [];
      const t = Date.now();
      for (let i = 0; i < vi._HISTORY_LENGTH; i++) this.lastRuns[i] = t - 1e3 * i;
      setInterval(() => {
        for (let i = vi._HISTORY_LENGTH; i >= 1; i--) this.lastRuns[i] = this.lastRuns[i - 1];
        this.lastRuns[0] = Date.now();
      }, 1e3);
    }
    load() {
      const t = Date.now(),
        i = (1 + vi._HISTORY_LENGTH) * 1e3;
      let r = 0;
      for (let s = 0; s < vi._HISTORY_LENGTH; s++) t - this.lastRuns[s] <= i && r++;
      return 1 - r / vi._HISTORY_LENGTH;
    }
    hasHighLoad() {
      return this.load() >= .5;
    }
  };
ku._HISTORY_LENGTH = 10, ku._INSTANCE = null;
var Lb = ku,
  Ob = class {
    constructor(e) {
      this._isSuspended = !1, this._onControlMessage = new vn(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new vn(), this.onMessage = this._onMessage.event, this._onDidDispose = new vn(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new vn(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new vn(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = e.loadEstimator ?? Lb.getInstance(), this._shouldSendKeepAlive = e.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new Cb(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new ge(), this._socket = e.socket, this._socketWriter = this._socketDisposables.add(new J1(this._socket)), this._socketReader = this._socketDisposables.add(new Y1(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(t => this._receiveMessage(t))), this._socketDisposables.add(this._socket.onClose(t => this._onSocketClose.fire(t))), e.initialChunk && this._socketReader.acceptChunk(e.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
    }
    get unacknowledgedCount() {
      return this._outgoingMsgId - this._outgoingAckId;
    }
    _startKeepAlive() {
      !this._shouldSendKeepAlive || this._keepAliveInterval || (this._keepAliveInterval = setInterval(() => {
        this._sendKeepAlive();
      }, 5e3));
    }
    _stopKeepAlive() {
      this._keepAliveInterval && (clearInterval(this._keepAliveInterval), this._keepAliveInterval = null);
    }
    dispose() {
      this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._stopKeepAlive(), this._socketDisposables.dispose(), this._outgoingUnackMsg.clear();
    }
    suspend() {
      this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new ge(), this._socket.dispose());
    }
    drain() {
      return this._socketWriter.drain();
    }
    sendDisconnect() {
      if (!this._didSendDisconnect) {
        this._didSendDisconnect = !0;
        const e = new pi(5, 0, 0, Qi());
        this._socketWriter.write(e), this._socketWriter.flush();
      }
    }
    sendPause() {
      const e = new pi(7, 0, 0, Qi());
      this._socketWriter.write(e);
    }
    sendResume() {
      const e = new pi(8, 0, 0, Qi());
      this._socketWriter.write(e);
    }
    pauseSocketWriting() {
      this._socketWriter.pause();
    }
    getSocket() {
      return this._socket;
    }
    get isSuspended() {
      return this._isSuspended;
    }
    getOutgoingQueueStats() {
      let e = 0;
      const t = this._outgoingUnackMsg.toArray();
      for (const i of t) e += i.data.byteLength;
      return {
        messageCount: t.length,
        byteSize: e
      };
    }
    getMillisSinceLastIncomingData() {
      return Date.now() - this._socketReader.lastReadTime;
    }
    beginAcceptReconnection(e, t) {
      this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new ge(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = e, this._socketWriter = this._socketDisposables.add(new J1(this._socket)), this._socketReader = this._socketDisposables.add(new Y1(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(i => this._receiveMessage(i))), this._socketDisposables.add(this._socket.onClose(i => this._onSocketClose.fire(i))), this._socketReader.acceptChunk(t);
    }
    endAcceptReconnection() {
      if (this._isSuspended) return;
      this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
      const e = new pi(3, 0, this._incomingAckId, Qi());
      this._socketWriter.write(e);
      const t = this._outgoingUnackMsg.toArray();
      for (let i = 0, r = t.length; i < r; i++) this._socketWriter.write(t[i]);
      this._recvAckCheck();
    }
    acceptDisconnect() {
      this._onDidDispose.fire();
    }
    _receiveMessage(e) {
      if (e.ack > this._outgoingAckId) {
        this._outgoingAckId = e.ack;
        do {
          const t = this._outgoingUnackMsg.peek();
          if (t && t.id <= e.ack) this._outgoingUnackMsg.pop();else break;
        } while (!0);
      }
      switch (e.type) {
        case 0:
          break;
        case 1:
          {
            if (e.id > this._incomingMsgId) if (e.id !== this._incomingMsgId + 1) {
              const t = Date.now();
              t - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = t, this._socketWriter.write(new pi(6, 0, 0, Qi())));
            } else this._incomingMsgId = e.id, this._incomingMsgLastTime = Date.now(), this._sendAckCheck(), this._onMessage.fire(e.data);
            break;
          }
        case 2:
          {
            this._onControlMessage.fire(e.data);
            break;
          }
        case 3:
          break;
        case 5:
          {
            this._onDidDispose.fire();
            break;
          }
        case 6:
          {
            const t = this._outgoingUnackMsg.toArray();
            for (let i = 0, r = t.length; i < r; i++) this._socketWriter.write(t[i]);
            this._recvAckCheck();
            break;
          }
        case 7:
          {
            this._socketWriter.pause();
            break;
          }
        case 8:
          {
            this._socketWriter.resume();
            break;
          }
        case 9:
          break;
      }
    }
    readEntireBuffer() {
      return this._socketReader.readEntireBuffer();
    }
    flush() {
      this._socketWriter.flush();
    }
    send(e) {
      const t = ++this._outgoingMsgId;
      this._incomingAckId = this._incomingMsgId;
      const i = new pi(1, t, this._incomingAckId, e);
      this._outgoingUnackMsg.push(i), this._isReconnecting || (this._socketWriter.write(i), this._recvAckCheck());
    }
    sendControl(e) {
      const t = new pi(2, 0, 0, e);
      this._socketWriter.write(t);
    }
    _sendAckCheck() {
      if (this._incomingMsgId <= this._incomingAckId || this._incomingAckTimeout) return;
      const e = Date.now() - this._incomingMsgLastTime;
      if (e >= 2e3) {
        this._sendAck();
        return;
      }
      this._incomingAckTimeout = setTimeout(() => {
        this._incomingAckTimeout = null, this._sendAckCheck();
      }, 2e3 - e + 5);
    }
    _recvAckCheck() {
      if (this._outgoingMsgId <= this._outgoingAckId || this._outgoingAckTimeout || this._isReconnecting) return;
      const e = this._outgoingUnackMsg.peek(),
        t = Date.now() - e.writtenTime,
        i = Date.now() - this._socketReader.lastReadTime,
        r = Date.now() - this._lastSocketTimeoutTime;
      if (t >= 2e4 && i >= 2e4 && r >= 2e4 && !this._loadEstimator.hasHighLoad()) {
        this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
          unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
          timeSinceOldestUnacknowledgedMsg: t,
          timeSinceLastReceivedSomeData: i
        });
        return;
      }
      const s = Math.max(2e4 - t, 2e4 - i, 2e4 - r, 500);
      this._outgoingAckTimeout = setTimeout(() => {
        this._outgoingAckTimeout = null, this._recvAckCheck();
      }, s);
    }
    _sendAck() {
      if (this._incomingMsgId <= this._incomingAckId) return;
      this._incomingAckId = this._incomingMsgId;
      const e = new pi(3, 0, this._incomingAckId, Qi());
      this._socketWriter.write(e);
    }
    _sendKeepAlive() {
      this._incomingAckId = this._incomingMsgId;
      const e = new pi(9, 0, this._incomingAckId, Qi());
      this._socketWriter.write(e);
    }
  },
  Nb = 3e4,
  Tu = class {
    constructor(e, t = "") {
      this._canWrite = !0, this.debugLabel = t, this.socket = e, this.traceSocketEvent("created", {
        type: "NodeSocket"
      }), this._errorListener = r => {
        if (this.traceSocketEvent("error", {
          code: r?.code,
          message: r?.message
        }), r) {
          if (r.code === "EPIPE") return;
          $e(r);
        }
      }, this.socket.on("error", this._errorListener);
      let i;
      this._closeListener = r => {
        this.traceSocketEvent("close", {
          hadError: r
        }), this._canWrite = !1, i && clearTimeout(i);
      }, this.socket.on("close", this._closeListener), this._endListener = () => {
        this.traceSocketEvent("nodeEndReceived"), this._canWrite = !1, i = setTimeout(() => e.destroy(), Nb);
      }, this.socket.on("end", this._endListener);
    }
    traceSocketEvent(e, t) {
      Pu.traceSocketEvent(this.socket, this.debugLabel, e, t);
    }
    dispose() {
      this.socket.off("error", this._errorListener), this.socket.off("close", this._closeListener), this.socket.off("end", this._endListener), this.socket.destroy();
    }
    onData(e) {
      const t = i => {
        this.traceSocketEvent("read", i), e(F.wrap(i));
      };
      return this.socket.on("data", t), {
        dispose: () => this.socket.off("data", t)
      };
    }
    onClose(e) {
      const t = i => {
        e({
          type: 0,
          hadError: i,
          error: void 0
        });
      };
      return this.socket.on("close", t), {
        dispose: () => this.socket.off("close", t)
      };
    }
    onEnd(e) {
      const t = () => {
        e();
      };
      return this.socket.on("end", t), {
        dispose: () => this.socket.off("end", t)
      };
    }
    write(e) {
      if (!(this.socket.destroyed || !this._canWrite)) try {
        this.traceSocketEvent("write", e), this.socket.write(e.buffer, t => {
          if (t) {
            if (t.code === "EPIPE") return;
            $e(t);
          }
        });
      } catch (t) {
        if (t.code === "EPIPE") return;
        $e(t);
      }
    }
    end() {
      this.traceSocketEvent("nodeEndSent"), this.socket.end();
    }
    drain() {
      return this.traceSocketEvent("nodeDrainBegin"), new Promise((e, t) => {
        if (this.socket.bufferSize === 0) {
          this.traceSocketEvent("nodeDrainEnd"), e();
          return;
        }
        const i = () => {
          this.socket.off("close", i), this.socket.off("end", i), this.socket.off("error", i), this.socket.off("timeout", i), this.socket.off("drain", i), this.traceSocketEvent("nodeDrainEnd"), e();
        };
        this.socket.on("close", i), this.socket.on("end", i), this.socket.on("error", i), this.socket.on("timeout", i), this.socket.on("drain", i);
      });
    }
  },
  Ok = process.env.XDG_RUNTIME_DIR,
  Nk = {
    [Ui.Linux]: 107,
    [Ui.Mac]: 103
  };
g(), g();
var Fk = K("remoteAuthorityResolverService"),
  aa = (e => (e.Unknown = "Unknown", e.NotAvailable = "NotAvailable", e.TemporarilyNotAvailable = "TemporarilyNotAvailable", e.NoResolverFound = "NoResolverFound", e.InvalidAuthority = "InvalidAuthority", e))(aa || {}),
  gi = class Sr extends Fi {
    static isNotAvailable(t) {
      return t instanceof Sr && t._code === "NotAvailable";
    }
    static isTemporarilyNotAvailable(t) {
      return t instanceof Sr && t._code === "TemporarilyNotAvailable";
    }
    static isNoResolverFound(t) {
      return t instanceof Sr && t._code === "NoResolverFound";
    }
    static isInvalidAuthority(t) {
      return t instanceof Sr && t._code === "InvalidAuthority";
    }
    static isHandled(t) {
      return t instanceof Sr && t.isHandled;
    }
    constructor(t, i = "Unknown", r) {
      super(t), this._message = t, this._code = i, this._detail = r, this.isHandled = i === "NotAvailable" && r === !0, Object.setPrototypeOf(this, Sr.prototype);
    }
  };
g();
var ca = K("remoteSocketFactoryService"),
  Au = "RemoteSocketFactoryMissing",
  Fb = class {
    constructor() {
      this.factories = {};
    }
    register(e, t) {
      return this.factories[e] ??= [], this.factories[e].push(t), pe(() => {
        const i = this.factories[e]?.indexOf(t);
        typeof i == "number" && i >= 0 && this.factories[e]?.splice(i, 1);
      });
    }
    getSocketFactory(e) {
      return (this.factories[e.type] || []).find(i => i.supports(e));
    }
    connect(e, t, i, r) {
      const s = this.getSocketFactory(e);
      if (!s) throw Object.assign(new Error(`No socket factory found for ${e}`), {
        code: Au
      });
      return s.connect(e, t, i, r);
    }
  };
g();
function Mb(e) {
  if (!e) return;
  const t = e.split("+");
  if (t.length < 2) return;
  const i = t[0];
  if (!i || i !== "background-composer") return;
  const r = t[1];
  if (r) return r;
}
g();
var Q1 = "CursorSocketTransient",
  Ub = 30 * 1e3,
  $b = 30 * 1e3,
  Wb = 5 * 1e3,
  Vb = 2,
  Bb = 45 * 1e3,
  Gb = 300 * 1e3;
function At(e) {
  if (e instanceof Error) return e.stack || e.message;
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function Du(e) {
  switch (e) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
var qb = "Unknown reconnection token (never seen)",
  Hb = "Unknown reconnection token (seen before)";
function Cu(e) {
  return e instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(e.message);
}
var zb = new Set(["ETIMEDOUT", "ENETUNREACH", "ENETDOWN", "EHOSTUNREACH", "ECONNREFUSED", "ECONNRESET", "ENOTFOUND", "EAI_AGAIN"]);
function Kb(e) {
  if (gi.isTemporarilyNotAvailable(e) || Cu(e) || ii(e)) return !0;
  const {
    code: t,
    _code: i
  } = e ?? {};
  return i === aa.TemporarilyNotAvailable || t === aa.TemporarilyNotAvailable || t === Au || t === Q1 || typeof t == "string" && zb.has(t);
}
function Z1(e) {
  const t = Nu(e);
  if (t?.startsWith("Unknown reconnection token (")) return t;
  const i = e?.message;
  if (typeof i == "string" && i.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (gi.isNotAvailable(e)) return "The workspace is unavailable";
  if (gi.isTemporarilyNotAvailable(e) || Cu(e)) return "The workspace is temporarily unavailable";
  if (gi.isNoResolverFound(e)) return "Cursor could not find a connection provider for this workspace";
  if (gi.isInvalidAuthority(e)) return "The workspace address is invalid";
  const r = e?.code;
  return r === "ETIMEDOUT" ? "The workspace did not respond in time" : r === "ENETUNREACH" ? "Cursor could not reach the workspace" : r === "ECONNREFUSED" ? "The workspace refused the connection" : r === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
var Lu = class {
  get didTimeout() {
    return this._state === "timedout";
  }
  constructor(e) {
    this._state = "pending", this._disposables = new ge(), {
      promise: this.promise,
      resolve: this._resolvePromise,
      reject: this._rejectPromise
    } = _c(), e.isCancellationRequested ? this._timeout() : this._disposables.add(e.onCancellationRequested(() => this._timeout()));
  }
  registerDisposable(e) {
    this._state === "pending" ? this._disposables.add(e) : e.dispose();
  }
  _timeout() {
    this._state === "pending" && (this._disposables.dispose(), this._state = "timedout", this._rejectPromise(this._createTimeoutError()));
  }
  _createTimeoutError() {
    const e = new Error("Time limit reached");
    return e.code = "ETIMEDOUT", e.syscall = "connect", e;
  }
  resolve(e) {
    this._state === "pending" && (this._disposables.dispose(), this._state = "resolved", this._resolvePromise(e));
  }
  reject(e) {
    this._state === "pending" && (this._disposables.dispose(), this._state = "rejected", this._rejectPromise(e));
  }
};
function jb(e, t) {
  const i = new Lu(t);
  return i.registerDisposable(e.onControlMessage(r => {
    const s = JSON.parse(r.toString()),
      n = h9(s);
    n ? i.reject(n) : i.resolve(s);
  })), i.promise;
}
async function Xb(e, t) {
  const i = new Mt(t),
    r = Lr(() => i.cancel(), 1e4);
  try {
    return await jb(e, i.token);
  } finally {
    r.dispose(), i.dispose();
  }
}
function Yb(e, t) {
  const i = t ? `${e}/reconnect` : e;
  return t && (Cl(`code/willCreateSocket/${i}`), Cl(`code/didCreateSocketOK/${i}`), Cl(`code/didCreateSocketError/${i}`)), Jr(`code/willCreateSocket/${i}`), {
    ok: () => Jr(`code/didCreateSocketOK/${i}`),
    error: () => Jr(`code/didCreateSocketError/${i}`)
  };
}
function Jb(e, t, i, r, s, n, o, a, c) {
  const l = new Lu(a),
    h = tc.create(!1);
  e.info(`Creating a socket (${o})...`);
  const d = Yb(n, c);
  return t.connect(i, r, s, o).then(f => {
    l.didTimeout ? (d.error(), e.info(`Creating a socket (${o}) finished after ${h.elapsed()} ms, but this is too late and has timed out already.`), f?.dispose()) : (d.ok(), e.info(`Creating a socket (${o}) was successful after ${h.elapsed()} ms.`), l.resolve(f));
  }, f => {
    d.error(), e.info(`Creating a socket (${o}) returned an error after ${h.elapsed()} ms.`), e.error(`[createSocket] ${At(f)}`), l.reject(f);
  }), l.promise;
}
function la(e, t) {
  const i = new Lu(t);
  return e.then(r => {
    i.didTimeout || i.resolve(r);
  }, r => {
    i.didTimeout || i.reject(r);
  }), i.promise;
}
async function Qb(e, t, i, r) {
  const s = nm(e, t);
  e.logService.trace(`${s} 1/6. invoking socketFactory.connect().`);
  let n;
  try {
    n = await Jb(e.logService, e.remoteSocketFactoryService, e.connectTo, If.getServerRootPath(), `reconnectionToken=${e.reconnectionToken}&reconnection=${e.reconnectionProtocol ? "true" : "false"}`, Du(t), `renderer-${Du(t)}-${e.reconnectionToken}`, r, !!e.reconnectionProtocol);
  } catch (h) {
    throw e.logService.error(`${s} socketFactory.connect() failed or timed out. Error: ${At(h)}`), h;
  }
  e.logService.trace(`${s} 2/6. socketFactory.connect() was successful.`);
  let o, a;
  e.reconnectionProtocol ? (e.reconnectionProtocol.beginAcceptReconnection(n, null), o = e.reconnectionProtocol, a = !1) : (o = new Ob({
    socket: n
  }), a = !0), e.logService.trace(`${s} 3/6. sending AuthRequest control message.`);
  const c = await la(e.signService.createNewMessage(wt()), r),
    l = {
      type: "auth",
      auth: e.connectionToken || "00000000000000000000",
      data: c.data
    };
  o.sendControl(F.fromString(JSON.stringify(l)));
  try {
    const h = await Xb(o, r);
    if (h.type !== "sign" || typeof h.data != "string") {
      const m = new Error("Unexpected handshake message");
      throw m.code = "VSCODE_CONNECTION_ERROR", m;
    }
    if (e.logService.trace(`${s} 4/6. received SignRequest control message.`), !(await la(e.signService.validate(c, h.signedData), r))) {
      const m = new Error("Refused to connect to unsupported server");
      throw m.code = "VSCODE_CONNECTION_ERROR", m;
    }
    const f = await la(e.signService.sign(h.data), r),
      p = {
        type: "connectionType",
        commit: e.commit,
        signedData: f,
        desiredConnectionType: t
      };
    return i && (p.args = i), e.logService.trace(`${s} 5/6. sending ConnectionTypeRequest control message.`), o.sendControl(F.fromString(JSON.stringify(p))), {
      protocol: o,
      ownsProtocol: a
    };
  } catch (h) {
    throw h && h.code === "ETIMEDOUT" && (e.logService.error(`${s} the handshake timed out. Error:`), e.logService.error(h)), h && h.code === "VSCODE_CONNECTION_ERROR" && (e.logService.error(`${s} received error control message when negotiating connection. Error:`), e.logService.error(h)), a && sm(o), h;
  }
}
async function Zb(e, t, i) {
  const r = Date.now(),
    s = nm(e, 3),
    {
      protocol: n
    } = await Qb(e, 3, t, i);
  return e.logService.trace(`${s} 6/6. handshake finished, connection is up and running after ${p9(r)}!`), n;
}
async function em(e, t, i, r = we.None) {
  const s = e.addressProvider.getAddress(),
    {
      connectTo: n,
      connectionToken: o
    } = r === we.None ? await s : await la(s, r);
  return {
    commit: e.commit,
    quality: e.quality,
    connectTo: n,
    connectionToken: o,
    reconnectionToken: t,
    reconnectionProtocol: i,
    remoteSocketFactoryService: e.remoteSocketFactoryService,
    signService: e.signService,
    logService: e.logService
  };
}
function Ou(e) {
  return gi.isNotAvailable(e);
}
function e9(e) {
  if (Ou(e)) return "authorityUnavailable";
  const t = Nu(e);
  return t === qb || t === Hb ? "serverStateLost" : "other";
}
var t9 = 8,
  i9 = t9,
  r9 = 180 * 1e3;
function tm(e) {
  return e.attempts >= i9 || e.elapsedMs >= r9;
}
var im = 3;
function s9(e, t) {
  if (e !== 1) return !1;
  const i = Nu(t);
  return i !== void 0 && i.startsWith("Unauthorized client refused");
}
async function n9(e, t, i) {
  const r = await em(e, wt(), null);
  return await Zb(r, {
    host: t,
    port: i
  }, we.None);
}
function o9(e) {
  return Ut(t => new Promise(i => {
    const r = setTimeout(() => {
      s?.dispose(), i();
    }, e * 1e3);
    let s;
    s = t.onCancellationRequested(() => {
      clearTimeout(r), s?.dispose(), i();
    });
  }));
}