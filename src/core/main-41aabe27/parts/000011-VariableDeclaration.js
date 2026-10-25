var V0,
  WT,
  g6,
  Ns,
  BT,
  GT,
  $0,
  f6,
  ad,
  _6,
  v6,
  VT,
  T6,
  k6,
  S6 = g({
    "ipc.net.js"() {
      "use strict";

      p(), at(), re(), j(), es(), (e => {
        e.enableDiagnostics = !1, e.records = [];
        const t = new WeakMap();
        let n = 0;
        function r(i, a) {
          if (!t.has(i)) {
            const o = String(++n);
            t.set(i, o);
          }
          return t.get(i);
        }
        function s(i, a, o, l) {
          if (!e.enableDiagnostics) return;
          const d = r(i, a);
          if (l instanceof ie || l instanceof Uint8Array || l instanceof ArrayBuffer || ArrayBuffer.isView(l)) {
            const u = ie.alloc(l.byteLength);
            u.set(l), e.records.push({
              timestamp: Date.now(),
              id: d,
              label: a,
              type: o,
              buff: u
            });
          } else e.records.push({
            timestamp: Date.now(),
            id: d,
            label: a,
            type: o,
            data: l
          });
        }
        e.traceSocketEvent = s;
      })(V0 || (V0 = {})), WT = null, g6 = class {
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
          if (e === 0) return to();
          if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
          if (this._chunks[0].byteLength === e) {
            const i = this._chunks[0];
            return t && (this._chunks.shift(), this._totalLength -= e), i;
          }
          if (this._chunks[0].byteLength > e) {
            const i = this._chunks[0].slice(0, e);
            return t && (this._chunks[0] = this._chunks[0].slice(e), this._totalLength -= e), i;
          }
          const n = ie.alloc(e);
          let r = 0,
            s = 0;
          for (; e > 0;) {
            const i = this._chunks[s];
            if (i.byteLength > e) {
              const a = i.slice(0, e);
              n.set(a, r), r += e, t && (this._chunks[s] = i.slice(e), this._totalLength -= e), e -= e;
            } else n.set(i, r), r += i.byteLength, t ? (this._chunks.shift(), this._totalLength -= i.byteLength) : s++, e -= i.byteLength;
          }
          return n;
        }
      }, Ns = class {
        constructor(e, t, n, r) {
          this.type = e, this.id = t, this.ack = n, this.data = r, this.writtenTime = 0;
        }
        get size() {
          return this.data.byteLength;
        }
      }, BT = class extends Y {
        constructor(e) {
          super(), this._onMessage = this._register(new N()), this.onMessage = this._onMessage.event, this._state = {
            readHead: !0,
            readLen: 13,
            messageType: 0,
            id: 0,
            ack: 0
          }, this._socket = e, this._isDisposed = !1, this._incomingData = new g6(), this._register(this._socket.onData(t => this.acceptChunk(t))), this.lastReadTime = Date.now();
        }
        acceptChunk(e) {
          if (!(!e || e.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) {
            const t = this._incomingData.read(this._state.readLen);
            if (this._state.readHead) this._state.readHead = !1, this._state.readLen = t.readUInt32BE(9), this._state.messageType = t.readUInt8(0), this._state.id = t.readUInt32BE(1), this._state.ack = t.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
              messageType: h6(this._state.messageType),
              id: this._state.id,
              ack: this._state.ack,
              messageSize: this._state.readLen
            });else {
              const n = this._state.messageType,
                r = this._state.id,
                s = this._state.ack;
              if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", t), this._onMessage.fire(new Ns(n, r, s, t)), this._isDisposed) break;
            }
          }
        }
        readEntireBuffer() {
          return this._incomingData.read(this._incomingData.byteLength);
        }
        dispose() {
          this._isDisposed = !0, super.dispose();
        }
      }, GT = class {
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
          const t = ie.alloc(13);
          t.writeUInt8(e.type, 0), t.writeUInt32BE(e.id, 1), t.writeUInt32BE(e.ack, 5), t.writeUInt32BE(e.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
            messageType: h6(e.type),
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
          const e = ie.concat(this._data, this._totalLength);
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
      }, $0 = class extends Y {
        constructor(e) {
          super(), this._onMessage = this._register(new N()), this.onMessage = this._onMessage.event, this._onDidDispose = this._register(new N()), this.onDidDispose = this._onDidDispose.event, this._socket = e, this._socketWriter = this._register(new GT(this._socket)), this._socketReader = this._register(new BT(this._socket)), this._register(this._socketReader.onMessage(t => {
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
          this._socketWriter.write(new Ns(1, 0, 0, e));
        }
      }, f6 = class C5e extends B0 {
        constructor(t, n, r = null) {
          super(t, n, r), this.protocol = t;
        }
        static fromSocket(t, n) {
          return new C5e(new $0(t), n);
        }
        get onDidDispose() {
          return this.protocol.onDidDispose;
        }
        dispose() {
          super.dispose();
          const t = this.protocol.getSocket();
          this.protocol.sendDisconnect(), this.protocol.dispose(), t.end();
        }
      }, ad = class {
        constructor() {
          this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new N({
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
      }, _6 = class {
        constructor(e) {
          this.data = e, this.next = null;
        }
      }, v6 = class {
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
          const t = new _6(e);
          if (!this._first) {
            this._first = t, this._last = t;
            return;
          }
          this._last.next = t, this._last = t;
        }
        clear() {
          this._first = null, this._last = null;
        }
      }, VT = class da {
        static getInstance() {
          return da._INSTANCE || (da._INSTANCE = new da()), da._INSTANCE;
        }
        constructor() {
          this.lastRuns = [];
          const t = Date.now();
          for (let n = 0; n < da._HISTORY_LENGTH; n++) this.lastRuns[n] = t - 1e3 * n;
          setInterval(() => {
            for (let n = da._HISTORY_LENGTH; n >= 1; n--) this.lastRuns[n] = this.lastRuns[n - 1];
            this.lastRuns[0] = Date.now();
          }, 1e3);
        }
        load() {
          const t = Date.now(),
            n = (1 + da._HISTORY_LENGTH) * 1e3;
          let r = 0;
          for (let s = 0; s < da._HISTORY_LENGTH; s++) t - this.lastRuns[s] <= n && r++;
          return 1 - r / da._HISTORY_LENGTH;
        }
        hasHighLoad() {
          return this.load() >= .5;
        }
      }, VT._HISTORY_LENGTH = 10, VT._INSTANCE = null, T6 = VT, k6 = class {
        constructor(e) {
          this._isSuspended = !1, this._onControlMessage = new ad(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new ad(), this.onMessage = this._onMessage.event, this._onDidDispose = new ad(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new ad(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new ad(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = e.loadEstimator ?? T6.getInstance(), this._shouldSendKeepAlive = e.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new v6(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new Te(), this._socket = e.socket, this._socketWriter = this._socketDisposables.add(new GT(this._socket)), this._socketReader = this._socketDisposables.add(new BT(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(t => this._receiveMessage(t))), this._socketDisposables.add(this._socket.onClose(t => this._onSocketClose.fire(t))), e.initialChunk && this._socketReader.acceptChunk(e.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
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
          this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new Te(), this._socket.dispose());
        }
        drain() {
          return this._socketWriter.drain();
        }
        sendDisconnect() {
          if (!this._didSendDisconnect) {
            this._didSendDisconnect = !0;
            const e = new Ns(5, 0, 0, to());
            this._socketWriter.write(e), this._socketWriter.flush();
          }
        }
        sendPause() {
          const e = new Ns(7, 0, 0, to());
          this._socketWriter.write(e);
        }
        sendResume() {
          const e = new Ns(8, 0, 0, to());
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
          this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new Te(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = e, this._socketWriter = this._socketDisposables.add(new GT(this._socket)), this._socketReader = this._socketDisposables.add(new BT(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(n => this._receiveMessage(n))), this._socketDisposables.add(this._socket.onClose(n => this._onSocketClose.fire(n))), this._socketReader.acceptChunk(t);
        }
        endAcceptReconnection() {
          if (this._isSuspended) return;
          this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
          const e = new Ns(3, 0, this._incomingAckId, to());
          this._socketWriter.write(e);
          const t = this._outgoingUnackMsg.toArray();
          for (let n = 0, r = t.length; n < r; n++) this._socketWriter.write(t[n]);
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
                  t - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = t, this._socketWriter.write(new Ns(6, 0, 0, to())));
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
                for (let n = 0, r = t.length; n < r; n++) this._socketWriter.write(t[n]);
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
          const n = new Ns(1, t, this._incomingAckId, e);
          this._outgoingUnackMsg.push(n), this._isReconnecting || (this._socketWriter.write(n), this._recvAckCheck());
        }
        sendControl(e) {
          const t = new Ns(2, 0, 0, e);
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
            r = Date.now() - this._lastSocketTimeoutTime;
          if (t >= 2e4 && n >= 2e4 && r >= 2e4 && !this._loadEstimator.hasHighLoad()) {
            this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
              unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
              timeSinceOldestUnacknowledgedMsg: t,
              timeSinceLastReceivedSomeData: n
            });
            return;
          }
          const s = Math.max(2e4 - t, 2e4 - n, 2e4 - r, 500);
          this._outgoingAckTimeout = setTimeout(() => {
            this._outgoingAckTimeout = null, this._recvAckCheck();
          }, s);
        }
        _sendAck() {
          if (this._incomingMsgId <= this._incomingAckId) return;
          this._incomingAckId = this._incomingMsgId;
          const e = new Ns(3, 0, this._incomingAckId, to());
          this._socketWriter.write(e);
        }
        _sendKeepAlive() {
          this._incomingAckId = this._incomingMsgId;
          const e = new Ns(9, 0, this._incomingAckId, to());
          this._socketWriter.write(e);
        }
      };
    }
  });
import { createHash as z6e } from "crypto";
import { createServer as Y6e, createConnection as J6e } from "net";
import { tmpdir as X6e } from "os";
import "zlib";
function Q6e() {
  const e = St();
  if (process.platform === "win32") return `\\\\.\\pipe\\vscode-ipc-${e}-sock`;
  const t = process.platform !== "darwin" && od ? od : X6e(),
    n = j0[Zo];
  let r = e;
  if (typeof n == "number") {
    const s = Math.max(0, n - 1 - L(t, "vscode-ipc-.sock").length);
    s < r.length && (r = r.slice(0, s));
  }
  return L(t, `vscode-ipc-${r}.sock`);
}
function Z6e(e, t, n) {
  const s = z6e("sha256").update(e).digest("hex").substr(0, 8);
  if (process.platform === "win32") return `\\\\.\\pipe\\${s}-${n}-${t}-sock`;
  const i = n.substr(0, 4),
    a = t.substr(0, 6);
  let o;
  return process.platform !== "darwin" && od && !process.env.VSCODE_PORTABLE ? o = L(od, `vscode-${s}-${i}-${a}.sock`) : o = L(e, `${i}-${a}.sock`), e8e(o), o;
}
function e8e(e) {
  const t = j0[Zo];
  typeof t == "number" && e.length >= t && console.warn(`WARNING: IPC handle "${e}" is longer than ${t} chars, try a shorter --user-data-dir`);
}
function t8e(e) {
  return new Promise((t, n) => {
    const r = Y6e();
    r.on("error", n), r.listen(e, () => {
      r.removeListener("error", n), t(new w6(r));
    });
  });
}
function n8e(e, t) {
  return new Promise((n, r) => {
    const s = J6e(e, () => {
      s.removeListener("error", r), n(f6.fromSocket(new Sp(s, `ipc-client${t}`), t));
    });
    s.once("error", r);
  });
}
var y6,
  Sp,
  od,
  j0,
  w6,
  $T = g({
    "ipc.net.js"() {
      "use strict";

      p(), at(), Ge(), re(), j(), be(), oe(), Bn(), es(), S6(), y6 = 3e4, Sp = class {
        constructor(e, t = "") {
          this._canWrite = !0, this.debugLabel = t, this.socket = e, this.traceSocketEvent("created", {
            type: "NodeSocket"
          }), this._errorListener = r => {
            if (this.traceSocketEvent("error", {
              code: r?.code,
              message: r?.message
            }), r) {
              if (r.code === "EPIPE") return;
              En(r);
            }
          }, this.socket.on("error", this._errorListener);
          let n;
          this._closeListener = r => {
            this.traceSocketEvent("close", {
              hadError: r
            }), this._canWrite = !1, n && clearTimeout(n);
          }, this.socket.on("close", this._closeListener), this._endListener = () => {
            this.traceSocketEvent("nodeEndReceived"), this._canWrite = !1, n = setTimeout(() => e.destroy(), y6);
          }, this.socket.on("end", this._endListener);
        }
        traceSocketEvent(e, t) {
          V0.traceSocketEvent(this.socket, this.debugLabel, e, t);
        }
        dispose() {
          this.socket.off("error", this._errorListener), this.socket.off("close", this._closeListener), this.socket.off("end", this._endListener), this.socket.destroy();
        }
        onData(e) {
          const t = n => {
            this.traceSocketEvent("read", n), e(ie.wrap(n));
          };
          return this.socket.on("data", t), {
            dispose: () => this.socket.off("data", t)
          };
        }
        onClose(e) {
          const t = n => {
            e({
              type: 0,
              hadError: n,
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
                En(t);
              }
            });
          } catch (t) {
            if (t.code === "EPIPE") return;
            En(t);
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
            const n = () => {
              this.socket.off("close", n), this.socket.off("end", n), this.socket.off("error", n), this.socket.off("timeout", n), this.socket.off("drain", n), this.traceSocketEvent("nodeDrainEnd"), e();
            };
            this.socket.on("close", n), this.socket.on("end", n), this.socket.on("error", n), this.socket.on("timeout", n), this.socket.on("drain", n);
          });
        }
      }, od = process.env.XDG_RUNTIME_DIR, j0 = {
        [Xr.Linux]: 107,
        [Xr.Mac]: 103
      }, w6 = class I5e extends W0 {
        static toClientConnectionEvent(t) {
          const n = O.fromNodeEventEmitter(t, "connection");
          return O.map(n, r => ({
            protocol: new $0(new Sp(r, "ipc-server-connection")),
            onDidClientDisconnect: O.once(O.fromNodeEventEmitter(r, "close"))
          }));
        }
        constructor(t) {
          super(I5e.toClientConnectionEvent(t)), this.server = t;
        }
        dispose() {
          super.dispose(), this.server && (this.server.close(), this.server = null);
        }
      };
    }
  });
import yp from "electron";
var E6,
  ke,
  gr = g({
    "ipcMain.js"() {
      "use strict";

      p(), Ge(), $e(), E6 = class {
        constructor() {
          this.mapListenerToWrapper = new WeakMap();
        }
        on(e, t) {
          const n = (r, ...s) => {
            this.validateEvent(e, r) && t(r, ...s);
          };
          return this.mapListenerToWrapper.set(t, n), yp.ipcMain.on(e, n), this;
        }
        once(e, t) {
          return yp.ipcMain.once(e, (n, ...r) => {
            this.validateEvent(e, n) && t(n, ...r);
          }), this;
        }
        handle(e, t) {
          return yp.ipcMain.handle(e, (n, ...r) => this.validateEvent(e, n) ? t(n, ...r) : Promise.reject(`Invalid channel '${e}' or sender for ipcMain.handle() usage.`)), this;
        }
        removeHandler(e) {
          return yp.ipcMain.removeHandler(e), this;
        }
        removeListener(e, t) {
          const n = this.mapListenerToWrapper.get(t);
          return n && (yp.ipcMain.removeListener(e, n), this.mapListenerToWrapper.delete(t)), this;
        }
        validateEvent(e, t) {
          if (!e || !e.startsWith("vscode:") && !e.startsWith("cursor:")) return En(`Refused to handle ipcMain event for channel '${e}' because the channel is unknown.`), !1;
          const n = t.senderFrame,
            r = n?.url;
          if (!r || r === "about:blank") return !0;
          let s = "unknown";
          try {
            s = new URL(r).host;
          } catch {
            return En(`Refused to handle ipcMain event for channel '${e}' because of a malformed URL '${r}'.`), !1;
          }
          return s !== ep ? (En(`Refused to handle ipcMain event for channel '${e}' because of a bad origin of '${s}'.`), !1) : n?.parent !== null ? (En(`Refused to handle ipcMain event for channel '${e}' because sender of origin '${s}' is not a main frame.`), !1) : !0;
        }
      }, ke = new E6();
    }
  });
function b6(e) {
  const t = e.split(".", 1)[0];
  if (t === "Input") return `CDP method '${e}' is not allowed. CDP Input.* methods are focus-sensitive in Electron webviews. Use dedicated browser tools for clicks, text input, key presses, scrolling, and drag-and-drop instead.`;
  if (G6.has(t) || V6.has(e)) return `CDP method '${e}' is not allowed`;
}
var r8e,
  s8e,
  R6,
  H0,
  C6,
  q0,
  K0,
  i8e,
  I6,
  A6,
  M6,
  P6,
  a8e,
  N6,
  D6,
  z0,
  cd,
  o8e,
  O6,
  c8e,
  L6,
  U6,
  x6,
  F6,
  l8e,
  W6,
  B6,
  d8e,
  G6,
  V6,
  no = g({
    "constants.js"() {
      "use strict";

      p(), r8e = Date.now(), s8e = 1800 * 1e3, R6 = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"], H0 = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...R6, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"], C6 = "typescriptteam.native-preview", q0 = ["typescriptteam.vscode-typescript", C6], K0 = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...q0, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"], i8e = [...K0], I6 = [...H0, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"], A6 = ["anysphere.cursor-deeplink", "anysphere.cursor-mcp", "vscode.git", "vscode.github-authentication"], M6 = [...H0, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"], P6 = [...M6, ...K0], a8e = [...P6, ...I6], N6 = "cursorai.action.windowInWindowDidShow", D6 = "cursorai.action.windowInWindowDidHide", z0 = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage", cd = `${z0}.applicationUser`, o8e = `${z0}.applicationUser.subscription`, O6 = "workbench.panel.aichat.view", c8e = O6 + ".aichat.chatdata", L6 = "composer.composerHeaders", U6 = "composer.composerHeaders.migratedToTable", x6 = [.85, 1, 1.15, 1.3], F6 = "default", l8e = [F6, ...x6.map(e => `${e}`)], W6 = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"], B6 = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"], d8e = new Set([...W6, ...B6]), G6 = new Set(["Browser", "Input", "Storage", "SystemInfo", "Target", "Tethering"]), V6 = new Set(["DOM.setFileInputFiles", "Network.clearBrowserCache", "Network.clearBrowserCookies", "Network.deleteCookies", "Network.getAllCookies", "Network.getCookies", "Network.setCookie", "Network.setCookies", "Page.getNavigationHistory", "Page.navigate", "Page.navigateToHistoryEntry"]);
    }
  }),
  $6,
  j6,
  u8e = g({
    "contextmenu.js"() {
      "use strict";

      p(), $6 = "vscode:contextmenu", j6 = "vscode:onCloseContextMenu";
    }
  });
import { Menu as m8e, MenuItem as Y0, BrowserWindow as p8e } from "electron";
function h8e() {
  ke.on($6, (e, t, n, r, s) => {
    const i = H6(e, r, n);
    let a = s ? s.x : void 0,
      o = s ? s.y : void 0;
    if (typeof a == "number" && typeof o == "number") try {
      const l = p8e.fromWebContents(e.sender);
      if (l && l.contentView?.children) {
        for (const d of l.contentView.children) if (d?.webContents?.id === e.sender.id && typeof d.getBounds == "function") {
          const u = d.getBounds();
          a += u.x, o += u.y;
          break;
        }
      }
    } catch {}
    i.popup({
      x: a,
      y: o,
      positioningItem: s ? s.positioningItem : void 0,
      callback: () => {
        i && (e.sender.send(r, -1), e.sender.send(j6, t));
      }
    });
  });
}
function H6(e, t, n) {
  const r = new m8e();
  return n.forEach(s => {
    let i;
    s.type === "separator" ? i = new Y0({
      type: s.type
    }) : Array.isArray(s.submenu) ? i = new Y0({
      submenu: H6(e, t, s.submenu),
      label: s.label
    }) : i = new Y0({
      label: s.label,
      type: s.type,
      accelerator: s.accelerator,
      checked: s.checked,
      enabled: s.enabled,
      visible: s.visible,
      click: (a, o, l) => e.sender.send(t, s.id, l)
    }), r.append(i);
  }), r;
}
var g8e = g({
    "contextmenu.js"() {
      "use strict";

      p(), gr(), u8e();
    }
  }),
  q6,
  f8e = g({
    "ipc.electron.js"() {
      "use strict";

      p(), q6 = class {
        constructor(e, t) {
          this.sender = e, this.onMessage = t;
        }
        send(e) {
          try {
            this.sender.send("vscode:message", e.buffer);
          } catch {}
        }
        disconnect() {
          this.sender.send("vscode:disconnect", null);
        }
      };
    }
  });
function K6(e, t) {
  const n = O.fromNodeEventEmitter(ke, t, (s, i) => ({
      event: s,
      message: i
    })),
    r = O.filter(n, ({
      event: s
    }) => s.sender.id === e);
  return O.map(r, ({
    message: s
  }) => s && ie.wrap(s));
}