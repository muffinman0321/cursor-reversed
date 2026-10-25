var vEi,
  Srs,
  Mrf,
  kPe,
  krs,
  wrs,
  Drf,
  Nrf,
  eVt,
  Lrf,
  Orf,
  Crs,
  Frf,
  Brf,
  Trs = L({
    "ipc.net.js"() {
      "use strict";

      E(), za(), qt(), Ve(), jD(), (t => {
        t.enableDiagnostics = !1, t.records = [];
        const e = new WeakMap();
        let n = 0;
        function i(s, o) {
          if (!e.has(s)) {
            const a = String(++n);
            e.set(s, a);
          }
          return e.get(s);
        }
        function r(s, o, a, l) {
          if (!t.enableDiagnostics) return;
          const c = i(s, o);
          if (l instanceof Ar || l instanceof Uint8Array || l instanceof ArrayBuffer || ArrayBuffer.isView(l)) {
            const u = Ar.alloc(l.byteLength);
            u.set(l), t.records.push({
              timestamp: Date.now(),
              id: c,
              label: o,
              type: a,
              buff: u
            });
          } else t.records.push({
            timestamp: Date.now(),
            id: c,
            label: o,
            type: a,
            data: l
          });
        }
        t.traceSocketEvent = r;
      })(vEi || (vEi = {})), Srs = null, Mrf = class {
        get byteLength() {
          return this._totalLength;
        }
        constructor() {
          this._chunks = [], this._totalLength = 0;
        }
        acceptChunk(t) {
          this._chunks.push(t), this._totalLength += t.byteLength;
        }
        read(t) {
          return this._read(t, !0);
        }
        peek(t) {
          return this._read(t, !1);
        }
        _read(t, e) {
          if (t === 0) return OTt();
          if (t > this._totalLength) throw new Error("Cannot read so many bytes!");
          if (this._chunks[0].byteLength === t) {
            const s = this._chunks[0];
            return e && (this._chunks.shift(), this._totalLength -= t), s;
          }
          if (this._chunks[0].byteLength > t) {
            const s = this._chunks[0].slice(0, t);
            return e && (this._chunks[0] = this._chunks[0].slice(t), this._totalLength -= t), s;
          }
          const n = Ar.alloc(t);
          let i = 0,
            r = 0;
          for (; t > 0;) {
            const s = this._chunks[r];
            if (s.byteLength > t) {
              const o = s.slice(0, t);
              n.set(o, i), i += t, e && (this._chunks[r] = s.slice(t), this._totalLength -= t), t -= t;
            } else n.set(s, i), i += s.byteLength, e ? (this._chunks.shift(), this._totalLength -= s.byteLength) : r++, t -= s.byteLength;
          }
          return n;
        }
      }, kPe = class {
        constructor(t, e, n, i) {
          this.type = t, this.id = e, this.ack = n, this.data = i, this.writtenTime = 0;
        }
        get size() {
          return this.data.byteLength;
        }
      }, krs = class extends at {
        constructor(t) {
          super(), this._onMessage = this._register(new Ze()), this.onMessage = this._onMessage.event, this._state = {
            readHead: !0,
            readLen: 13,
            messageType: 0,
            id: 0,
            ack: 0
          }, this._socket = t, this._isDisposed = !1, this._incomingData = new Mrf(), this._register(this._socket.onData(e => this.acceptChunk(e))), this.lastReadTime = Date.now();
        }
        acceptChunk(t) {
          if (!(!t || t.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(t); this._incomingData.byteLength >= this._state.readLen;) {
            const e = this._incomingData.read(this._state.readLen);
            if (this._state.readHead) this._state.readHead = !1, this._state.readLen = e.readUInt32BE(9), this._state.messageType = e.readUInt8(0), this._state.id = e.readUInt32BE(1), this._state.ack = e.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
              messageType: Prf(this._state.messageType),
              id: this._state.id,
              ack: this._state.ack,
              messageSize: this._state.readLen
            });else {
              const n = this._state.messageType,
                i = this._state.id,
                r = this._state.ack;
              if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", e), this._onMessage.fire(new kPe(n, i, r, e)), this._isDisposed) break;
            }
          }
        }
        readEntireBuffer() {
          return this._incomingData.read(this._incomingData.byteLength);
        }
        dispose() {
          this._isDisposed = !0, super.dispose();
        }
      }, wrs = class {
        constructor(t) {
          this._writeNowTimeout = null, this._isDisposed = !1, this._isPaused = !1, this._socket = t, this._data = [], this._totalLength = 0, this.lastWriteTime = 0;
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
        write(t) {
          if (this._isDisposed) return;
          t.writtenTime = Date.now(), this.lastWriteTime = Date.now();
          const e = Ar.alloc(13);
          e.writeUInt8(t.type, 0), e.writeUInt32BE(t.id, 1), e.writeUInt32BE(t.ack, 5), e.writeUInt32BE(t.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
            messageType: Prf(t.type),
            id: t.id,
            ack: t.ack,
            messageSize: t.data.byteLength
          }), this._socket.traceSocketEvent("protocolMessageWrite", t.data), this._writeSoon(e, t.data);
        }
        _bufferAdd(t, e) {
          const n = this._totalLength === 0;
          return this._data.push(t, e), this._totalLength += t.byteLength + e.byteLength, n;
        }
        _bufferTake() {
          const t = Ar.concat(this._data, this._totalLength);
          return this._data.length = 0, this._totalLength = 0, t;
        }
        _writeSoon(t, e) {
          this._bufferAdd(t, e) && this._scheduleWriting();
        }
        _scheduleWriting() {
          this._writeNowTimeout || (this._writeNowTimeout = setTimeout(() => {
            this._writeNowTimeout = null, this._writeNow();
          }));
        }
        _writeNow() {
          if (this._totalLength === 0 || this._isPaused) return;
          const t = this._bufferTake();
          this._socket.traceSocketEvent("protocolWrite", {
            byteLength: t.byteLength
          }), this._socket.write(t);
        }
      }, Drf = class extends at {
        constructor(t) {
          super(), this._onMessage = this._register(new Ze()), this.onMessage = this._onMessage.event, this._onDidDispose = this._register(new Ze()), this.onDidDispose = this._onDidDispose.event, this._socket = t, this._socketWriter = this._register(new wrs(this._socket)), this._socketReader = this._register(new krs(this._socket)), this._register(this._socketReader.onMessage(e => {
            e.type === 1 && this._onMessage.fire(e.data);
          })), this._register(this._socket.onClose(() => this._onDidDispose.fire()));
        }
        drain() {
          return this._socketWriter.drain();
        }
        getSocket() {
          return this._socket;
        }
        sendDisconnect() {}
        send(t) {
          this._socketWriter.write(new kPe(1, 0, 0, t));
        }
      }, Nrf = class xdy extends yrs {
        constructor(e, n, i = null) {
          super(e, n, i), this.protocol = e;
        }
        static fromSocket(e, n) {
          return new xdy(new Drf(e), n);
        }
        get onDidDispose() {
          return this.protocol.onDidDispose;
        }
        dispose() {
          super.dispose();
          const e = this.protocol.getSocket();
          this.protocol.sendDisconnect(), this.protocol.dispose(), e.end();
        }
      }, eVt = class {
        constructor() {
          this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new Ze({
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
        fire(t) {
          this._hasListeners ? this._bufferedMessages.length > 0 ? this._bufferedMessages.push(t) : this._emitter.fire(t) : this._bufferedMessages.push(t);
        }
        flushBuffer() {
          this._bufferedMessages = [];
        }
      }, Lrf = class {
        constructor(t) {
          this.data = t, this.next = null;
        }
      }, Orf = class {
        constructor() {
          this._first = null, this._last = null;
        }
        length() {
          let t = 0,
            e = this._first;
          for (; e;) e = e.next, t++;
          return t;
        }
        peek() {
          return this._first ? this._first.data : null;
        }
        toArray() {
          const t = [];
          let e = 0,
            n = this._first;
          for (; n;) t[e++] = n.data, n = n.next;
          return t;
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
        push(t) {
          const e = new Lrf(t);
          if (!this._first) {
            this._first = e, this._last = e;
            return;
          }
          this._last.next = e, this._last = e;
        }
        clear() {
          this._first = null, this._last = null;
        }
      }, Crs = class kZe {
        static getInstance() {
          return kZe._INSTANCE || (kZe._INSTANCE = new kZe()), kZe._INSTANCE;
        }
        constructor() {
          this.lastRuns = [];
          const e = Date.now();
          for (let n = 0; n < kZe._HISTORY_LENGTH; n++) this.lastRuns[n] = e - 1e3 * n;
          setInterval(() => {
            for (let n = kZe._HISTORY_LENGTH; n >= 1; n--) this.lastRuns[n] = this.lastRuns[n - 1];
            this.lastRuns[0] = Date.now();
          }, 1e3);
        }
        load() {
          const e = Date.now(),
            n = (1 + kZe._HISTORY_LENGTH) * 1e3;
          let i = 0;
          for (let r = 0; r < kZe._HISTORY_LENGTH; r++) e - this.lastRuns[r] <= n && i++;
          return 1 - i / kZe._HISTORY_LENGTH;
        }
        hasHighLoad() {
          return this.load() >= .5;
        }
      }, Crs._HISTORY_LENGTH = 10, Crs._INSTANCE = null, Frf = Crs, Brf = class {
        constructor(t) {
          this._isSuspended = !1, this._onControlMessage = new eVt(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new eVt(), this.onMessage = this._onMessage.event, this._onDidDispose = new eVt(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new eVt(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new eVt(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = t.loadEstimator ?? Frf.getInstance(), this._shouldSendKeepAlive = t.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new Orf(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new Pt(), this._socket = t.socket, this._socketWriter = this._socketDisposables.add(new wrs(this._socket)), this._socketReader = this._socketDisposables.add(new krs(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(e => this._receiveMessage(e))), this._socketDisposables.add(this._socket.onClose(e => this._onSocketClose.fire(e))), t.initialChunk && this._socketReader.acceptChunk(t.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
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
          this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new Pt(), this._socket.dispose());
        }
        drain() {
          return this._socketWriter.drain();
        }
        sendDisconnect() {
          if (!this._didSendDisconnect) {
            this._didSendDisconnect = !0;
            const t = new kPe(5, 0, 0, OTt());
            this._socketWriter.write(t), this._socketWriter.flush();
          }
        }
        sendPause() {
          const t = new kPe(7, 0, 0, OTt());
          this._socketWriter.write(t);
        }
        sendResume() {
          const t = new kPe(8, 0, 0, OTt());
          this._socketWriter.write(t);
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
          let t = 0;
          const e = this._outgoingUnackMsg.toArray();
          for (const n of e) t += n.data.byteLength;
          return {
            messageCount: e.length,
            byteSize: t
          };
        }
        getMillisSinceLastIncomingData() {
          return Date.now() - this._socketReader.lastReadTime;
        }
        beginAcceptReconnection(t, e) {
          this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new Pt(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = t, this._socketWriter = this._socketDisposables.add(new wrs(this._socket)), this._socketReader = this._socketDisposables.add(new krs(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(n => this._receiveMessage(n))), this._socketDisposables.add(this._socket.onClose(n => this._onSocketClose.fire(n))), this._socketReader.acceptChunk(e);
        }
        endAcceptReconnection() {
          if (this._isSuspended) return;
          this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
          const t = new kPe(3, 0, this._incomingAckId, OTt());
          this._socketWriter.write(t);
          const e = this._outgoingUnackMsg.toArray();
          for (let n = 0, i = e.length; n < i; n++) this._socketWriter.write(e[n]);
          this._recvAckCheck();
        }
        acceptDisconnect() {
          this._onDidDispose.fire();
        }
        _receiveMessage(t) {
          if (t.ack > this._outgoingAckId) {
            this._outgoingAckId = t.ack;
            do {
              const e = this._outgoingUnackMsg.peek();
              if (e && e.id <= t.ack) this._outgoingUnackMsg.pop();else break;
            } while (!0);
          }
          switch (t.type) {
            case 0:
              break;
            case 1:
              {
                if (t.id > this._incomingMsgId) if (t.id !== this._incomingMsgId + 1) {
                  const e = Date.now();
                  e - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = e, this._socketWriter.write(new kPe(6, 0, 0, OTt())));
                } else this._incomingMsgId = t.id, this._incomingMsgLastTime = Date.now(), this._sendAckCheck(), this._onMessage.fire(t.data);
                break;
              }
            case 2:
              {
                this._onControlMessage.fire(t.data);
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
                const e = this._outgoingUnackMsg.toArray();
                for (let n = 0, i = e.length; n < i; n++) this._socketWriter.write(e[n]);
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
        send(t) {
          const e = ++this._outgoingMsgId;
          this._incomingAckId = this._incomingMsgId;
          const n = new kPe(1, e, this._incomingAckId, t);
          this._outgoingUnackMsg.push(n), this._isReconnecting || (this._socketWriter.write(n), this._recvAckCheck());
        }
        sendControl(t) {
          const e = new kPe(2, 0, 0, t);
          this._socketWriter.write(e);
        }
        _sendAckCheck() {
          if (this._incomingMsgId <= this._incomingAckId || this._incomingAckTimeout) return;
          const t = Date.now() - this._incomingMsgLastTime;
          if (t >= 2e3) {
            this._sendAck();
            return;
          }
          this._incomingAckTimeout = setTimeout(() => {
            this._incomingAckTimeout = null, this._sendAckCheck();
          }, 2e3 - t + 5);
        }
        _recvAckCheck() {
          if (this._outgoingMsgId <= this._outgoingAckId || this._outgoingAckTimeout || this._isReconnecting) return;
          const t = this._outgoingUnackMsg.peek(),
            e = Date.now() - t.writtenTime,
            n = Date.now() - this._socketReader.lastReadTime,
            i = Date.now() - this._lastSocketTimeoutTime;
          if (e >= 2e4 && n >= 2e4 && i >= 2e4 && !this._loadEstimator.hasHighLoad()) {
            this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
              unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
              timeSinceOldestUnacknowledgedMsg: e,
              timeSinceLastReceivedSomeData: n
            });
            return;
          }
          const r = Math.max(2e4 - e, 2e4 - n, 2e4 - i, 500);
          this._outgoingAckTimeout = setTimeout(() => {
            this._outgoingAckTimeout = null, this._recvAckCheck();
          }, r);
        }
        _sendAck() {
          if (this._incomingMsgId <= this._incomingAckId) return;
          this._incomingAckId = this._incomingMsgId;
          const t = new kPe(3, 0, this._incomingAckId, OTt());
          this._socketWriter.write(t);
        }
        _sendKeepAlive() {
          this._incomingAckId = this._incomingMsgId;
          const t = new kPe(9, 0, this._incomingAckId, OTt());
          this._socketWriter.write(t);
        }
      };
    }
  });
function e4e(t) {
  const e = t.indexOf("+");
  return e === -1 ? t : t.substring(0, e);
}
var EF,
  Urf,
  jrf,
  ICe,
  B4,
  AM = L({
    "remoteAuthorityResolver.js"() {
      "use strict";

      E(), bi(), kt(), EF = Qn("remoteAuthorityResolverService"), Urf = class {
        constructor(t) {
          this.id = t, this.type = 1;
        }
        toString() {
          return `Managed(${this.id})`;
        }
      }, jrf = class {
        constructor(t, e) {
          this.host = t, this.port = e, this.type = 0;
        }
        toString() {
          return `WebSocket(${this.host}:${this.port})`;
        }
      }, ICe = (t => (t.Unknown = "Unknown", t.NotAvailable = "NotAvailable", t.TemporarilyNotAvailable = "TemporarilyNotAvailable", t.NoResolverFound = "NoResolverFound", t.InvalidAuthority = "InvalidAuthority", t))(ICe || {}), B4 = class sln extends uD {
        static isNotAvailable(e) {
          return e instanceof sln && e._code === "NotAvailable";
        }
        static isTemporarilyNotAvailable(e) {
          return e instanceof sln && e._code === "TemporarilyNotAvailable";
        }
        static isNoResolverFound(e) {
          return e instanceof sln && e._code === "NoResolverFound";
        }
        static isInvalidAuthority(e) {
          return e instanceof sln && e._code === "InvalidAuthority";
        }
        static isHandled(e) {
          return e instanceof sln && e.isHandled;
        }
        constructor(e, n = "Unknown", i) {
          super(e), this._message = e, this._code = n, this._detail = i, this.isHandled = n === "NotAvailable" && i === !0, Object.setPrototypeOf(this, sln.prototype);
        }
      };
    }
  }),
  Fxn,
  Ers,
  $rf,
  Bxn = L({
    "remoteSocketFactoryService.js"() {
      "use strict";

      E(), Ve(), kt(), Fxn = Qn("remoteSocketFactoryService"), Ers = "RemoteSocketFactoryMissing", $rf = class {
        constructor() {
          this.factories = {};
        }
        register(t, e) {
          return this.factories[t] ??= [], this.factories[t].push(e), On(() => {
            const n = this.factories[t]?.indexOf(e);
            typeof n == "number" && n >= 0 && this.factories[t]?.splice(n, 1);
          });
        }
        getSocketFactory(t) {
          return (this.factories[t.type] || []).find(n => n.supports(t));
        }
        connect(t, e, n, i) {
          const r = this.getSocketFactory(t);
          if (!r) throw Object.assign(new Error(`No socket factory found for ${t}`), {
            code: Ers
          });
          return r.connect(t, e, n, i);
        }
      };
    }
  }),
  Bnl,
  E3k = L({
    "cursorSocketCloseError.js"() {
      "use strict";

      E(), Bnl = "CursorSocketTransient";
    }
  });
function die(t) {
  if (t instanceof Error) return t.stack || t.message;
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function Unl(t) {
  switch (t) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
function Irs(t) {
  return t instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(t.message);
}
function I3k(t) {
  if (B4.isTemporarilyNotAvailable(t) || Irs(t) || Ra(t)) return !0;
  const {
    code: e,
    _code: n
  } = t ?? {};
  return n === ICe.TemporarilyNotAvailable || e === ICe.TemporarilyNotAvailable || e === Ers || e === Bnl || typeof e == "string" && rsf.has(e);
}
function jnl(t) {
  const e = Wnl(t);
  if (e?.startsWith("Unknown reconnection token (")) return e;
  const n = t?.message;
  if (typeof n == "string" && n.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (B4.isNotAvailable(t)) return "The workspace is unavailable";
  if (B4.isTemporarilyNotAvailable(t) || Irs(t)) return "The workspace is temporarily unavailable";
  if (B4.isNoResolverFound(t)) return "Cursor could not find a connection provider for this workspace";
  if (B4.isInvalidAuthority(t)) return "The workspace address is invalid";
  const i = t?.code;
  return i === "ETIMEDOUT" ? "The workspace did not respond in time" : i === "ENETUNREACH" ? "Cursor could not reach the workspace" : i === "ECONNREFUSED" ? "The workspace refused the connection" : i === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
function x3k(t, e) {
  const n = new _Ei(e);
  return n.registerDisposable(t.onControlMessage(i => {
    const r = JSON.parse(i.toString()),
      s = Xrf(r);
    s ? n.reject(s) : n.resolve(r);
  })), n.promise;
}
async function A3k(t, e) {
  const n = new Al(e),
    i = $l(() => n.cancel(), 1e4);
  try {
    return await x3k(t, n.token);
  } finally {
    i.dispose(), n.dispose();
  }
}
function R3k(t, e) {
  const n = e ? `${t}/reconnect` : t;
  return e && (Oyr(`code/willCreateSocket/${n}`), Oyr(`code/didCreateSocketOK/${n}`), Oyr(`code/didCreateSocketError/${n}`)), ad(`code/willCreateSocket/${n}`), {
    ok: () => ad(`code/didCreateSocketOK/${n}`),
    error: () => ad(`code/didCreateSocketError/${n}`)
  };
}
function P3k(t, e, n, i, r, s, o, a, l) {
  const c = new _Ei(a),
    u = eT.create(!1);
  t.info(`Creating a socket (${o})...`);
  const d = R3k(s, l);
  return e.connect(n, i, r, o).then(h => {
    c.didTimeout ? (d.error(), t.info(`Creating a socket (${o}) finished after ${u.elapsed()} ms, but this is too late and has timed out already.`), h?.dispose()) : (d.ok(), t.info(`Creating a socket (${o}) was successful after ${u.elapsed()} ms.`), c.resolve(h));
  }, h => {
    d.error(), t.info(`Creating a socket (${o}) returned an error after ${u.elapsed()} ms.`), t.error(`[createSocket] ${die(h)}`), c.reject(h);
  }), c.promise;
}
function xrs(t, e) {
  const n = new _Ei(e);
  return t.then(i => {
    n.didTimeout || n.resolve(i);
  }, i => {
    n.didTimeout || n.reject(i);
  }), n.promise;
}
async function Hrf(t, e, n, i) {
  const r = Qrf(t, e);
  t.logService.trace(`${r} 1/6. invoking socketFactory.connect().`);
  let s;
  try {
    s = await P3k(t.logService, t.remoteSocketFactoryService, t.connectTo, BOe.getServerRootPath(), `reconnectionToken=${t.reconnectionToken}&reconnection=${t.reconnectionProtocol ? "true" : "false"}`, Unl(e), `renderer-${Unl(e)}-${t.reconnectionToken}`, i, !!t.reconnectionProtocol);
  } catch (u) {
    throw t.logService.error(`${r} socketFactory.connect() failed or timed out. Error: ${die(u)}`), u;
  }
  t.logService.trace(`${r} 2/6. socketFactory.connect() was successful.`);
  let o, a;
  t.reconnectionProtocol ? (t.reconnectionProtocol.beginAcceptReconnection(s, null), o = t.reconnectionProtocol, a = !1) : (o = new Brf({
    socket: s
  }), a = !0), t.logService.trace(`${r} 3/6. sending AuthRequest control message.`);
  const l = await xrs(t.signService.createNewMessage(xi()), i),
    c = {
      type: "auth",
      auth: t.connectionToken || "00000000000000000000",
      data: l.data
    };
  o.sendControl(Ar.fromString(JSON.stringify(c)));
  try {
    const u = await A3k(o, i);
    if (u.type !== "sign" || typeof u.data != "string") {
      const f = new Error("Unexpected handshake message");
      throw f.code = "VSCODE_CONNECTION_ERROR", f;
    }
    if (t.logService.trace(`${r} 4/6. received SignRequest control message.`), !(await xrs(t.signService.validate(l, u.signedData), i))) {
      const f = new Error("Refused to connect to unsupported server");
      throw f.code = "VSCODE_CONNECTION_ERROR", f;
    }
    const h = await xrs(t.signService.sign(u.data), i),
      p = {
        type: "connectionType",
        commit: t.commit,
        signedData: h,
        desiredConnectionType: e
      };
    return n && (p.args = n), t.logService.trace(`${r} 5/6. sending ConnectionTypeRequest control message.`), o.sendControl(Ar.fromString(JSON.stringify(p))), {
      protocol: o,
      ownsProtocol: a
    };
  } catch (u) {
    throw u && u.code === "ETIMEDOUT" && (t.logService.error(`${r} the handshake timed out. Error:`), t.logService.error(u)), u && u.code === "VSCODE_CONNECTION_ERROR" && (t.logService.error(`${r} received error control message when negotiating connection. Error:`), t.logService.error(u)), a && Hnl(o), u;
  }
}
async function Wrf(t, e, n, i) {
  const r = Date.now(),
    {
      protocol: s,
      ownsProtocol: o
    } = await Hrf(t, e, n, i);
  return Grf(t, e, s, o, i, r);
}
function Grf(t, e, n, i, r, s) {
  const o = Qrf(t, e),
    a = new _Ei(r);
  return a.registerDisposable(n.onControlMessage(l => {
    const c = JSON.parse(l.toString()),
      u = Xrf(c);
    u ? (t.logService.error(`${o} received error control message when negotiating connection. Error:`), t.logService.error(u), a.reject(u)) : (t.reconnectionProtocol?.endAcceptReconnection(), t.logService.trace(`${o} 6/6. handshake finished, connection is up and running after ${$3k(s)}!`), a.resolve({
      protocol: n,
      firstMessage: c
    }));
  })), i && (a.registerDisposable(n.onSocketClose(() => {
    const l = new Error("The socket closed before the connection handshake finished");
    l.code = "ECONNRESET", l.syscall = "connect", a.reject(l);
  })), a.promise.catch(() => Hnl(n))), a.promise;
}
async function M3k(t, e) {
  const {
    protocol: n
  } = await Wrf(t, 1, void 0, e);
  return {
    protocol: n
  };
}
async function qrf(t, e, n) {
  const {
      protocol: i,
      firstMessage: r
    } = await Wrf(t, 2, e, n),
    s = r && r.debugPort;
  return {
    protocol: i,
    debugPort: s
  };
}
async function zrf(t, e, n, i = Qs.None) {
  const r = t.addressProvider.getAddress(),
    {
      connectTo: s,
      connectionToken: o
    } = i === Qs.None ? await r : await xrs(r, i);
  return {
    commit: t.commit,
    quality: t.quality,
    connectTo: s,
    connectionToken: o,
    reconnectionToken: e,
    reconnectionProtocol: n,
    remoteSocketFactoryService: t.remoteSocketFactoryService,
    signService: t.signService,
    logService: t.logService
  };
}
async function D3k(t, e, n) {
  return Krf(t, e, async i => {
    const r = Date.now(),
      {
        protocol: s,
        ownsProtocol: o
      } = await Hrf(i, 1, void 0, Qs.None),
      a = new Nrf(s, {
        remoteAuthority: e,
        clientId: n
      }, t.ipcLogger);
    try {
      await Grf(i, 1, s, o, Qs.None, r);
    } catch (l) {
      throw a.dispose(), l;
    }
    return new hsf(t, e, i.reconnectionToken, s, a);
  });
}
async function N3k(t, e, n) {
  return Krf(t, e, async i => {
    const {
      protocol: r,
      debugPort: s
    } = await qrf(i, n, Qs.None);
    return new psf(t, e, n, i.reconnectionToken, r, s);
  });
}
function $nl(t) {
  if (B4.isTemporarilyNotAvailable(t) || Ra(t)) return !0;
  const e = t?.code;
  return !!(e === "ETIMEDOUT" || e === "ENETUNREACH" || e === "ECONNREFUSED" || e === "ECONNRESET" || Irs(t));
}
function Uxn(t) {
  return B4.isNotAvailable(t);
}
function L3k(t) {
  if (Uxn(t)) return "authorityUnavailable";
  const e = Wnl(t);
  return e === Ars || e === Rrs ? "serverStateLost" : "other";
}
function O3k(t, e) {
  return Uxn(t) ? 1 : e && $nl(t) ? Gnl : ssf;
}
function F3k(t, e) {
  return Uxn(t) ? !0 : !(e && $nl(t));
}
function Vrf(t) {
  return t.attempts >= osf || t.elapsedMs >= asf;
}
function B3k(t, e) {
  if (t !== 1) return !1;
  const n = Wnl(e);
  return n !== void 0 && n.startsWith("Unauthorized client refused");
}
async function Krf(t, e, n) {
  const i = v2(e) !== void 0;
  for (let r = 1;; r++) try {
    const s = hV.whenAuthorityLeavesDormancy(e);
    s && (await s);
    const o = xi(),
      a = await zrf(t, o, null);
    return await n(a);
  } catch (s) {
    const o = i && $nl(s),
      a = O3k(s, i);
    if (r < a) {
      if (t.logService.error(`[remote-connection][attempt ${r}] An error occurred in initial connection! Will retry... Error: ${die(s)}`), o) {
        const l = qnl[Math.min(r - 1, qnl.length - 1)];
        l > 0 && (await Yrf(l));
      }
    } else throw F3k(s, i) ? (t.logService.error(`[remote-connection][attempt ${r}] An error occurred in initial connection! It will be treated as a permanent error. Error: ${die(s)}`), hV.triggerPermanentFailure(e, 0, 0, B4.isHandled(s), s)) : t.logService.error(`[remote-connection][attempt ${r}] Transient retries exhausted; leaving the workspace reconnectable. Error: ${die(s)}`), s;
  }
}
function Yrf(t) {
  return XE(e => new Promise(n => {
    const i = setTimeout(() => {
      r?.dispose(), n();
    }, t * 1e3);
    let r;
    r = e.onCancellationRequested(() => {
      clearTimeout(i), r?.dispose(), n();
    });
  }));
}
function Hnl(t) {
  try {
    t.acceptDisconnect();
    const e = t.getSocket();
    t.dispose(), e.dispose();
  } catch (e) {
    Sr(e);
  }
}
function Xrf(t) {
  if (t && t.type === "error") {
    const e = new Error(`Connection error: ${t.reason}`);
    return e.code = "VSCODE_CONNECTION_ERROR", e.remoteConnectionErrorReason = t.reason, e;
  }
  return null;
}
function Wnl(t) {
  const e = t?.remoteConnectionErrorReason;
  return typeof e == "string" ? e : void 0;
}
function U3k(t, e) {
  for (; t.length < e;) t += " ";
  return t;
}
function j3k(t, e) {
  return `[remote-connection][${U3k(Unl(t), 13)}][${e.substr(0, 5)}\u2026]`;
}
function jxn(t, e, n) {
  return `${j3k(t, e)}[${n ? "reconnect" : "initial"}]`;
}
function Qrf(t, e) {
  return `${jxn(e, t.reconnectionToken, !!t.reconnectionProtocol)}[${t.connectTo}]`;
}
function $3k(t) {
  return `${Date.now() - t} ms`;
}