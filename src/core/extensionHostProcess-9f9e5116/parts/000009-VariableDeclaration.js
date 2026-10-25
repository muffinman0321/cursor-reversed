var Ns = class {
    constructor(e, n, a, r) {
      this.type = e, this.id = n, this.ack = a, this.data = r, this.writtenTime = 0;
    }
    get size() {
      return this.data.byteLength;
    }
  },
  jF = class extends pe {
    constructor(e) {
      super(), this._onMessage = this._register(new w()), this.onMessage = this._onMessage.event, this._state = {
        readHead: !0,
        readLen: 13,
        messageType: 0,
        id: 0,
        ack: 0
      }, this._socket = e, this._isDisposed = !1, this._incomingData = new zF(), this._register(this._socket.onData(n => this.acceptChunk(n))), this.lastReadTime = Date.now();
    }
    acceptChunk(e) {
      if (!(!e || e.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) {
        const n = this._incomingData.read(this._state.readLen);
        if (this._state.readHead) this._state.readHead = !1, this._state.readLen = n.readUInt32BE(9), this._state.messageType = n.readUInt8(0), this._state.id = n.readUInt32BE(1), this._state.ack = n.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
          messageType: YF(this._state.messageType),
          id: this._state.id,
          ack: this._state.ack,
          messageSize: this._state.readLen
        });else {
          const a = this._state.messageType,
            r = this._state.id,
            s = this._state.ack;
          if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", n), this._onMessage.fire(new Ns(a, r, s, n)), this._isDisposed) break;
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
  XF = class {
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
      const n = $.alloc(13);
      n.writeUInt8(e.type, 0), n.writeUInt32BE(e.id, 1), n.writeUInt32BE(e.ack, 5), n.writeUInt32BE(e.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
        messageType: YF(e.type),
        id: e.id,
        ack: e.ack,
        messageSize: e.data.byteLength
      }), this._socket.traceSocketEvent("protocolMessageWrite", e.data), this._writeSoon(n, e.data);
    }
    _bufferAdd(e, n) {
      const a = this._totalLength === 0;
      return this._data.push(e, n), this._totalLength += e.byteLength + n.byteLength, a;
    }
    _bufferTake() {
      const e = $.concat(this._data, this._totalLength);
      return this._data.length = 0, this._totalLength = 0, e;
    }
    _writeSoon(e, n) {
      this._bufferAdd(e, n) && this._scheduleWriting();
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
  Fl = class {
    constructor() {
      this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new w({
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
  iEe = class {
    constructor(e) {
      this.data = e, this.next = null;
    }
  },
  lEe = class {
    constructor() {
      this._first = null, this._last = null;
    }
    length() {
      let e = 0,
        n = this._first;
      for (; n;) n = n.next, e++;
      return e;
    }
    peek() {
      return this._first ? this._first.data : null;
    }
    toArray() {
      const e = [];
      let n = 0,
        a = this._first;
      for (; a;) e[n++] = a.data, a = a.next;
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
      const n = new iEe(e);
      if (!this._first) {
        this._first = n, this._last = n;
        return;
      }
      this._last.next = n, this._last = n;
    }
    clear() {
      this._first = null, this._last = null;
    }
  },
  CN = class lo {
    static getInstance() {
      return lo._INSTANCE || (lo._INSTANCE = new lo()), lo._INSTANCE;
    }
    constructor() {
      this.lastRuns = [];
      const n = Date.now();
      for (let a = 0; a < lo._HISTORY_LENGTH; a++) this.lastRuns[a] = n - 1e3 * a;
      setInterval(() => {
        for (let a = lo._HISTORY_LENGTH; a >= 1; a--) this.lastRuns[a] = this.lastRuns[a - 1];
        this.lastRuns[0] = Date.now();
      }, 1e3);
    }
    load() {
      const n = Date.now(),
        a = (1 + lo._HISTORY_LENGTH) * 1e3;
      let r = 0;
      for (let s = 0; s < lo._HISTORY_LENGTH; s++) n - this.lastRuns[s] <= a && r++;
      return 1 - r / lo._HISTORY_LENGTH;
    }
    hasHighLoad() {
      return this.load() >= .5;
    }
  };
CN._HISTORY_LENGTH = 10, CN._INSTANCE = null;
var mEe = CN,
  IN = class {
    constructor(e) {
      this._isSuspended = !1, this._onControlMessage = new Fl(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new Fl(), this.onMessage = this._onMessage.event, this._onDidDispose = new Fl(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new Fl(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new Fl(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = e.loadEstimator ?? mEe.getInstance(), this._shouldSendKeepAlive = e.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new lEe(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new ke(), this._socket = e.socket, this._socketWriter = this._socketDisposables.add(new XF(this._socket)), this._socketReader = this._socketDisposables.add(new jF(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(n => this._receiveMessage(n))), this._socketDisposables.add(this._socket.onClose(n => this._onSocketClose.fire(n))), e.initialChunk && this._socketReader.acceptChunk(e.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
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
      this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new ke(), this._socket.dispose());
    }
    drain() {
      return this._socketWriter.drain();
    }
    sendDisconnect() {
      if (!this._didSendDisconnect) {
        this._didSendDisconnect = !0;
        const e = new Ns(5, 0, 0, Ci());
        this._socketWriter.write(e), this._socketWriter.flush();
      }
    }
    sendPause() {
      const e = new Ns(7, 0, 0, Ci());
      this._socketWriter.write(e);
    }
    sendResume() {
      const e = new Ns(8, 0, 0, Ci());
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
      const n = this._outgoingUnackMsg.toArray();
      for (const a of n) e += a.data.byteLength;
      return {
        messageCount: n.length,
        byteSize: e
      };
    }
    getMillisSinceLastIncomingData() {
      return Date.now() - this._socketReader.lastReadTime;
    }
    beginAcceptReconnection(e, n) {
      this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new ke(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = e, this._socketWriter = this._socketDisposables.add(new XF(this._socket)), this._socketReader = this._socketDisposables.add(new jF(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(a => this._receiveMessage(a))), this._socketDisposables.add(this._socket.onClose(a => this._onSocketClose.fire(a))), this._socketReader.acceptChunk(n);
    }
    endAcceptReconnection() {
      if (this._isSuspended) return;
      this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
      const e = new Ns(3, 0, this._incomingAckId, Ci());
      this._socketWriter.write(e);
      const n = this._outgoingUnackMsg.toArray();
      for (let a = 0, r = n.length; a < r; a++) this._socketWriter.write(n[a]);
      this._recvAckCheck();
    }
    acceptDisconnect() {
      this._onDidDispose.fire();
    }
    _receiveMessage(e) {
      if (e.ack > this._outgoingAckId) {
        this._outgoingAckId = e.ack;
        do {
          const n = this._outgoingUnackMsg.peek();
          if (n && n.id <= e.ack) this._outgoingUnackMsg.pop();else break;
        } while (!0);
      }
      switch (e.type) {
        case 0:
          break;
        case 1:
          {
            if (e.id > this._incomingMsgId) if (e.id !== this._incomingMsgId + 1) {
              const n = Date.now();
              n - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = n, this._socketWriter.write(new Ns(6, 0, 0, Ci())));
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
            const n = this._outgoingUnackMsg.toArray();
            for (let a = 0, r = n.length; a < r; a++) this._socketWriter.write(n[a]);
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
      const n = ++this._outgoingMsgId;
      this._incomingAckId = this._incomingMsgId;
      const a = new Ns(1, n, this._incomingAckId, e);
      this._outgoingUnackMsg.push(a), this._isReconnecting || (this._socketWriter.write(a), this._recvAckCheck());
    }
    sendControl(e) {
      const n = new Ns(2, 0, 0, e);
      this._socketWriter.write(n);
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
        n = Date.now() - e.writtenTime,
        a = Date.now() - this._socketReader.lastReadTime,
        r = Date.now() - this._lastSocketTimeoutTime;
      if (n >= 2e4 && a >= 2e4 && r >= 2e4 && !this._loadEstimator.hasHighLoad()) {
        this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
          unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
          timeSinceOldestUnacknowledgedMsg: n,
          timeSinceLastReceivedSomeData: a
        });
        return;
      }
      const s = Math.max(2e4 - n, 2e4 - a, 2e4 - r, 500);
      this._outgoingAckTimeout = setTimeout(() => {
        this._outgoingAckTimeout = null, this._recvAckCheck();
      }, s);
    }
    _sendAck() {
      if (this._incomingMsgId <= this._incomingAckId) return;
      this._incomingAckId = this._incomingMsgId;
      const e = new Ns(3, 0, this._incomingAckId, Ci());
      this._socketWriter.write(e);
    }
    _sendKeepAlive() {
      this._incomingAckId = this._incomingMsgId;
      const e = new Ns(9, 0, this._incomingAckId, Ci());
      this._socketWriter.write(e);
    }
  };
T();
import "crypto";
import "net";
import { tmpdir as cEe } from "os";
import { createDeflateRaw as dEe, createInflateRaw as uEe } from "zlib";
T();
var tt = [];
for (let e = 0; e < 256; e++) tt.push(e.toString(16).padStart(2, "0"));
var qn = (function () {
    if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
    const e = new Uint8Array(16);
    return function () {
      crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
      let a = 0,
        r = "";
      return r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r += "-", r += tt[e[a++]], r += tt[e[a++]], r += "-", r += tt[e[a++]], r += tt[e[a++]], r += "-", r += tt[e[a++]], r += tt[e[a++]], r += "-", r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r += tt[e[a++]], r;
    };
  })(),
  pEe = 3e4,
  Pp = class {
    constructor(e, n = "") {
      this._canWrite = !0, this.debugLabel = n, this.socket = e, this.traceSocketEvent("created", {
        type: "NodeSocket"
      }), this._errorListener = r => {
        if (this.traceSocketEvent("error", {
          code: r?.code,
          message: r?.message
        }), r) {
          if (r.code === "EPIPE") return;
          On(r);
        }
      }, this.socket.on("error", this._errorListener);
      let a;
      this._closeListener = r => {
        this.traceSocketEvent("close", {
          hadError: r
        }), this._canWrite = !1, a && clearTimeout(a);
      }, this.socket.on("close", this._closeListener), this._endListener = () => {
        this.traceSocketEvent("nodeEndReceived"), this._canWrite = !1, a = setTimeout(() => e.destroy(), pEe);
      }, this.socket.on("end", this._endListener);
    }
    traceSocketEvent(e, n) {
      qh.traceSocketEvent(this.socket, this.debugLabel, e, n);
    }
    dispose() {
      this.socket.off("error", this._errorListener), this.socket.off("close", this._closeListener), this.socket.off("end", this._endListener), this.socket.destroy();
    }
    onData(e) {
      const n = a => {
        this.traceSocketEvent("read", a), e($.wrap(a));
      };
      return this.socket.on("data", n), {
        dispose: () => this.socket.off("data", n)
      };
    }
    onClose(e) {
      const n = a => {
        e({
          type: 0,
          hadError: a,
          error: void 0
        });
      };
      return this.socket.on("close", n), {
        dispose: () => this.socket.off("close", n)
      };
    }
    onEnd(e) {
      const n = () => {
        e();
      };
      return this.socket.on("end", n), {
        dispose: () => this.socket.off("end", n)
      };
    }
    write(e) {
      if (!(this.socket.destroyed || !this._canWrite)) try {
        this.traceSocketEvent("write", e), this.socket.write(e.buffer, n => {
          if (n) {
            if (n.code === "EPIPE") return;
            On(n);
          }
        });
      } catch (n) {
        if (n.code === "EPIPE") return;
        On(n);
      }
    }
    end() {
      this.traceSocketEvent("nodeEndSent"), this.socket.end();
    }
    drain() {
      return this.traceSocketEvent("nodeDrainBegin"), new Promise((e, n) => {
        if (this.socket.bufferSize === 0) {
          this.traceSocketEvent("nodeDrainEnd"), e();
          return;
        }
        const a = () => {
          this.socket.off("close", a), this.socket.off("end", a), this.socket.off("error", a), this.socket.off("timeout", a), this.socket.off("drain", a), this.traceSocketEvent("nodeDrainEnd"), e();
        };
        this.socket.on("close", a), this.socket.on("end", a), this.socket.on("error", a), this.socket.on("timeout", a), this.socket.on("drain", a);
      });
    }
  },
  _Ee = class extends pe {
    constructor(e, n, a, r) {
      super(), this._onData = this._register(new w()), this._onClose = this._register(new w()), this._writeQueueIdleListener = this._register(new va()), this._isEnded = !1, this._state = {
        state: 1,
        readLen: 2,
        fin: 0,
        compressed: !1,
        firstFrameOfMessage: !0,
        mask: 0,
        opcode: 0
      }, this.socket = e, this.traceSocketEvent("created", {
        type: "WebSocketNodeSocket",
        permessageDeflate: n,
        inflateBytesLength: a?.byteLength || 0,
        recordInflateBytes: r
      }), this._flowManager = this._register(new TEe(this, n, a, r, this._onData, (s, o) => this._write(s, o))), this._register(this._flowManager.onError(s => {
        console.error(s), On(s), this._onClose.fire({
          type: 0,
          hadError: !0,
          error: s
        });
      })), this._incomingData = new zF(), this._register(this.socket.onData(s => this._acceptChunk(s))), this._register(this.socket.onClose(async s => {
        this._flowManager.isProcessingReadQueue() && (await De.toPromise(this._flowManager.onDidFinishProcessingReadQueue)), this._onClose.fire(s);
      }));
    }
    get permessageDeflate() {
      return this._flowManager.permessageDeflate;
    }
    get recordedInflateBytes() {
      return this._flowManager.recordedInflateBytes;
    }
    setRecordInflateBytes(e) {
      this._flowManager.setRecordInflateBytes(e);
    }
    traceSocketEvent(e, n) {
      this.socket.traceSocketEvent(e, n);
    }
    dispose() {
      this._flowManager.isProcessingWriteQueue() ? this._writeQueueIdleListener.value = this._flowManager.onDidFinishProcessingWriteQueue(() => {
        this.dispose();
      }) : (this.socket.dispose(), super.dispose());
    }
    onData(e) {
      return this._onData.event(e);
    }
    onClose(e) {
      return this._onClose.event(e);
    }
    onEnd(e) {
      return this.socket.onEnd(e);
    }
    write(e) {
      let n = 0;
      for (; n < e.byteLength;) this._flowManager.writeMessage(e.slice(n, Math.min(n + 262144, e.byteLength)), {
        compressed: !0,
        opcode: 2
      }), n += 262144;
    }
    _write(e, {
      compressed: n,
      opcode: a
    }) {
      if (this._isEnded) return;
      this.traceSocketEvent("webSocketNodeSocketWrite", e);
      let r = 2;
      e.byteLength < 126 ? r += 0 : e.byteLength < 2 ** 16 ? r += 2 : r += 8;
      const s = $.alloc(r),
        o = n ? 64 : 0,
        i = a & 15;
      if (s.writeUInt8(128 | o | i, 0), e.byteLength < 126) s.writeUInt8(e.byteLength, 1);else if (e.byteLength < 2 ** 16) {
        s.writeUInt8(126, 1);
        let l = 1;
        s.writeUInt8(e.byteLength >>> 8 & 255, ++l), s.writeUInt8(e.byteLength >>> 0 & 255, ++l);
      } else {
        s.writeUInt8(127, 1);
        let l = 1;
        s.writeUInt8(0, ++l), s.writeUInt8(0, ++l), s.writeUInt8(0, ++l), s.writeUInt8(0, ++l), s.writeUInt8(e.byteLength >>> 24 & 255, ++l), s.writeUInt8(e.byteLength >>> 16 & 255, ++l), s.writeUInt8(e.byteLength >>> 8 & 255, ++l), s.writeUInt8(e.byteLength >>> 0 & 255, ++l);
      }
      this.socket.write($.concat([s, e]));
    }
    end() {
      this._isEnded = !0, this.socket.end();
    }
    _acceptChunk(e) {
      if (e.byteLength !== 0) {
        for (this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) if (this._state.state === 1) {
          const n = this._incomingData.peek(this._state.readLen),
            a = n.readUInt8(0),
            r = (a & 128) >>> 7,
            s = (a & 64) >>> 6,
            o = a & 15,
            i = n.readUInt8(1),
            l = (i & 128) >>> 7,
            m = i & 127;
          this._state.state = 2, this._state.readLen = 2 + (l ? 4 : 0) + (m === 126 ? 2 : 0) + (m === 127 ? 8 : 0), this._state.fin = r, this._state.firstFrameOfMessage && (this._state.compressed = !!s), this._state.firstFrameOfMessage = !!r, this._state.mask = 0, this._state.opcode = o, this.traceSocketEvent("webSocketNodeSocketPeekedHeader", {
            headerSize: this._state.readLen,
            compressed: this._state.compressed,
            fin: this._state.fin,
            opcode: this._state.opcode
          });
        } else if (this._state.state === 2) {
          const n = this._incomingData.read(this._state.readLen),
            a = n.readUInt8(1),
            r = (a & 128) >>> 7;
          let s = a & 127,
            o = 1;
          s === 126 ? s = n.readUInt8(++o) * 2 ** 8 + n.readUInt8(++o) : s === 127 && (s = n.readUInt8(++o) * 0 + n.readUInt8(++o) * 0 + n.readUInt8(++o) * 0 + n.readUInt8(++o) * 0 + n.readUInt8(++o) * 2 ** 24 + n.readUInt8(++o) * 2 ** 16 + n.readUInt8(++o) * 2 ** 8 + n.readUInt8(++o));
          let i = 0;
          r && (i = n.readUInt8(++o) * 2 ** 24 + n.readUInt8(++o) * 2 ** 16 + n.readUInt8(++o) * 2 ** 8 + n.readUInt8(++o)), this._state.state = 3, this._state.readLen = s, this._state.mask = i, this.traceSocketEvent("webSocketNodeSocketPeekedHeader", {
            bodySize: this._state.readLen,
            compressed: this._state.compressed,
            fin: this._state.fin,
            mask: this._state.mask,
            opcode: this._state.opcode
          });
        } else if (this._state.state === 3) {
          const n = this._incomingData.read(this._state.readLen);
          this.traceSocketEvent("webSocketNodeSocketReadData", n), vEe(n, this._state.mask), this.traceSocketEvent("webSocketNodeSocketUnmaskedData", n), this._state.state = 1, this._state.readLen = 2, this._state.mask = 0, this._state.opcode <= 2 ? this._flowManager.acceptFrame(n, this._state.compressed, !!this._state.fin) : this._state.opcode === 9 && this._flowManager.writeMessage(n, {
            compressed: !1,
            opcode: 10
          });
        }
      }
    }
    async drain() {
      this.traceSocketEvent("webSocketNodeSocketDrainBegin"), this._flowManager.isProcessingWriteQueue() && (await De.toPromise(this._flowManager.onDidFinishProcessingWriteQueue)), await this.socket.drain(), this.traceSocketEvent("webSocketNodeSocketDrainEnd");
    }
  },
  TEe = class extends pe {
    constructor(e, n, a, r, s, o) {
      super(), this._tracer = e, this._onData = s, this._writeFn = o, this._onError = this._register(new w()), this.onError = this._onError.event, this._writeQueue = [], this._readQueue = [], this._onDidFinishProcessingReadQueue = this._register(new w()), this.onDidFinishProcessingReadQueue = this._onDidFinishProcessingReadQueue.event, this._onDidFinishProcessingWriteQueue = this._register(new w()), this.onDidFinishProcessingWriteQueue = this._onDidFinishProcessingWriteQueue.event, this._isProcessingWriteQueue = !1, this._isProcessingReadQueue = !1, n ? (this._zlibInflateStream = this._register(new gEe(this._tracer, r, a, {
        windowBits: 15
      })), this._zlibDeflateStream = this._register(new kEe(this._tracer, {
        windowBits: 15
      })), this._register(this._zlibInflateStream.onError(i => this._onError.fire(i))), this._register(this._zlibDeflateStream.onError(i => this._onError.fire(i)))) : (this._zlibInflateStream = null, this._zlibDeflateStream = null);
    }
    get permessageDeflate() {
      return !!(this._zlibInflateStream && this._zlibDeflateStream);
    }
    get recordedInflateBytes() {
      return this._zlibInflateStream ? this._zlibInflateStream.recordedInflateBytes : $.alloc(0);
    }
    setRecordInflateBytes(e) {
      this._zlibInflateStream?.setRecordInflateBytes(e);
    }
    writeMessage(e, n) {
      this._writeQueue.push({
        data: e,
        options: n
      }), this._processWriteQueue();
    }
    async _processWriteQueue() {
      if (!this._isProcessingWriteQueue) {
        for (this._isProcessingWriteQueue = !0; this._writeQueue.length > 0;) {
          const {
            data: e,
            options: n
          } = this._writeQueue.shift();
          if (this._zlibDeflateStream && n.compressed) {
            const a = await this._deflateMessage(this._zlibDeflateStream, e);
            this._writeFn(a, n);
          } else this._writeFn(e, {
            ...n,
            compressed: !1
          });
        }
        this._isProcessingWriteQueue = !1, this._onDidFinishProcessingWriteQueue.fire();
      }
    }
    isProcessingWriteQueue() {
      return this._isProcessingWriteQueue;
    }
    _deflateMessage(e, n) {
      return new Promise((a, r) => {
        e.write(n), e.flush(s => a(s));
      });
    }
    acceptFrame(e, n, a) {
      this._readQueue.push({
        data: e,
        isCompressed: n,
        isLastFrameOfMessage: a
      }), this._processReadQueue();
    }
    async _processReadQueue() {
      if (!this._isProcessingReadQueue) {
        for (this._isProcessingReadQueue = !0; this._readQueue.length > 0;) {
          const e = this._readQueue.shift();
          if (this._zlibInflateStream && e.isCompressed) {
            const n = await this._inflateFrame(this._zlibInflateStream, e.data, e.isLastFrameOfMessage);
            this._onData.fire(n);
          } else this._onData.fire(e.data);
        }
        this._isProcessingReadQueue = !1, this._onDidFinishProcessingReadQueue.fire();
      }
    }
    isProcessingReadQueue() {
      return this._isProcessingReadQueue;
    }
    _inflateFrame(e, n, a) {
      return new Promise((r, s) => {
        e.write(n), a && e.write($.fromByteArray([0, 0, 255, 255])), e.flush(o => r(o));
      });
    }
  },
  gEe = class extends pe {
    constructor(e, n, a, r) {
      super(), this._tracer = e, this._onError = this._register(new w()), this.onError = this._onError.event, this._recordedInflateBytes = [], this._pendingInflateData = [], this._recordInflateBytes = n, this._zlibInflate = uEe(r), this._zlibInflate.on("error", s => {
        this._tracer.traceSocketEvent("zlibInflateError", {
          message: s?.message,
          code: s?.code
        }), this._onError.fire(s);
      }), this._zlibInflate.on("data", s => {
        this._tracer.traceSocketEvent("zlibInflateData", s), this._pendingInflateData.push($.wrap(s));
      }), a && (this._tracer.traceSocketEvent("zlibInflateInitialWrite", a.buffer), this._zlibInflate.write(a.buffer), this._zlibInflate.flush(() => {
        this._tracer.traceSocketEvent("zlibInflateInitialFlushFired"), this._pendingInflateData.length = 0;
      }));
    }
    get recordedInflateBytes() {
      return this._recordInflateBytes ? $.concat(this._recordedInflateBytes) : $.alloc(0);
    }
    write(e) {
      this._recordInflateBytes && this._recordedInflateBytes.push(e.clone()), this._tracer.traceSocketEvent("zlibInflateWrite", e), this._zlibInflate.write(e.buffer);
    }
    setRecordInflateBytes(e) {
      this._recordInflateBytes = e, e || (this._recordedInflateBytes.length = 0);
    }
    flush(e) {
      this._zlibInflate.flush(() => {
        this._tracer.traceSocketEvent("zlibInflateFlushFired");
        const n = $.concat(this._pendingInflateData);
        this._pendingInflateData.length = 0, e(n);
      });
    }
    dispose() {
      this._recordedInflateBytes.length = 0, this._pendingInflateData.length = 0;
      try {
        this._zlibInflate.close();
      } catch {}
      super.dispose();
    }
  },
  kEe = class extends pe {
    constructor(e, n) {
      super(), this._tracer = e, this._onError = this._register(new w()), this.onError = this._onError.event, this._pendingDeflateData = [], this._zlibDeflate = dEe({
        windowBits: 15
      }), this._zlibDeflate.on("error", a => {
        this._tracer.traceSocketEvent("zlibDeflateError", {
          message: a?.message,
          code: a?.code
        }), this._onError.fire(a);
      }), this._zlibDeflate.on("data", a => {
        this._tracer.traceSocketEvent("zlibDeflateData", a), this._pendingDeflateData.push($.wrap(a));
      });
    }
    write(e) {
      this._tracer.traceSocketEvent("zlibDeflateWrite", e.buffer), this._zlibDeflate.write(e.buffer);
    }
    flush(e) {
      this._zlibDeflate.flush(2, () => {
        this._tracer.traceSocketEvent("zlibDeflateFlushFired");
        let n = $.concat(this._pendingDeflateData);
        this._pendingDeflateData.length = 0, n = n.slice(0, n.byteLength - 4), e(n);
      });
    }
    dispose() {
      this._pendingDeflateData.length = 0;
      try {
        this._zlibDeflate.close();
      } catch {}
      super.dispose();
    }
  };
function vEe(e, n) {
  if (n === 0) return;
  const a = e.byteLength >>> 2;
  for (let m = 0; m < a; m++) {
    const d = e.readUInt32BE(m * 4);
    e.writeUInt32BE(d ^ n, m * 4);
  }
  const r = a * 4,
    s = e.byteLength - r,
    o = n >>> 24 & 255,
    i = n >>> 16 & 255,
    l = n >>> 8 & 255;
  s >= 1 && e.writeUInt8(e.readUInt8(r) ^ o, r), s >= 2 && e.writeUInt8(e.readUInt8(r + 1) ^ i, r + 1), s >= 3 && e.writeUInt8(e.readUInt8(r + 2) ^ l, r + 2);
}
var JF = process.env.XDG_RUNTIME_DIR,
  hEe = {
    [lh.Linux]: 107,
    [lh.Mac]: 103
  };
function fEe() {
  const e = qn();
  if (process.platform === "win32") return `\\\\.\\pipe\\vscode-ipc-${e}-sock`;
  const n = process.platform !== "darwin" && JF ? JF : cEe(),
    a = hEe[Tke];
  let r = e;
  if (typeof a == "number") {
    const s = Math.max(0, a - 1 - dn(n, "vscode-ipc-.sock").length);
    s < r.length && (r = r.slice(0, s));
  }
  return dn(n, `vscode-ipc-${r}.sock`);
}
T(), T();
function Rn(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const n = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([a, r]) => {
    n[a] = r && typeof r == "object" ? Rn(r) : r;
  }), n;
}
function QF(e) {
  if (!e || typeof e != "object") return e;
  const n = [e];
  for (; n.length > 0;) {
    const a = n.shift();
    Object.freeze(a);
    for (const r in a) if (ZF.call(a, r)) {
      const s = a[r];
      typeof s == "object" && !Object.isFrozen(s) && !gve(s) && n.push(s);
    }
  }
  return e;
}
var ZF = Object.prototype.hasOwnProperty;
function Hh(e, n) {
  return AN(e, n, new Set());
}
function AN(e, n, a) {
  if (pa(e)) return e;
  const r = n(e);
  if (typeof r < "u") return r;
  if (Array.isArray(e)) {
    const s = [];
    for (const o of e) s.push(AN(o, n, a));
    return s;
  }
  if (Hn(e)) {
    if (a.has(e)) throw new Error("Cannot clone recursive data-structure");
    a.add(e);
    const s = {};
    for (const o in e) ZF.call(e, o) && (s[o] = AN(e[o], n, a));
    return a.delete(e), s;
  }
  return e;
}
function Zr(e, n, a = !0) {
  return Hn(e) ? (Hn(n) && Object.keys(n).forEach(r => {
    r in e ? a && (Hn(e[r]) && Hn(n[r]) ? Zr(e[r], n[r], a) : e[r] = n[r]) : e[r] = n[r];
  }), e) : n;
}
function Kt(e, n) {
  if (e === n) return !0;
  if (e == null || n === null || n === void 0 || typeof e != typeof n || typeof e != "object" || Array.isArray(e) !== Array.isArray(n)) return !1;
  let a, r;
  if (Array.isArray(e)) {
    if (e.length !== n.length) return !1;
    for (a = 0; a < e.length; a++) if (!Kt(e[a], n[a])) return !1;
  } else {
    const s = [];
    for (r in e) s.push(r);
    s.sort();
    const o = [];
    for (r in n) o.push(r);
    if (o.sort(), !Kt(s, o)) return !1;
    for (a = 0; a < s.length; a++) if (!Kt(e[s[a]], n[s[a]])) return !1;
  }
  return !0;
}
function e5(e) {
  const n = new Set();
  return JSON.stringify(e, (a, r) => {
    if (Hn(r) || Array.isArray(r)) {
      if (n.has(r)) return "[Circular]";
      n.add(r);
    }
    return typeof r == "bigint" ? `[BigInt ${r.toString()}]` : r;
  });
}
function n5(e, n) {
  const a = n.toLowerCase(),
    r = Object.keys(e).find(s => s.toLowerCase() === a);
  return r ? e[r] : e[n];
}
function a5(e, n) {
  const a = Object.create(null);
  for (const [r, s] of Object.entries(e)) n(r, s) && (a[r] = s);
  return a;
}
T();
var xc = (e => (e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible", e))(xc || {});
T();
var Io = (e => (e[e.MAX_SAFE_SMALL_INTEGER = 1073741824] = "MAX_SAFE_SMALL_INTEGER", e[e.MIN_SAFE_SMALL_INTEGER = -1073741824] = "MIN_SAFE_SMALL_INTEGER", e[e.MAX_UINT_8 = 255] = "MAX_UINT_8", e[e.MAX_UINT_16 = 65535] = "MAX_UINT_16", e[e.MAX_UINT_32 = 4294967295] = "MAX_UINT_32", e[e.UNICODE_SUPPLEMENTARY_PLANE_BEGIN = 65536] = "UNICODE_SUPPLEMENTARY_PLANE_BEGIN", e))(Io || {});
function t5(e) {
  return e < 0 ? 0 : e > 255 ? 255 : e | 0;
}
function Bc(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}
T();
var r5 = {
  tabSize: 4,
  indentSize: 4,
  insertSpaces: !0,
  detectIndentation: !0,
  trimAutoWhitespace: !0,
  largeFileOptimizations: !0,
  bracketPairColorizationOptions: {
    enabled: !0,
    independentColorPoolPerBracketType: !1
  }
};
T();
var s5 = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
function EEe(e = "") {
  let n = "(-?\\d*\\.\\d\\w*)|([^";
  for (const a of s5) e.indexOf(a) >= 0 || (n += "\\" + a);
  return n += "\\s]+)", new RegExp(n, "g");
}
var REe = EEe();
function o5(e) {
  let n = REe;
  if (e && e instanceof RegExp) if (e.global) n = e;else {
    let a = "g";
    e.ignoreCase && (a += "i"), e.multiline && (a += "m"), e.unicode && (a += "u"), n = new RegExp(e.source, a);
  }
  return n.lastIndex = 0, n;
}
var i5 = new yp();
i5.unshift({
  maxLen: 1e3,
  windowSize: 15,
  timeBudget: 150
});
function l5(e, n, a, r, s) {
  if (n = o5(n), s || (s = Yr.first(i5)), a.length > s.maxLen) {
    let d = e - s.maxLen / 2;
    return d < 0 ? d = 0 : r += d, a = a.substring(d, e + s.maxLen / 2), l5(e, n, a, r, s);
  }
  const o = Date.now(),
    i = e - 1 - r;
  let l = -1,
    m = null;
  for (let d = 1; !(Date.now() - o >= s.timeBudget); d++) {
    const u = i - s.windowSize * d;
    n.lastIndex = Math.max(0, u);
    const p = SEe(n, a, i, l);
    if (!p && m || (m = p, u <= 0)) break;
    l = u;
  }
  if (m) {
    const d = {
      word: m[0],
      startColumn: r + 1 + m.index,
      endColumn: r + 1 + m.index + m[0].length
    };
    return n.lastIndex = 0, d;
  }
  return null;
}
function SEe(e, n, a, r) {
  let s;
  for (; s = e.exec(n);) {
    const o = s.index || 0;
    if (o <= a && e.lastIndex >= a) return s;
    if (r > 0 && o > r) return null;
  }
  return null;
}