var LoadEstimator = _LoadEstimator,
  PersistentProtocol = class {
    constructor(e) {
      this._isSuspended = !1, this._onControlMessage = new BufferedEmitter(), this.onControlMessage = this._onControlMessage.event, this._onMessage = new BufferedEmitter(), this.onMessage = this._onMessage.event, this._onDidDispose = new BufferedEmitter(), this.onDidDispose = this._onDidDispose.event, this._onSocketClose = new BufferedEmitter(), this.onSocketClose = this._onSocketClose.event, this._onSocketTimeout = new BufferedEmitter(), this.onSocketTimeout = this._onSocketTimeout.event, this._loadEstimator = e.loadEstimator ?? LoadEstimator.getInstance(), this._shouldSendKeepAlive = e.sendKeepAlive ?? !0, this._isReconnecting = !1, this._outgoingUnackMsg = new Queue2(), this._outgoingMsgId = 0, this._outgoingAckId = 0, this._outgoingAckTimeout = null, this._incomingMsgId = 0, this._incomingAckId = 0, this._incomingMsgLastTime = 0, this._incomingAckTimeout = null, this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socketDisposables = new DisposableStore(), this._socket = e.socket, this._socketWriter = this._socketDisposables.add(new ProtocolWriter(this._socket)), this._socketReader = this._socketDisposables.add(new ProtocolReader(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(a => this._receiveMessage(a))), this._socketDisposables.add(this._socket.onClose(a => this._onSocketClose.fire(a))), e.initialChunk && this._socketReader.acceptChunk(e.initialChunk), this._keepAliveInterval = null, this._startKeepAlive();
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
      this._isSuspended || (this._isSuspended = !0, this._isReconnecting = !0, this._stopKeepAlive(), this._outgoingAckTimeout && (clearTimeout(this._outgoingAckTimeout), this._outgoingAckTimeout = null), this._incomingAckTimeout && (clearTimeout(this._incomingAckTimeout), this._incomingAckTimeout = null), this._socketDisposables.dispose(), this._socketDisposables = new DisposableStore(), this._socket.dispose());
    }
    drain() {
      return this._socketWriter.drain();
    }
    sendDisconnect() {
      if (!this._didSendDisconnect) {
        this._didSendDisconnect = !0;
        const e = new ProtocolMessage(5, 0, 0, getEmptyBuffer());
        this._socketWriter.write(e), this._socketWriter.flush();
      }
    }
    sendPause() {
      const e = new ProtocolMessage(7, 0, 0, getEmptyBuffer());
      this._socketWriter.write(e);
    }
    sendResume() {
      const e = new ProtocolMessage(8, 0, 0, getEmptyBuffer());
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
      const a = this._outgoingUnackMsg.toArray();
      for (const n of a) e += n.data.byteLength;
      return {
        messageCount: a.length,
        byteSize: e
      };
    }
    getMillisSinceLastIncomingData() {
      return Date.now() - this._socketReader.lastReadTime;
    }
    beginAcceptReconnection(e, a) {
      this._isReconnecting = !0, this._isSuspended = !1, this._socketDisposables.dispose(), this._socketDisposables = new DisposableStore(), this._onControlMessage.flushBuffer(), this._onSocketClose.flushBuffer(), this._onSocketTimeout.flushBuffer(), this._socket.dispose(), this._lastReplayRequestTime = 0, this._lastSocketTimeoutTime = Date.now(), this._socket = e, this._socketWriter = this._socketDisposables.add(new ProtocolWriter(this._socket)), this._socketReader = this._socketDisposables.add(new ProtocolReader(this._socket)), this._socketDisposables.add(this._socketReader.onMessage(n => this._receiveMessage(n))), this._socketDisposables.add(this._socket.onClose(n => this._onSocketClose.fire(n))), this._socketReader.acceptChunk(a);
    }
    endAcceptReconnection() {
      if (this._isSuspended) return;
      this._isReconnecting = !1, this._startKeepAlive(), this._incomingAckId = this._incomingMsgId;
      const e = new ProtocolMessage(3, 0, this._incomingAckId, getEmptyBuffer());
      this._socketWriter.write(e);
      const a = this._outgoingUnackMsg.toArray();
      for (let n = 0, t = a.length; n < t; n++) this._socketWriter.write(a[n]);
      this._recvAckCheck();
    }
    acceptDisconnect() {
      this._onDidDispose.fire();
    }
    _receiveMessage(e) {
      if (e.ack > this._outgoingAckId) {
        this._outgoingAckId = e.ack;
        do {
          const a = this._outgoingUnackMsg.peek();
          if (a && a.id <= e.ack) this._outgoingUnackMsg.pop();else break;
        } while (!0);
      }
      switch (e.type) {
        case 0:
          break;
        case 1:
          {
            if (e.id > this._incomingMsgId) if (e.id !== this._incomingMsgId + 1) {
              const a = Date.now();
              a - this._lastReplayRequestTime > 1e4 && (this._lastReplayRequestTime = a, this._socketWriter.write(new ProtocolMessage(6, 0, 0, getEmptyBuffer())));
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
            const a = this._outgoingUnackMsg.toArray();
            for (let n = 0, t = a.length; n < t; n++) this._socketWriter.write(a[n]);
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
      const a = ++this._outgoingMsgId;
      this._incomingAckId = this._incomingMsgId;
      const n = new ProtocolMessage(1, a, this._incomingAckId, e);
      this._outgoingUnackMsg.push(n), this._isReconnecting || (this._socketWriter.write(n), this._recvAckCheck());
    }
    sendControl(e) {
      const a = new ProtocolMessage(2, 0, 0, e);
      this._socketWriter.write(a);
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
        a = Date.now() - e.writtenTime,
        n = Date.now() - this._socketReader.lastReadTime,
        t = Date.now() - this._lastSocketTimeoutTime;
      if (a >= 2e4 && n >= 2e4 && t >= 2e4 && !this._loadEstimator.hasHighLoad()) {
        this._lastSocketTimeoutTime = Date.now(), this._onSocketTimeout.fire({
          unacknowledgedMsgCount: this._outgoingUnackMsg.length(),
          timeSinceOldestUnacknowledgedMsg: a,
          timeSinceLastReceivedSomeData: n
        });
        return;
      }
      const s = Math.max(2e4 - a, 2e4 - n, 2e4 - t, 500);
      this._outgoingAckTimeout = setTimeout(() => {
        this._outgoingAckTimeout = null, this._recvAckCheck();
      }, s);
    }
    _sendAck() {
      if (this._incomingMsgId <= this._incomingAckId) return;
      this._incomingAckId = this._incomingMsgId;
      const e = new ProtocolMessage(3, 0, this._incomingAckId, getEmptyBuffer());
      this._socketWriter.write(e);
    }
    _sendKeepAlive() {
      this._incomingAckId = this._incomingMsgId;
      const e = new ProtocolMessage(9, 0, this._incomingAckId, getEmptyBuffer());
      this._socketWriter.write(e);
    }
  },
  IRemoteSocketFactoryService = createDecorator("remoteSocketFactoryService"),
  REMOTE_SOCKET_FACTORY_MISSING_ERROR_CODE = "RemoteSocketFactoryMissing";
function bcOrPodIdFromAuthority(e) {
  if (!e) return;
  const a = e.split("+");
  if (a.length < 2) return;
  const n = a[0];
  if (!n || n !== "background-composer") return;
  const t = a[1];
  if (t) return t;
}
var CURSOR_SOCKET_CLOSE_ERROR_CODE_TRANSIENT = "CursorSocketTransient",
  DEFAULT_RECONNECT_TIMEOUT_MS = 30 * 1e3,
  DORMANCY_RESUME_TIMEOUT_MS = 30 * 1e3,
  SYSTEM_RESUME_GRACE_MS = 5 * 1e3,
  SYSTEM_RESUME_VERIFY_RETRY_SECONDS = 2,
  SYSTEM_RESUME_VERIFY_WINDOW_MS = 45 * 1e3,
  SYSTEM_RESUME_WAIT_CAP_MS = 300 * 1e3;
function errorToString(e) {
  if (e instanceof Error) return e.stack || e.message;
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function connectionTypeToString(e) {
  switch (e) {
    case 1:
      return "Management";
    case 2:
      return "ExtensionHost";
    case 3:
      return "Tunnel";
  }
}
var REMOTE_CONNECTION_ERROR_UNKNOWN_RECONNECTION_TOKEN_NEVER_SEEN = "Unknown reconnection token (never seen)",
  REMOTE_CONNECTION_ERROR_UNKNOWN_RECONNECTION_TOKEN_SEEN_BEFORE = "Unknown reconnection token (seen before)";
function isSerializedInternalOrUnknownConnectError(e) {
  return e instanceof Error && /^\[(internal|unknown)\](?:\s|$)/i.test(e.message);
}
var NETWORK_ERROR_CODES = new Set(["ETIMEDOUT", "ENETUNREACH", "ENETDOWN", "EHOSTUNREACH", "ECONNREFUSED", "ECONNRESET", "ENOTFOUND", "EAI_AGAIN"]);
function isNetworkReconnectError(e) {
  if (RemoteAuthorityResolverError.isTemporarilyNotAvailable(e) || isSerializedInternalOrUnknownConnectError(e) || isCancellationError(e)) return !0;
  const {
    code: a,
    _code: n
  } = e ?? {};
  return n === RemoteAuthorityResolverErrorCode.TemporarilyNotAvailable || a === RemoteAuthorityResolverErrorCode.TemporarilyNotAvailable || a === REMOTE_SOCKET_FACTORY_MISSING_ERROR_CODE || a === CURSOR_SOCKET_CLOSE_ERROR_CODE_TRANSIENT || typeof a == "string" && NETWORK_ERROR_CODES.has(a);
}
function getRemoteConnectionFailureReason(e) {
  const a = getRemoteConnectionErrorReason(e);
  if (a?.startsWith("Unknown reconnection token (")) return a;
  const n = e?.message;
  if (typeof n == "string" && n.startsWith("No socket factory found for ")) return "Cursor could not initialize the connection to this workspace";
  if (RemoteAuthorityResolverError.isNotAvailable(e)) return "The workspace is unavailable";
  if (RemoteAuthorityResolverError.isTemporarilyNotAvailable(e) || isSerializedInternalOrUnknownConnectError(e)) return "The workspace is temporarily unavailable";
  if (RemoteAuthorityResolverError.isNoResolverFound(e)) return "Cursor could not find a connection provider for this workspace";
  if (RemoteAuthorityResolverError.isInvalidAuthority(e)) return "The workspace address is invalid";
  const t = e?.code;
  return t === "ETIMEDOUT" ? "The workspace did not respond in time" : t === "ENETUNREACH" ? "Cursor could not reach the workspace" : t === "ECONNREFUSED" ? "The workspace refused the connection" : t === "ECONNRESET" ? "The workspace connection was interrupted" : "Cursor could not connect to this workspace";
}
var PromiseWithTimeout = class {
  get didTimeout() {
    return this._state === "timedout";
  }
  constructor(e) {
    this._state = "pending", this._disposables = new DisposableStore(), {
      promise: this.promise,
      resolve: this._resolvePromise,
      reject: this._rejectPromise
    } = promiseWithResolvers(), e.isCancellationRequested ? this._timeout() : this._disposables.add(e.onCancellationRequested(() => this._timeout()));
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
function readOneControlMessage(e, a) {
  const n = new PromiseWithTimeout(a);
  return n.registerDisposable(e.onControlMessage(t => {
    const s = JSON.parse(t.toString()),
      r = getErrorFromMessage(s);
    r ? n.reject(r) : n.resolve(s);
  })), n.promise;
}
async function readSignRequest(e, a) {
  const n = new CancellationTokenSource(a),
    t = disposableTimeout(() => n.cancel(), 1e4);
  try {
    return await readOneControlMessage(e, n.token);
  } finally {
    t.dispose(), n.dispose();
  }
}
function beginSocketCreationMarks(e, a) {
  const n = a ? `${e}/reconnect` : e;
  return a && (clearMarks(`code/willCreateSocket/${n}`), clearMarks(`code/didCreateSocketOK/${n}`), clearMarks(`code/didCreateSocketError/${n}`)), mark(`code/willCreateSocket/${n}`), {
    ok: () => mark(`code/didCreateSocketOK/${n}`),
    error: () => mark(`code/didCreateSocketError/${n}`)
  };
}
function createSocket(e, a, n, t, s, r, o, i, l) {
  const m = new PromiseWithTimeout(i),
    d = StopWatch.create(!1);
  e.info(`Creating a socket (${o})...`);
  const c = beginSocketCreationMarks(r, l);
  return a.connect(n, t, s, o).then(u => {
    m.didTimeout ? (c.error(), e.info(`Creating a socket (${o}) finished after ${d.elapsed()} ms, but this is too late and has timed out already.`), u?.dispose()) : (c.ok(), e.info(`Creating a socket (${o}) was successful after ${d.elapsed()} ms.`), m.resolve(u));
  }, u => {
    c.error(), e.info(`Creating a socket (${o}) returned an error after ${d.elapsed()} ms.`), e.error(`[createSocket] ${errorToString(u)}`), m.reject(u);
  }), m.promise;
}
function raceWithTimeoutCancellation(e, a) {
  const n = new PromiseWithTimeout(a);
  return e.then(t => {
    n.didTimeout || n.resolve(t);
  }, t => {
    n.didTimeout || n.reject(t);
  }), n.promise;
}
async function connectToRemoteExtensionHostAgent(e, a, n, t) {
  const s = connectLogPrefix(e, a);
  e.logService.trace(`${s} 1/6. invoking socketFactory.connect().`);
  let r;
  try {
    r = await createSocket(e.logService, e.remoteSocketFactoryService, e.connectTo, RemoteAuthorities.getServerRootPath(), `reconnectionToken=${e.reconnectionToken}&reconnection=${e.reconnectionProtocol ? "true" : "false"}`, connectionTypeToString(a), `renderer-${connectionTypeToString(a)}-${e.reconnectionToken}`, t, !!e.reconnectionProtocol);
  } catch (d) {
    throw e.logService.error(`${s} socketFactory.connect() failed or timed out. Error: ${errorToString(d)}`), d;
  }
  e.logService.trace(`${s} 2/6. socketFactory.connect() was successful.`);
  let o, i;
  e.reconnectionProtocol ? (e.reconnectionProtocol.beginAcceptReconnection(r, null), o = e.reconnectionProtocol, i = !1) : (o = new PersistentProtocol({
    socket: r
  }), i = !0), e.logService.trace(`${s} 3/6. sending AuthRequest control message.`);
  const l = await raceWithTimeoutCancellation(e.signService.createNewMessage(generateUuid()), t),
    m = {
      type: "auth",
      auth: e.connectionToken || "00000000000000000000",
      data: l.data
    };
  o.sendControl(VSBuffer.fromString(JSON.stringify(m)));
  try {
    const d = await readSignRequest(o, t);
    if (d.type !== "sign" || typeof d.data != "string") {
      const T = new Error("Unexpected handshake message");
      throw T.code = "VSCODE_CONNECTION_ERROR", T;
    }
    if (e.logService.trace(`${s} 4/6. received SignRequest control message.`), !(await raceWithTimeoutCancellation(e.signService.validate(l, d.signedData), t))) {
      const T = new Error("Refused to connect to unsupported server");
      throw T.code = "VSCODE_CONNECTION_ERROR", T;
    }
    const u = await raceWithTimeoutCancellation(e.signService.sign(d.data), t),
      _ = {
        type: "connectionType",
        commit: e.commit,
        signedData: u,
        desiredConnectionType: a
      };
    return n && (_.args = n), e.logService.trace(`${s} 5/6. sending ConnectionTypeRequest control message.`), o.sendControl(VSBuffer.fromString(JSON.stringify(_))), {
      protocol: o,
      ownsProtocol: i
    };
  } catch (d) {
    throw d && d.code === "ETIMEDOUT" && (e.logService.error(`${s} the handshake timed out. Error:`), e.logService.error(d)), d && d.code === "VSCODE_CONNECTION_ERROR" && (e.logService.error(`${s} received error control message when negotiating connection. Error:`), e.logService.error(d)), i && safeDisposeProtocolAndSocket(o), d;
  }
}
async function doConnectRemoteAgentTunnel(e, a, n) {
  const t = Date.now(),
    s = connectLogPrefix(e, 3),
    {
      protocol: r
    } = await connectToRemoteExtensionHostAgent(e, 3, a, n);
  return e.logService.trace(`${s} 6/6. handshake finished, connection is up and running after ${logElapsed(t)}!`), r;
}
async function resolveConnectionOptions(e, a, n, t = CancellationToken.None) {
  const s = e.addressProvider.getAddress(),
    {
      connectTo: r,
      connectionToken: o
    } = t === CancellationToken.None ? await s : await raceWithTimeoutCancellation(s, t);
  return {
    commit: e.commit,
    quality: e.quality,
    connectTo: r,
    connectionToken: o,
    reconnectionToken: a,
    reconnectionProtocol: n,
    remoteSocketFactoryService: e.remoteSocketFactoryService,
    signService: e.signService,
    logService: e.logService
  };
}
function isPermanentConnectionError(e) {
  return RemoteAuthorityResolverError.isNotAvailable(e);
}
function getRemoteConnectionPermanentFailureKind(e) {
  if (isPermanentConnectionError(e)) return "authorityUnavailable";
  const a = getRemoteConnectionErrorReason(e);
  return a === REMOTE_CONNECTION_ERROR_UNKNOWN_RECONNECTION_TOKEN_NEVER_SEEN || a === REMOTE_CONNECTION_ERROR_UNKNOWN_RECONNECTION_TOKEN_SEEN_BEFORE ? "serverStateLost" : "other";
}
var MAX_TRANSIENT_CONNECTION_ATTEMPTS = 8,
  MAX_BC_TRANSIENT_RECONNECT_ATTEMPTS = MAX_TRANSIENT_CONNECTION_ATTEMPTS,
  BC_TRANSIENT_RECONNECT_WINDOW_MS = 180 * 1e3;
function shouldStopBackgroundComposerTransientReconnect(e) {
  return e.attempts >= MAX_BC_TRANSIENT_RECONNECT_ATTEMPTS || e.elapsedMs >= BC_TRANSIENT_RECONNECT_WINDOW_MS;
}
var MAX_BC_AUTH_REFRESH_ATTEMPTS = 3;
function isRetryableBcAuthRejection(e, a) {
  if (e !== 1) return !1;
  const n = getRemoteConnectionErrorReason(a);
  return n !== void 0 && n.startsWith("Unauthorized client refused");
}
async function connectRemoteAgentTunnel(e, a, n) {
  const t = await resolveConnectionOptions(e, generateUuid(), null);
  return await doConnectRemoteAgentTunnel(t, {
    host: a,
    port: n
  }, CancellationToken.None);
}
function sleep(e) {
  return createCancelablePromise(a => new Promise(n => {
    const t = setTimeout(() => {
      s?.dispose(), n();
    }, e * 1e3);
    let s;
    s = a.onCancellationRequested(() => {
      clearTimeout(t), s?.dispose(), n();
    });
  }));
}