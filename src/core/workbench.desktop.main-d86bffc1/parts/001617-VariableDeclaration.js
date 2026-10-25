var X3n,
  lZi,
  Udh,
  Pbe,
  uZi,
  dZi,
  $dh,
  Hdh,
  I0t,
  Wdh,
  Gdh,
  hZi,
  jdh,
  Vdh,
  pZi = W({
    "ipc.net.js"() {
      "use strict";

      I(), Fo(), Ct(), we(), NR(), (e => {
        e.enableDiagnostics = !1, e.records = [];
        const t = new WeakMap();
        let n = 0;
        function i(s, o) {
          if (!t.has(s)) {
            const a = String(++n);
            t.set(s, a);
          }
          return t.get(s);
        }
        function r(s, o, a, c) {
          if (!e.enableDiagnostics) return;
          const l = i(s, o);
          if (c instanceof Ai || c instanceof Uint8Array || c instanceof ArrayBuffer || ArrayBuffer.isView(c)) {
            const u = Ai.alloc(c.byteLength);
            u.set(c), e.records.push({
              timestamp: Date.now(),
              id: l,
              label: o,
              type: a,
              buff: u
            });
          } else e.records.push({
            timestamp: Date.now(),
            id: l,
            label: o,
            type: a,
            data: c
          });
        }
        e.traceSocketEvent = r;
      })(X3n || (X3n = {})), lZi = null, Udh = class {
        get byteLength() {
          return this._totalLength;
        }
        constructor() {
          this._chunks = [], this._totalLength = 0;
        }
        acceptChunk(e) {
          this._chunks.push(e), this._totalLength += e.byteLength;
        }
        read(e) {
          return this._read(e, !0);
        }
        peek(e) {
          return this._read(e, !1);
        }
        _read(e, t) {
          if (e === 0) return Tnt();
          if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
          if (this._chunks[0].byteLength === e) {
            const s = this._chunks[0];
            return t && (this._chunks.shift(), this._totalLength -= e), s;
          }
          if (this._chunks[0].byteLength > e) {
            const s = this._chunks[0].slice(0, e);
            return t && (this._chunks[0] = this._chunks[0].slice(e), this._totalLength -= e), s;
          }
          const n = Ai.alloc(e);
          let i = 0,
            r = 0;
          for (; e > 0;) {
            const s = this._chunks[r];
            if (s.byteLength > e) {
              const o = s.slice(0, e);
              n.set(o, i), i += e, t && (this._chunks[r] = s.slice(e), this._totalLength -= e), e -= e;
            } else n.set(s, i), i += s.byteLength, t ? (this._chunks.shift(), this._totalLength -= s.byteLength) : r++, e -= s.byteLength;
          }
          return n;
        }
      }, Pbe = class {
        constructor(e, t, n, i) {
          this.type = e, this.id = t, this.ack = n, this.data = i, this.writtenTime = 0;
        }
        get size() {
          return this.data.byteLength;
        }
      }, uZi = class extends Ee {
        constructor(e) {
          super(), this._onMessage = this._register(new be()), this.onMessage = this._onMessage.event, this._state = {
            readHead: !0,
            readLen: 13,
            messageType: 0,
            id: 0,
            ack: 0
          }, this._socket = e, this._isDisposed = !1, this._incomingData = new Udh(), this._register(this._socket.onData(t => this.acceptChunk(t))), this.lastReadTime = Date.now();
        }
        acceptChunk(e) {
          if (!(!e || e.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) {
            const t = this._incomingData.read(this._state.readLen);
            if (this._state.readHead) this._state.readHead = !1, this._state.readLen = t.readUInt32BE(9), this._state.messageType = t.readUInt8(0), this._state.id = t.readUInt32BE(1), this._state.ack = t.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
              messageType: Bdh(this._state.messageType),
              id: this._state.id,
              ack: this._state.ack,
              messageSize: this._state.readLen
            });else {
              const n = this._state.messageType,
                i = this._state.id,
                r = this._state.ack;
              if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", t), this._onMessage.fire(new Pbe(n, i, r, t)), this._isDisposed) break;
            }
          }
        }
        readEntireBuffer() {
          return this._incomingData.read(this._incomingData.byteLength);
        }
        dispose() {
          this._isDisposed = !0, super.dispose();
        }
      }, dZi = class {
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
          const t = Ai.alloc(13);
          t.writeUInt8(e.type, 0), t.writeUInt32BE(e.id, 1), t.writeUInt32BE(e.ack, 5), t.writeUInt32BE(e.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
            messageType: Bdh(e.type),
            id: e.id,
            ack: e.ack,
            messageSize: e.data.byteLength
          }), this._socket.traceSocketEvent("protocolMessageWrite", e.data), this._writeSoon(t, e.data);
        }
        _bufferAdd(e, t) {
          const n = this._totalLength === 0;
          return this._data.push(e, t), this._totalLength += e.byteLength + t.byteLength, n;
        }
        _bufferTake() {
          const e = Ai.concat(this._data, this._totalLength);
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
      }, $dh = class extends Ee {
        constructor(e) {
          super(), this._onMessage = this._register(new be()), this.onMessage = this._onMessage.event, this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event, this._socket = e, this._socketWriter = this._register(new dZi(this._socket)), this._socketReader = this._register(new uZi(this._socket)), this._register(this._socketReader.onMessage(t => {
            t.type === 1 && this._onMessage.fire(t.data);
          })), this._register(this._socket.onClose(() => this._onDidDispose.fire()));
        }
        drain() {
          return this._socketWriter.drain();
        }
        getSocket() {
          return this._socket;
        }
        sendDisconnect() {}
        send(e) {
          this._socketWriter.write(new Pbe(1, 0, 0, e));
        }
      }, Hdh = class eZm extends cZi {
        constructor(t, n, i = null) {
          super(t, n, i), this.protocol = t;
        }
        static fromSocket(t, n) {
          return new eZm(new $dh(t), n);
        }
        get onDidDispose() {
          return this.protocol.onDidDispose;
        }
        dispose() {
          super.dispose();
          const t = this.protocol.getSocket();
          this.protocol.sendDisconnect(), this.protocol.dispose(), t.end();
        }
      }, I0t = class {
        constructor() {
          this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new be({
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
      }, Wdh = class {
        constructor(e) {
          this.data = e, this.next = null;
        }
      }, Gdh = class {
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
            n = this._first;
          for (; n;) e[t++] = n.data, n = n.next;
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
          const t = new Wdh(e);
          if (!this._first) {
            this._first = t, this._last = t;
            return;
          }
          this._last.next = t, this._last = t;
        }
        clear() {
          this._first = null, this._last = null;
        }
      }, hZi = class _3e {
        static getInstance() {
          return _3e._INSTANCE || (_3e._INSTANCE = new _3e()), _3e._INSTANCE;
        }
        constructor() {
          this.lastRuns = [];
          const t = Date.now();
          for (let n = 0; n < _3e._HISTORY_LENGTH; n++) this.lastRuns[n] = t - 1e3 * n;
          setInterval(() => {
            for (let n = _3e._HISTORY_LENGTH; n >= 1; n--) this.lastRuns[n] = this.lastRuns[n - 1];
            this.lastRuns[0] = Date.now();
          }, 1e3);
        }
        load() {
          const t = Date.now(),
            n = (1 + _3e._HISTORY_LENGTH) * 1e3;
          let i = 0;
          for (let r = 0; r < _3e._HISTORY_LENGTH; r++) t - this.lastRuns[r] <= n && i++;
          return 1 - i / _3e._HISTORY_LENGTH;
        }
        hasHighLoad() {
          return this.load() >= .5;
        }
      }, hZi._HISTORY_LENGTH = 10, hZi._INSTANCE = null, jdh = hZi, Vdh = class {
        constructor(e) {
          this._isSuspended = !1, this._onControlMessage = new I0t(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new I0t(), this.onMessage = this._onMessage.event, this._onDidDispose = new I0t(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new I0t(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new I0t(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = e.loadEstimator ?? jdh.getInstance(), this._shouldSendKeepAlive = e.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new Gdh(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new We(), this._socket = e.socket, this._socketWriter = this._socketDisposables.add(new dZi(this._socket)), this._socketReader = this._socketDisposables.add(new uZi(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(t => this._receiveMessage(t))), this._socketDisposables.add(this._socket.onClose(t => this._onSocketClose.fire(t))), e.initialChunk && this._socketReader.acceptChunk(e.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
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
          this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new We(), this._socket.dispose());
        }
        drain() {
          return this._socketWriter.drain();
        }
        sendDisconnect() {
          if (!this._didSendDisconnect) {
            this._didSendDisconnect = !0;
            const e = new Pbe(5, 0, 0, Tnt());
            this._socketWriter.write(e), this._socketWriter.flush();
          }
        }
        sendPause() {
          const e = new Pbe(7, 0, 0, Tnt());
          this._socketWriter.write(e);
        }
        sendResume() {
          const e = new Pbe(8, 0, 0, Tnt());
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
          for (const n of t) e += n.data.byteLength;
          return {
            messageCount: t.length,
            byteSize: e
          };
        }
        getMillisSinceLastIncomingData() {
          return Date.now() - this._socketReader.lastReadTime;
        }
        beginAcceptReconnection(e, t) {
          this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new We(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = e, this._socketWriter = this._socketDisposables.add(new dZi(this._socket)), this._socketReader = this._socketDisposables.add(new uZi(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(n => this._receiveMessage(n))), this._socketDisposables.add(this._socket.onClose(n => this._onSocketClose.fire(n))), this._socketReader.acceptChunk(t);
        }
        endAcceptReconnection() {
          if (this._isSuspended) return;
          this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
          const e = new Pbe(3, 0, this._incomingAckId, Tnt());
          this._socketWriter.write(e);
          const t = this._outgoingUnackMsg.toArray();
          for (let n = 0, i = t.length; n < i; n++) this._socketWriter.write(t[n]);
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
                  t - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = t, this._socketWriter.write(new Pbe(6, 0, 0, Tnt())));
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
                for (let n = 0, i = t.length; n < i; n++) this._socketWriter.write(t[n]);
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
          const n = new Pbe(1, t, this._incomingAckId, e);
          this._outgoingUnackMsg.push(n), this._isReconnecting || (this._socketWriter.write(n), this._recvAckCheck());
        }
        sendControl(e) {
          const t = new Pbe(2, 0, 0, e);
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
            n = Date.now() - this._socketReader.lastReadTime,
            i = Date.now() - this._lastSocketTimeoutTime;
          if (t >= 2e4 && n >= 2e4 && i >= 2e4 && !this._loadEstimator.hasHighLoad()) {
            this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
              unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
              timeSinceOldestUnacknowledgedMsg: t,
              timeSinceLastReceivedSomeData: n
            });
            return;
          }
          const r = Math.max(2e4 - t, 2e4 - n, 2e4 - i, 500);
          this._outgoingAckTimeout = setTimeout(() => {
            this._outgoingAckTimeout = null, this._recvAckCheck();
          }, r);
        }
        _sendAck() {
          if (this._incomingMsgId <= this._incomingAckId) return;
          this._incomingAckId = this._incomingMsgId;
          const e = new Pbe(3, 0, this._incomingAckId, Tnt());
          this._socketWriter.write(e);
        }
        _sendKeepAlive() {
          this._incomingAckId = this._incomingMsgId;
          const e = new Pbe(9, 0, this._incomingAckId, Tnt());
          this._socketWriter.write(e);
        }
      };
    }
  });
function Ent(e) {
  const t = e.indexOf("+");
  return t === -1 ? e : e.substring(0, t);
}
var F2,
  qdh,
  zdh,
  Whe,
  TF,
  OR = W({
    "remoteAuthorityResolver.js"() {
      "use strict";

      I(), ii(), nt(), F2 = vn("remoteAuthorityResolverService"), qdh = class {
        constructor(e) {
          this.id = e, this.type = 1;
        }
        toString() {
          return `Managed(${this.id})`;
        }
      }, zdh = class {
        constructor(e, t) {
          this.host = e, this.port = t, this.type = 0;
        }
        toString() {
          return `WebSocket(${this.host}:${this.port})`;
        }
      }, Whe = (e => (e.Unknown = "Unknown", e.NotAvailable = "NotAvailable", e.TemporarilyNotAvailable = "TemporarilyNotAvailable", e.NoResolverFound = "NoResolverFound", e.InvalidAuthority = "InvalidAuthority", e))(Whe || {}), TF = class QDt extends $T {
        static isNotAvailable(t) {
          return t instanceof QDt && t._code === "NotAvailable";
        }
        static isTemporarilyNotAvailable(t) {
          return t instanceof QDt && t._code === "TemporarilyNotAvailable";
        }
        static isNoResolverFound(t) {
          return t instanceof QDt && t._code === "NoResolverFound";
        }
        static isInvalidAuthority(t) {
          return t instanceof QDt && t._code === "InvalidAuthority";
        }
        static isHandled(t) {
          return t instanceof QDt && t.isHandled;
        }
        constructor(t, n = "Unknown", i) {
          super(t), this._message = t, this._code = n, this._detail = i, this.isHandled = n === "NotAvailable" && i === !0, Object.setPrototypeOf(this, QDt.prototype);
        }
      };
    }
  }),
  VVt,
  mZi,
  Kdh,
  qVt = W({
    "remoteSocketFactoryService.js"() {
      "use strict";

      I(), we(), nt(), VVt = vn("remoteSocketFactoryService"), mZi = "RemoteSocketFactoryMissing", Kdh = class {
        constructor() {
          this.factories = {};
        }
        register(e, t) {
          return this.factories[e] ??= [], this.factories[e].push(t), en(() => {
            const n = this.factories[e]?.indexOf(t);
            typeof n == "number" && n >= 0 && this.factories[e]?.splice(n, 1);
          });
        }
        getSocketFactory(e) {
          return (this.factories[e.type] || []).find(n => n.supports(e));
        }
        connect(e, t, n, i) {
          const r = this.getSocketFactory(e);
          if (!r) throw Object.assign(new Error(`No socket factory found for ${e}`), {
            code: mZi
          });
          return r.connect(e, t, n, i);
        }
      };
    }
  }),
  zyo,
  Hs_ = W({
    "cursorSocketCloseError.js"() {
      "use strict";

      I(), zyo = "CursorSocketTransient";
    }
  });
function Kq(e) {
  if (e instanceof Error) return e.stack || e.message;
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function Kyo(e) {
  switch (e) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
function gZi(e) {
  return e instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(e.message);
}
function Ws_(e) {
  if (TF.isTemporarilyNotAvailable(e) || gZi(e) || Ia(e)) return !0;
  const {
    code: t,
    _code: n
  } = e ?? {};
  return n === Whe.TemporarilyNotAvailable || t === Whe.TemporarilyNotAvailable || t === mZi || t === zyo || typeof t == "string" && dhh.has(t);
}
function Yyo(e) {
  const t = Qyo(e);
  if (t?.startsWith("Unknown reconnection token (")) return t;
  const n = e?.message;
  if (typeof n == "string" && n.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (TF.isNotAvailable(e)) return "The workspace is unavailable";
  if (TF.isTemporarilyNotAvailable(e) || gZi(e)) return "The workspace is temporarily unavailable";
  if (TF.isNoResolverFound(e)) return "Cursor could not find a connection provider for this workspace";
  if (TF.isInvalidAuthority(e)) return "The workspace address is invalid";
  const i = e?.code;
  return i === "ETIMEDOUT" ? "The workspace did not respond in time" : i === "ENETUNREACH" ? "Cursor could not reach the workspace" : i === "ECONNREFUSED" ? "The workspace refused the connection" : i === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
function Gs_(e, t) {
  const n = new Z3n(t);
  return n.registerDisposable(e.onControlMessage(i => {
    const r = JSON.parse(i.toString()),
      s = ihh(r);
    s ? n.reject(s) : n.resolve(r);
  })), n.promise;
}
async function js_(e, t) {
  const n = new So(t),
    i = nl(() => n.cancel(), 1e4);
  try {
    return await Gs_(e, n.token);
  } finally {
    i.dispose(), n.dispose();
  }
}
function Vs_(e, t) {
  const n = t ? `${e}/reconnect` : e;
  return t && (nwi(`code/willCreateSocket/${n}`), nwi(`code/didCreateSocketOK/${n}`), nwi(`code/didCreateSocketError/${n}`)), Vl(`code/willCreateSocket/${n}`), {
    ok: () => Vl(`code/didCreateSocketOK/${n}`),
    error: () => Vl(`code/didCreateSocketError/${n}`)
  };
}
function qs_(e, t, n, i, r, s, o, a, c) {
  const l = new Z3n(a),
    u = Dk.create(!1);
  e.info(`Creating a socket (${o})...`);
  const h = Vs_(s, c);
  return t.connect(n, i, r, o).then(p => {
    l.didTimeout ? (h.error(), e.info(`Creating a socket (${o}) finished after ${u.elapsed()} ms, but this is too late and has timed out already.`), p?.dispose()) : (h.ok(), e.info(`Creating a socket (${o}) was successful after ${u.elapsed()} ms.`), l.resolve(p));
  }, p => {
    h.error(), e.info(`Creating a socket (${o}) returned an error after ${u.elapsed()} ms.`), e.error(`[createSocket] ${Kq(p)}`), l.reject(p);
  }), l.promise;
}
function fZi(e, t) {
  const n = new Z3n(t);
  return e.then(i => {
    n.didTimeout || n.resolve(i);
  }, i => {
    n.didTimeout || n.reject(i);
  }), n.promise;
}
async function Ydh(e, t, n, i) {
  const r = rhh(e, t);
  e.logService.trace(`${r} 1/6. invoking socketFactory.connect().`);
  let s;
  try {
    s = await qs_(e.logService, e.remoteSocketFactoryService, e.connectTo, NCe.getServerRootPath(), `reconnectionToken=${e.reconnectionToken}&reconnection=${e.reconnectionProtocol ? "true" : "false"}`, Kyo(t), `renderer-${Kyo(t)}-${e.reconnectionToken}`, i, !!e.reconnectionProtocol);
  } catch (u) {
    throw e.logService.error(`${r} socketFactory.connect() failed or timed out. Error: ${Kq(u)}`), u;
  }
  e.logService.trace(`${r} 2/6. socketFactory.connect() was successful.`);
  let o, a;
  e.reconnectionProtocol ? (e.reconnectionProtocol.beginAcceptReconnection(s, null), o = e.reconnectionProtocol, a = !1) : (o = new Vdh({
    socket: s
  }), a = !0), e.logService.trace(`${r} 3/6. sending AuthRequest control message.`);
  const c = await fZi(e.signService.createNewMessage(zn()), i),
    l = {
      type: "auth",
      auth: e.connectionToken || "00000000000000000000",
      data: c.data
    };
  o.sendControl(Ai.fromString(JSON.stringify(l)));
  try {
    const u = await js_(o, i);
    if (u.type !== "sign" || typeof u.data != "string") {
      const f = new Error("Unexpected handshake message");
      throw f.code = "VSCODE_CONNECTION_ERROR", f;
    }
    if (e.logService.trace(`${r} 4/6. received SignRequest control message.`), !(await fZi(e.signService.validate(c, u.signedData), i))) {
      const f = new Error("Refused to connect to unsupported server");
      throw f.code = "VSCODE_CONNECTION_ERROR", f;
    }
    const p = await fZi(e.signService.sign(u.data), i),
      g = {
        type: "connectionType",
        commit: e.commit,
        signedData: p,
        desiredConnectionType: t
      };
    return n && (g.args = n), e.logService.trace(`${r} 5/6. sending ConnectionTypeRequest control message.`), o.sendControl(Ai.fromString(JSON.stringify(g))), {
      protocol: o,
      ownsProtocol: a
    };
  } catch (u) {
    throw u && u.code === "ETIMEDOUT" && (e.logService.error(`${r} the handshake timed out. Error:`), e.logService.error(u)), u && u.code === "VSCODE_CONNECTION_ERROR" && (e.logService.error(`${r} received error control message when negotiating connection. Error:`), e.logService.error(u)), a && Zyo(o), u;
  }
}
async function Xdh(e, t, n, i) {
  const r = Date.now(),
    {
      protocol: s,
      ownsProtocol: o
    } = await Ydh(e, t, n, i);
  return Zdh(e, t, s, o, i, r);
}
function Zdh(e, t, n, i, r, s) {
  const o = rhh(e, t),
    a = new Z3n(r);
  return a.registerDisposable(n.onControlMessage(c => {
    const l = JSON.parse(c.toString()),
      u = ihh(l);
    u ? (e.logService.error(`${o} received error control message when negotiating connection. Error:`), e.logService.error(u), a.reject(u)) : (e.reconnectionProtocol?.endAcceptReconnection(), e.logService.trace(`${o} 6/6. handshake finished, connection is up and running after ${no_(s)}!`), a.resolve({
      protocol: n,
      firstMessage: l
    }));
  })), i && (a.registerDisposable(n.onSocketClose(() => {
    const c = new Error("The socket closed before the connection handshake finished");
    c.code = "ECONNRESET", c.syscall = "connect", a.reject(c);
  })), a.promise.catch(() => Zyo(n))), a.promise;
}
async function zs_(e, t) {
  const {
    protocol: n
  } = await Xdh(e, 1, void 0, t);
  return {
    protocol: n
  };
}
async function Qdh(e, t, n) {
  const {
      protocol: i,
      firstMessage: r
    } = await Xdh(e, 2, t, n),
    s = r && r.debugPort;
  return {
    protocol: i,
    debugPort: s
  };
}
async function Jdh(e, t, n, i = ur.None) {
  const r = e.addressProvider.getAddress(),
    {
      connectTo: s,
      connectionToken: o
    } = i === ur.None ? await r : await fZi(r, i);
  return {
    commit: e.commit,
    quality: e.quality,
    connectTo: s,
    connectionToken: o,
    reconnectionToken: t,
    reconnectionProtocol: n,
    remoteSocketFactoryService: e.remoteSocketFactoryService,
    signService: e.signService,
    logService: e.logService
  };
}
async function Ks_(e, t, n) {
  return thh(e, t, async i => {
    const r = Date.now(),
      {
        protocol: s,
        ownsProtocol: o
      } = await Ydh(i, 1, void 0, ur.None),
      a = new Hdh(s, {
        remoteAuthority: t,
        clientId: n
      }, e.ipcLogger);
    try {
      await Zdh(i, 1, s, o, ur.None, r);
    } catch (c) {
      throw a.dispose(), c;
    }
    return new bhh(e, t, i.reconnectionToken, s, a);
  });
}
async function Ys_(e, t, n) {
  return thh(e, t, async i => {
    const {
      protocol: r,
      debugPort: s
    } = await Qdh(i, n, ur.None);
    return new yhh(e, t, n, i.reconnectionToken, r, s);
  });
}
function Xyo(e) {
  if (TF.isTemporarilyNotAvailable(e) || Ia(e)) return !0;
  const t = e?.code;
  return !!(t === "ETIMEDOUT" || t === "ENETUNREACH" || t === "ECONNREFUSED" || t === "ECONNRESET" || gZi(e));
}
function zVt(e) {
  return TF.isNotAvailable(e);
}
function Xs_(e) {
  if (zVt(e)) return "authorityUnavailable";
  const t = Qyo(e);
  return t === vZi || t === _Zi ? "serverStateLost" : "other";
}
function Zs_(e, t) {
  return zVt(e) ? 1 : t && Xyo(e) ? Jyo : hhh;
}
function Qs_(e, t) {
  return zVt(e) ? !0 : !(t && Xyo(e));
}
function ehh(e) {
  return e.attempts >= phh || e.elapsedMs >= mhh;
}
function Js_(e, t) {
  if (e !== 1) return !1;
  const n = Qyo(t);
  return n !== void 0 && n.startsWith("Unauthorized client refused");
}
async function thh(e, t, n) {
  const i = yR(t) !== void 0;
  for (let r = 1;; r++) try {
    const s = $G.whenAuthorityLeavesDormancy(t);
    s && (await s);
    const o = zn(),
      a = await Jdh(e, o, null);
    return await n(a);
  } catch (s) {
    const o = i && Xyo(s),
      a = Zs_(s, i);
    if (r < a) {
      if (e.logService.error(`[remote-connection][attempt ${r}] An error occurred in initial connection! Will retry... Error: ${Kq(s)}`), o) {
        const c = eSo[Math.min(r - 1, eSo.length - 1)];
        c > 0 && (await nhh(c));
      }
    } else throw Qs_(s, i) ? (e.logService.error(`[remote-connection][attempt ${r}] An error occurred in initial connection! It will be treated as a permanent error. Error: ${Kq(s)}`), $G.triggerPermanentFailure(t, 0, 0, TF.isHandled(s), s)) : e.logService.error(`[remote-connection][attempt ${r}] Transient retries exhausted; leaving the workspace reconnectable. Error: ${Kq(s)}`), s;
  }
}
function nhh(e) {
  return Vb(t => new Promise(n => {
    const i = setTimeout(() => {
      r?.dispose(), n();
    }, e * 1e3);
    let r;
    r = t.onCancellationRequested(() => {
      clearTimeout(i), r?.dispose(), n();
    });
  }));
}
function Zyo(e) {
  try {
    e.acceptDisconnect();
    const t = e.getSocket();
    e.dispose(), t.dispose();
  } catch (t) {
    Vr(t);
  }
}
function ihh(e) {
  if (e && e.type === "error") {
    const t = new Error(`Connection error: ${e.reason}`);
    return t.code = "VSCODE_CONNECTION_ERROR", t.remoteConnectionErrorReason = e.reason, t;
  }
  return null;
}
function Qyo(e) {
  const t = e?.remoteConnectionErrorReason;
  return typeof t == "string" ? t : void 0;
}
function eo_(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
function to_(e, t) {
  return `[remote-connection][${eo_(Kyo(e), 13)}][${t.substr(0, 5)}\u2026]`;
}
function KVt(e, t, n) {
  return `${to_(e, t)}[${n ? "reconnect" : "initial"}]`;
}
function rhh(e, t) {
  return `${KVt(t, e.reconnectionToken, !!e.reconnectionProtocol)}[${e.connectTo}]`;
}
function no_(e) {
  return `${Date.now() - e} ms`;
}