var IncomingMessageIngressGovernor = _IncomingMessageIngressGovernor,
  _RPCProtocolSymbol = Symbol.for("rpcProtocol"),
  _RPCProxySymbol = Symbol.for("rpcProxy"),
  _RPCNotifyMethodPrefix = "$notify",
  EXTENSION_HOST_UNRESPONSIVE_TIME_MS = 3e3,
  _RPCProtocol = class ae extends (_b3 = Disposable, _a3 = _RPCProtocolSymbol, _b3) {
    constructor(a, n = null, t = null, s = null, r = !1) {
      super(), this[_a3] = !0, this._onDidChangeResponsiveState = this._register(new Emitter()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._incomingDrainTracker = new IncomingMessageDrainTracker(() => _rpcIncomingDrainThresholdMs, o => this._reportIncomingDrainBlock(o)), this._ingressGovernor = new IncomingMessageIngressGovernor(), this._deferredIncoming = [], this._deferredIncomingHead = 0, this._incomingFlushScheduled = !1, this._yieldOnIncomingStorms = r, this._protocol = a, this._logger = n, this._metricsRecorder = s, this._uriTransformer = t, this._uriReplacer = createURIReplacer(this._uriTransformer), this._isDisposed = !1, this._locals = [], this._proxies = [];
      for (let o = 0, i = ProxyIdentifier.count; o < i; o++) this._locals[o] = null, this._proxies[o] = null;
      this._lastMessageId = 0, this._cancelInvokedHandlers = Object.create(null), this._pendingRPCs = new Map(), this._outgoingRPCHistory = Array.from({
        length: ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => ae._createOutgoingRPCHistoryBucket()), this._incomingRPCHistory = Array.from({
        length: ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => ae._createIncomingRPCHistoryBucket()), this._incomingMessageHistory = Array.from({
        length: ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => ae._createIncomingMessageHistoryBucket()), this._responsiveState = 0, this._unacknowledgedCount = 0, this._unresponsiveTime = 0, this._hasPendingRPCWarningLogged = !1, this._asyncCheckUresponsive = this._register(new RunOnceScheduler(() => this._checkUnresponsive(), 1e3)), this._register(this._protocol.onMessage(o => this._onIncomingMessage(o)));
    }
    dispose() {
      this._isDisposed = !0, this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
      for (const [a, n] of this._pendingRPCs) this._pendingRPCs.delete(a), n.resolveErr(canceled());
      this._locals.length = 0, this._proxies.length = 0;
      for (const a in this._cancelInvokedHandlers) delete this._cancelInvokedHandlers[a];
      for (let a = 0; a < this._outgoingRPCHistory.length; a++) this._outgoingRPCHistory[a] = ae._createOutgoingRPCHistoryBucket();
      for (let a = 0; a < this._incomingRPCHistory.length; a++) this._incomingRPCHistory[a] = ae._createIncomingRPCHistoryBucket();
      for (let a = 0; a < this._incomingMessageHistory.length; a++) this._incomingMessageHistory[a] = ae._createIncomingMessageHistoryBucket();
      super.dispose();
    }
    drain() {
      return typeof this._protocol.drain == "function" ? this._protocol.drain() : Promise.resolve();
    }
    _onWillSendRequest(a) {
      this._unacknowledgedCount === 0 && (this._unresponsiveTime = Date.now() + EXTENSION_HOST_UNRESPONSIVE_TIME_MS), this._unacknowledgedCount++, this._asyncCheckUresponsive.isScheduled() || this._asyncCheckUresponsive.schedule();
    }
    _onDidReceiveAcknowledge(a) {
      const n = this._pendingRPCs.get(a);
      n && (n.startedAt = void 0), this._unresponsiveTime = Date.now() + EXTENSION_HOST_UNRESPONSIVE_TIME_MS, this._unacknowledgedCount--, this._setResponsiveState(0);
    }
    _checkUnresponsive() {
      this._unacknowledgedCount !== 0 && (Date.now() > this._unresponsiveTime ? this._setResponsiveState(1) : this._asyncCheckUresponsive.schedule());
    }
    _setResponsiveState(a) {
      this._responsiveState !== a && (this._responsiveState = a, this._onDidChangeResponsiveState.fire(this._responsiveState));
    }
    get responsiveState() {
      return this._responsiveState;
    }
    static _createOutgoingRPCHistoryBucket() {
      return {
        bucketStartMs: -1,
        outgoingCount: 0,
        maxPendingRPCRepliesCount: 0,
        maxUnacknowledgedCount: 0,
        methodCounts: new Map()
      };
    }
    static _createIncomingRPCHistoryBucket() {
      return {
        bucketStartMs: -1,
        incomingCount: 0,
        methodCounts: new Map()
      };
    }
    static _createIncomingMessageHistoryBucket() {
      return {
        bucketStartMs: -1,
        byteCount: 0,
        messageBytes: new Map()
      };
    }
    static _getTopMethodCounts(a) {
      return Array.from(a.entries()).sort((n, t) => t[1] - n[1]).slice(0, ae.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([n, t]) => ({
        method: n,
        count: t
      }));
    }
    static _getFallbackMessageName(a) {
      switch (a) {
        case 1:
          return "unknownRequestJSONArgs";
        case 2:
          return "unknownRequestJSONArgsWithCancellation";
        case 3:
          return "unknownRequestMixedArgs";
        case 4:
          return "unknownRequestMixedArgsWithCancellation";
        case 5:
          return "unknownAcknowledged";
        case 6:
          return "unknownCancel";
        case 7:
          return "unknownReplyOKEmpty";
        case 8:
          return "unknownReplyOKVSBuffer";
        case 9:
          return "unknownReplyOKJSON";
        case 10:
          return "unknownReplyOKJSONWithBuffers";
        case 11:
          return "unknownReplyErrError";
        case 12:
          return "unknownReplyErrEmpty";
        case 13:
          return "unknownRequestStarted";
        default:
          return `unknown:${a}`;
      }
    }
    _recordOutgoingRPCHistory(a, n, t, s) {
      if (!_rpcChannelHistoryEnabled) return;
      const r = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(s / r) * r,
        i = Math.floor(o / r) % ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        l = this._outgoingRPCHistory[i];
      l.bucketStartMs !== o && (l.bucketStartMs = o, l.outgoingCount = 0, l.maxPendingRPCRepliesCount = 0, l.maxUnacknowledgedCount = 0, l.methodCounts.clear()), l.outgoingCount++, l.maxPendingRPCRepliesCount = Math.max(l.maxPendingRPCRepliesCount, n), l.maxUnacknowledgedCount = Math.max(l.maxUnacknowledgedCount, t), l.methodCounts.set(a, (l.methodCounts.get(a) ?? 0) + 1);
    }
    _recordIncomingRPCHistory(a, n) {
      if (!_rpcChannelHistoryEnabled) return;
      const t = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        s = Math.floor(n / t) * t,
        r = Math.floor(s / t) % ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = this._incomingRPCHistory[r];
      o.bucketStartMs !== s && (o.bucketStartMs = s, o.incomingCount = 0, o.methodCounts.clear()), o.incomingCount++, o.methodCounts.set(a, (o.methodCounts.get(a) ?? 0) + 1);
    }
    _recordIncomingMessageHistory(a, n, t, s) {
      if (!_rpcChannelHistoryEnabled) return;
      const r = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(s / r) * r,
        i = Math.floor(o / r) % ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        l = this._incomingMessageHistory[i];
      l.bucketStartMs !== o && (l.bucketStartMs = o, l.byteCount = 0, l.messageBytes.clear()), l.byteCount += t;
      const m = `${a}:${n}`;
      l.messageBytes.set(m, (l.messageBytes.get(m) ?? 0) + t);
    }
    _getOutgoingRPCHistorySnapshot(a) {
      const n = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        t = ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        r = Math.floor(a / n) * n - (t - 1) * n,
        o = [];
      let i = 0,
        l = 0,
        m = 0,
        d = null,
        c = 0;
      for (let u = 0; u < t; u++) {
        const _ = r + u * n,
          T = Math.floor(_ / n) % t,
          v = this._outgoingRPCHistory[T],
          g = v.bucketStartMs === _,
          h = g ? ae._getTopMethodCounts(v.methodCounts) : [],
          S = g ? v.outgoingCount : 0,
          y = g ? v.maxPendingRPCRepliesCount : 0,
          A = g ? v.maxUnacknowledgedCount : 0;
        S > i && (i = S, d = h[0]?.method ?? null, c = h[0]?.count ?? 0), l = Math.max(l, y), m = Math.max(m, A), o.push({
          ageMs: a - _,
          outgoingCount: S,
          maxPendingRPCRepliesCount: y,
          maxUnacknowledgedCount: A,
          topMethods: h
        });
      }
      return {
        windowMs: ae.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakOutgoingCount: i,
        peakPendingRPCRepliesCount: l,
        peakUnacknowledgedCount: m,
        peakMethodName: d,
        peakMethodCount: c
      };
    }
    _getIncomingRPCHistorySnapshot(a) {
      const n = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        t = ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        r = Math.floor(a / n) * n - (t - 1) * n,
        o = [];
      let i = 0,
        l = null,
        m = 0;
      for (let d = 0; d < t; d++) {
        const c = r + d * n,
          u = Math.floor(c / n) % t,
          _ = this._incomingRPCHistory[u],
          T = _.bucketStartMs === c,
          v = T ? ae._getTopMethodCounts(_.methodCounts) : [],
          g = T ? _.incomingCount : 0;
        g > i && (i = g, l = v[0]?.method ?? null, m = v[0]?.count ?? 0), o.push({
          ageMs: a - c,
          incomingCount: g,
          topMethods: v
        });
      }
      return {
        windowMs: ae.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakIncomingCount: i,
        peakMethodName: l,
        peakMethodCount: m
      };
    }
    _getIncomingMessageHistorySnapshot(a) {
      const n = ae.RPC_CHANNEL_HISTORY_BUCKET_MS,
        t = ae.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        r = Math.floor(a / n) * n - (t - 1) * n,
        o = [];
      let i = 0,
        l = 0,
        m = null,
        d = null;
      for (let c = 0; c < t; c++) {
        const u = r + c * n,
          _ = Math.floor(u / n) % t,
          T = this._incomingMessageHistory[_],
          v = T.bucketStartMs === u,
          g = v ? Array.from(T.messageBytes.entries()).sort((S, y) => y[1] - S[1]).slice(0, ae.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([S, y]) => {
            const {
              frameType: A,
              method: C
            } = ae._splitIncomingMessageKey(S);
            return {
              frameType: A,
              method: C,
              bytes: y
            };
          }) : [],
          h = v ? T.byteCount : 0;
        i = Math.max(i, h), v && g.length > 0 && g[0].bytes > l && (l = g[0].bytes, m = g[0].frameType, d = g[0].method), o.push({
          ageMs: a - u,
          byteCount: h,
          topMessages: g
        });
      }
      return {
        windowMs: ae.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakByteCount: i,
        peakMessageFrameType: m,
        peakMessageMethod: d,
        peakMessageBytes: l
      };
    }
    static _splitIncomingMessageKey(a) {
      const n = a.indexOf(":");
      if (n < 0) return {
        frameType: "unknown",
        method: a
      };
      const t = a.slice(0, n),
        s = a.slice(n + 1);
      return {
        frameType: t,
        method: s
      };
    }
    _getRPCChannelHistorySnapshot(a) {
      return {
        outgoingRpcHistory: this._getOutgoingRPCHistorySnapshot(a),
        incomingRpcHistory: this._getIncomingRPCHistorySnapshot(a),
        incomingMessageHistory: this._getIncomingMessageHistorySnapshot(a)
      };
    }
    getDiagnostics() {
      const a = Date.now(),
        n = new Set();
      let t = null,
        s = null,
        r = null,
        o = null,
        i = 0,
        l = null,
        m = null;
      for (const c of this._pendingRPCs.values()) {
        const u = c.method;
        n.add(u);
        const _ = a - c.sentAt;
        (t === null || _ > t) && (t = _, s = u), !RPC_NEVER_REPLY_BY_DESIGN.has(u) && (r === null || _ > r) && (r = _, o = u);
        const T = c.startedAt;
        if (typeof T == "number") {
          i++;
          const v = a - T;
          (l === null || v > l) && (l = v, m = u);
        }
      }
      const d = this._unacknowledgedCount === 0 ? null : this._unresponsiveTime - a;
      return {
        responsiveState: this._responsiveState === 0 ? "responsive" : "unresponsive",
        pendingRPCRepliesCount: this._pendingRPCs.size,
        unacknowledgedCount: this._unacknowledgedCount,
        msUntilUnresponsive: d,
        distinctPendingMethodCount: n.size,
        oldestPendingMethodAgeMs: t,
        oldestPendingMethodName: s,
        oldestActionablePendingMethodAgeMs: r,
        oldestActionablePendingMethodName: o,
        startedUnacknowledgedCount: i,
        oldestStartedUnacknowledgedMethodAgeMs: l,
        oldestStartedUnacknowledgedMethodName: m,
        rpcChannelHistory: _rpcChannelHistoryEnabled ? this._getRPCChannelHistorySnapshot(a) : void 0
      };
    }
    transformIncomingURIs(a) {
      return this._uriTransformer ? transformIncomingURIs(a, this._uriTransformer) : a;
    }
    getProxy(a) {
      const {
        nid: n,
        sid: t
      } = a;
      return this._proxies[n] || (this._proxies[n] = this._createProxy(n, t)), this._proxies[n];
    }
    _createProxy(a, n) {
      const t = {
        get: (s, r) => (typeof r == "string" && !s[r] && r.charCodeAt(0) === CharCode.DollarSign && (s[r] = (...o) => r.startsWith(_RPCNotifyMethodPrefix) ? (this._remoteNotify(a, r, o), Promise.resolve(void 0)) : this._remoteCall(a, r, o)), r === _RPCProxySymbol ? n : s[r])
      };
      return new Proxy(Object.create(null), t);
    }
    set(a, n) {
      return this._locals[a.nid] = n, n;
    }
    assertRegistered(a) {
      for (let n = 0, t = a.length; n < t; n++) {
        const s = a[n];
        if (!this._locals[s.nid]) throw new Error(`Missing proxy instance ${s.sid}`);
      }
    }
    static _isAcknowledgedMessage(a) {
      return a.byteLength === 5 && a.readUInt8(0) === 5;
    }
    _hasDeferredIncoming() {
      return this._deferredIncomingHead < this._deferredIncoming.length;
    }
    _onIncomingMessage(a) {
      if (!this._yieldOnIncomingStorms) {
        this._receiveOneMessage(a);
        return;
      }
      if (this._hasDeferredIncoming()) {
        if (ae._isAcknowledgedMessage(a)) {
          this._receiveOneMessage(a);
          return;
        }
        this._deferredIncoming.push(a), this._scheduleIncomingFlush();
        return;
      }
      const n = IncomingMessageIngressGovernor.clockNow();
      if (this._ingressGovernor.shouldDefer(n)) {
        this._deferredIncoming.push(a), this._scheduleIncomingFlush();
        return;
      }
      this._receiveOneMessage(a), this._ingressGovernor.noteDispatched(n, IncomingMessageIngressGovernor.clockNow());
    }
    _scheduleIncomingFlush() {
      this._incomingFlushScheduled || (this._incomingFlushScheduled = !0, setTimeout0(() => this._flushDeferredIncoming()));
    }
    _flushDeferredIncoming() {
      if (this._incomingFlushScheduled = !1, this._isDisposed) {
        this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
        return;
      }
      const a = IncomingMessageIngressGovernor.clockNow();
      for (; this._hasDeferredIncoming();) {
        const n = this._deferredIncoming[this._deferredIncomingHead];
        this._deferredIncoming[this._deferredIncomingHead] = void 0, this._deferredIncomingHead++;
        try {
          this._receiveOneMessage(n);
        } catch (t) {
          onUnexpectedError(t);
        }
        if (IncomingMessageIngressGovernor.clockNow() - a > IncomingMessageIngressGovernor.SYNC_BUDGET_MS) break;
      }
      this._hasDeferredIncoming() ? this._scheduleIncomingFlush() : (this._deferredIncoming.length = 0, this._deferredIncomingHead = 0, this._ingressGovernor.reset());
    }
    _receiveOneMessage(a) {
      if (this._isDisposed) return;
      const n = a.byteLength,
        t = MessageBuffer.read(a, 0),
        s = t.readUInt8(),
        r = t.readUInt32(),
        o = Date.now(),
        i = _rpcIncomingDrainThresholdMs > 0;
      i && this._incomingDrainTracker.onMessageStart(o, n);
      try {
        this._dispatchOneMessage(a, t, s, r, n, o, i);
      } finally {
        i && this._incomingDrainTracker.onMessageEnd(Date.now());
      }
    }
    _dispatchOneMessage(a, n, t, s, r, o, i) {
      switch (t) {
        case 1:
        case 2:
          {
            let {
              rpcId: l,
              method: m,
              args: d
            } = MessageIO.deserializeRequestJSONArgs(n, s === 0 ? "notify" : "request");
            if (_rpcChannelHistoryEnabled || i) {
              const c = `${getStringIdentifierForProxy(l)}.${m}`;
              if (this._noteIncomingMessage("req", describeRPCCall(c, d), r, o, i), i) {
                const u = extractDrainCommandLabel(c, d);
                u !== void 0 && this._incomingDrainTracker.noteCommand(u, r);
              }
            }
            this._uriTransformer && (d = transformIncomingURIs(d, this._uriTransformer)), this._receiveRequest(r, s, l, m, d, t === 2);
            break;
          }
        case 3:
        case 4:
          {
            let {
              rpcId: l,
              method: m,
              args: d
            } = MessageIO.deserializeRequestMixedArgs(n, s === 0 ? "notify" : "request");
            if (_rpcChannelHistoryEnabled || i) {
              const c = `${getStringIdentifierForProxy(l)}.${m}`;
              if (this._noteIncomingMessage("req", describeRPCCall(c, d), r, o, i), i) {
                const u = extractDrainCommandLabel(c, d);
                u !== void 0 && this._incomingDrainTracker.noteCommand(u, r);
              }
            }
            this._uriTransformer && (d = transformIncomingURIs(d, this._uriTransformer)), this._receiveRequest(r, s, l, m, d, t === 4);
            break;
          }
        case 13:
          {
            const l = this._pendingRPCs.get(s);
            l && (l.startedAt = o), this._logger?.logIncoming(r, s, 0, "requestStarted");
            break;
          }
        case 5:
          {
            i && this._incomingDrainTracker.noteLabel("ack"), this._logger?.logIncoming(r, s, 0, "ack"), this._onDidReceiveAcknowledge(s);
            break;
          }
        case 6:
          {
            i && this._incomingDrainTracker.noteLabel("cancel"), this._receiveCancel(r, s);
            break;
          }
        case 7:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i), this._receiveReply(r, s, void 0);
            break;
          }
        case 9:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i);
            let l = MessageIO.deserializeReplyOKJSON(n, this._getPendingRPCParseContext(s, "reply"));
            this._uriTransformer && (l = transformIncomingURIs(l, this._uriTransformer)), this._receiveReply(r, s, l);
            break;
          }
        case 10:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i);
            const l = MessageIO.deserializeReplyOKJSONWithBuffers(n, this._uriTransformer, this._getPendingRPCParseContext(s, "reply"));
            this._receiveReply(r, s, l);
            break;
          }
        case 8:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i);
            const l = MessageIO.deserializeReplyOKVSBuffer(n);
            this._receiveReply(r, s, l);
            break;
          }
        case 11:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i);
            let l = MessageIO.deserializeReplyErrError(n, this._getPendingRPCParseContext(s, "replyErr"));
            this._uriTransformer && (l = transformIncomingURIs(l, this._uriTransformer)), this._receiveReplyErr(r, s, l);
            break;
          }
        case 12:
          {
            (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(s)?.method ?? ae._getFallbackMessageName(t), r, o, i), this._receiveReplyErr(r, s, void 0);
            break;
          }
        default:
          (_rpcChannelHistoryEnabled || i) && this._noteIncomingMessage("unknown", `unknown:${t}`, r, o, i), console.error("received unexpected message"), console.error(a);
      }
    }
    _noteIncomingMessage(a, n, t, s, r) {
      _rpcChannelHistoryEnabled && this._recordIncomingMessageHistory(a, n, t, s), r && this._incomingDrainTracker.noteLabel(`${a}:${n}`);
    }
    _getPendingRPCParseContext(a, n) {
      const t = this._pendingRPCs.get(a)?.method;
      if (t) return {
        source: "rpc",
        rpcMethod: t,
        rpcPhase: n
      };
    }
    _receiveRequest(a, n, t, s, r, o) {
      const i = `${getStringIdentifierForProxy(t)}.${s}`,
        l = describeRPCCall(i, r),
        m = Date.now();
      if (this._logger?.logIncoming(a, n, 1, `receiveRequest ${i}(`, r), this._recordIncomingRPCHistory(l, m), isRpcNetworkDevtoolsEnabled() && this._metricsRecorder) try {
        this._metricsRecorder.onDidReceiveRequest?.({
          direction: "extensionHostToRenderer",
          requestId: n,
          method: l,
          fullMethodName: i,
          byteLength: a,
          isNotify: n === 0,
          timestamp: m,
          args: r
        });
      } catch {}
      try {
        this._metricsRecorder?.onReceiveRequest(l, a, n === 0);
      } catch {}
      if (n === 0) {
        this._invokeHandler(t, s, r).catch(v => onUnexpectedError(v));
        return;
      }
      const d = String(n);
      if (n !== 0 && _rpcRequestStartedReportingEnabled) {
        const v = MessageIO.serializeRequestStarted(n);
        this._logger?.logOutgoing(v.byteLength, n, 1, "requestStarted"), this._protocol.send(v);
      }
      let c, u;
      if (o) {
        const v = new CancellationTokenSource();
        r.push(v.token), c = this._invokeHandler(t, s, r), u = () => v.cancel();
      } else c = this._invokeHandler(t, s, r);
      u && (this._cancelInvokedHandlers[d] = u);
      const _ = MessageIO.serializeAcknowledged(n);
      this._logger?.logOutgoing(_.byteLength, n, 1, "ack"), this._protocol.send(_);
      const T = extractRpcContextMetadata(i, r);
      c.then(v => {
        delete this._cancelInvokedHandlers[d];
        const g = withJSONStringifyContext({
          source: "rpc",
          rpcMethod: i,
          rpcPhase: "reply",
          ...T
        }, () => MessageIO.serializeReplyOK(n, v, this._uriReplacer));
        if (this._logger?.logOutgoing(g.byteLength, n, 1, "reply:", v), isRpcNetworkDevtoolsEnabled() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: l,
            fullMethodName: i,
            byteLength: g.byteLength,
            ok: !0,
            latencyMs: Date.now() - m,
            timestamp: Date.now(),
            value: v
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: l,
            byteLength: g.byteLength,
            ok: !0,
            latencyMs: Date.now() - m
          });
        } catch {}
        this._protocol.send(g);
      }, v => {
        delete this._cancelInvokedHandlers[d];
        const g = withJSONStringifyContext({
          source: "rpc",
          rpcMethod: i,
          rpcPhase: "replyErr",
          ...T
        }, () => MessageIO.serializeReplyErr(n, v));
        if (this._logger?.logOutgoing(g.byteLength, n, 1, "replyErr:", v), isRpcNetworkDevtoolsEnabled() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: l,
            fullMethodName: i,
            byteLength: g.byteLength,
            ok: !1,
            latencyMs: Date.now() - m,
            timestamp: Date.now(),
            value: v
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: l,
            byteLength: g.byteLength,
            ok: !1,
            latencyMs: Date.now() - m
          });
        } catch {}
        this._protocol.send(g);
      });
    }
    _receiveCancel(a, n) {
      this._logger?.logIncoming(a, n, 1, "receiveCancel");
      const t = String(n),
        s = this._cancelInvokedHandlers[t];
      delete this._cancelInvokedHandlers[t], s?.();
    }
    _receiveReply(a, n, t) {
      this._logger?.logIncoming(a, n, 0, "receiveReply:", t);
      const s = this._pendingRPCs.get(n);
      if (s) {
        if (this._metricsRecorder) {
          const r = s.method,
            o = s.sentAt;
          if (isRpcNetworkDevtoolsEnabled()) try {
            this._metricsRecorder.onDidReceiveReply?.({
              direction: "rendererToExtensionHost",
              requestId: n,
              method: r,
              fullMethodName: r,
              byteLength: a,
              ok: !0,
              latencyMs: Date.now() - o,
              timestamp: Date.now(),
              value: t
            });
          } catch {}
          try {
            this._metricsRecorder.onReceiveReply({
              method: r,
              byteLength: a,
              ok: !0,
              latencyMs: Date.now() - o
            });
          } catch {}
        }
        this._pendingRPCs.delete(n), s.resolveOk(t);
      }
    }
    _receiveReplyErr(a, n, t) {
      this._logger?.logIncoming(a, n, 0, "receiveReplyErr:", t);
      const s = this._pendingRPCs.get(n);
      if (!s) return;
      if (this._metricsRecorder) {
        const o = s.method,
          i = s.sentAt;
        if (isRpcNetworkDevtoolsEnabled()) try {
          this._metricsRecorder.onDidReceiveReply?.({
            direction: "rendererToExtensionHost",
            requestId: n,
            method: o,
            fullMethodName: o,
            byteLength: a,
            ok: !1,
            latencyMs: Date.now() - i,
            timestamp: Date.now(),
            value: t
          });
        } catch {}
        try {
          this._metricsRecorder.onReceiveReply({
            method: o,
            byteLength: a,
            ok: !1,
            latencyMs: Date.now() - i
          });
        } catch {}
      }
      this._pendingRPCs.delete(n);
      let r;
      t && (t.$isError ? (r = new Error(), r.name = t.name, r.message = t.message, r.stack = t.stack) : r = t), s.resolveErr(r);
    }
    _invokeHandler(a, n, t) {
      try {
        return Promise.resolve(this._doInvokeHandler(a, n, t));
      } catch (s) {
        return Promise.reject(s);
      }
    }
    _doInvokeHandler(a, n, t) {
      const s = this._locals[a];
      if (!s) throw new Error("Unknown actor " + getStringIdentifierForProxy(a));
      const r = s[n];
      if (typeof r != "function") throw new Error("Unknown method " + n + " on actor " + getStringIdentifierForProxy(a));
      return r.apply(s, t);
    }
    _remoteCall(a, n, t) {
      if (this._isDisposed) return new CanceledLazyPromise();
      let s = null;
      if (t.length > 0 && CancellationToken.isCancellationToken(t[t.length - 1]) && (s = t.pop()), s && s.isCancellationRequested) return Promise.reject(canceled());
      const r = `${getStringIdentifierForProxy(a)}.${n}`,
        o = withJSONStringifyContext({
          source: "rpc",
          rpcMethod: r,
          rpcPhase: "request",
          ...extractRpcContextMetadata(r, t)
        }, () => MessageIO.serializeRequestArguments(t, this._uriReplacer)),
        i = ++this._lastMessageId,
        l = new LazyPromise(),
        m = s ? s.onCancellationRequested(() => {
          const _ = MessageIO.serializeCancel(i);
          this._logger?.logOutgoing(_.byteLength, i, 0, "cancel"), this._protocol.send(_);
        }) : Disposable.None,
        d = describeRPCCall(r, t),
        c = Date.now();
      this._pendingRPCs.set(i, new PendingRPC(l, m, d, c)), this._checkPendingRPCLimits(), this._onWillSendRequest(i), this._recordOutgoingRPCHistory(d, this._pendingRPCs.size, this._unacknowledgedCount, c);
      const u = MessageIO.serializeRequest(i, a, n, o, !!s);
      if (this._logger?.logOutgoing(u.byteLength, i, 0, `request: ${r}(`, t), isRpcNetworkDevtoolsEnabled() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: i,
          method: d,
          fullMethodName: r,
          byteLength: u.byteLength,
          isNotify: !1,
          timestamp: c,
          args: t
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(d, u.byteLength, !1);
      } catch {}
      return this._protocol.send(u), l;
    }
    _remoteNotify(a, n, t) {
      if (this._isDisposed) return;
      const s = `${getStringIdentifierForProxy(a)}.${n}`,
        r = withJSONStringifyContext({
          source: "rpc",
          rpcMethod: s,
          rpcPhase: "notify",
          ...extractRpcContextMetadata(s, t)
        }, () => MessageIO.serializeRequestArguments(t, this._uriReplacer)),
        o = MessageIO.serializeRequest(0, a, n, r, !1),
        i = describeRPCCall(s, t),
        l = Date.now();
      if (this._recordOutgoingRPCHistory(i, this._pendingRPCs.size, this._unacknowledgedCount, l), this._logger?.logOutgoing(o.byteLength, 0, 0, `notify: ${s}(`, t), isRpcNetworkDevtoolsEnabled() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: 0,
          method: i,
          fullMethodName: s,
          byteLength: o.byteLength,
          isNotify: !0,
          timestamp: l,
          args: t
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(i, o.byteLength, !0);
      } catch {}
      this._protocol.send(o);
    }
    _checkPendingRPCLimits() {
      const a = this._pendingRPCs.size;
      a >= ae.PENDING_RPC_WARNING_THRESHOLD && !this._hasPendingRPCWarningLogged && (this._hasPendingRPCWarningLogged = !0, this._logPendingRPCWarning(a));
    }
    _logPendingRPCWarning(a) {
      const n = new Map();
      for (const l of this._pendingRPCs.values()) {
        const m = l.method;
        n.set(m, (n.get(m) || 0) + 1);
      }
      const t = Array.from(n.entries()).sort((l, m) => m[1] - l[1]),
        s = t.slice(0, 10),
        r = s.map(([l, m]) => `  ${l}: ${m}`).join(`
`);
      console.warn(`[RPCProtocol] Pending RPC count (${a}) exceeded threshold ${ae.PENDING_RPC_WARNING_THRESHOLD}. Top pending methods:
${r}`);
      const o = t.map(([l, m]) => `${l}: ${m}`).join(`
`),
        i = [`Pending RPC count: ${a}`, `Threshold: ${ae.PENDING_RPC_WARNING_THRESHOLD}`, `Timestamp: ${new Date().toISOString()}`, "", "All pending methods by count:", o].join(`
`);
      captureException(new Error(`[RPCProtocol] Pending RPC storm detected: ${a} pending RPCs`), {
        attachments: [{
          filename: "pending-rpc-summary.txt",
          data: new TextEncoder().encode(i),
          contentType: "text/plain"
        }],
        captureContext: {
          tags: {
            client_error_type: "rpc_pending_storm"
          },
          extra: {
            pendingCount: a,
            threshold: ae.PENDING_RPC_WARNING_THRESHOLD,
            topMethods: Object.fromEntries(s)
          },
          fingerprint: ["rpc-protocol-pending-rpc-storm"]
        }
      });
    }
    _reportIncomingDrainBlock(a) {
      const n = [...a.messageCounts.entries()].sort((l, m) => m[1] - l[1]),
        t = n.slice(0, 20),
        s = [...a.commandCounts.entries()].sort((l, m) => m[1].count - l[1].count),
        r = new Set();
      for (const [l] of s.slice(0, 20)) r.add(l);
      for (const [l] of [...a.commandCounts.entries()].sort((m, d) => d[1].bytes - m[1].bytes).slice(0, 20)) r.add(l);
      const o = {};
      for (const l of r) o[l] = a.commandCounts.get(l);
      const i = [`Drain duration: ${a.durationMs}ms`, `Threshold: ${_rpcIncomingDrainThresholdMs}ms`, `Messages processed: ${a.messageCount}`, `Total wire bytes: ${a.totalBytes}`, `Distinct labels truncated: ${a.truncated}`, `Distinct commands truncated: ${a.commandsTruncated}`, `Timestamp: ${new Date().toISOString()}`, "", "All messages by count:", n.map(([l, m]) => `${l}: ${m}`).join(`
`), "", "Commands by count (id / setContext:<key>):", s.map(([l, m]) => `${l}: ${m.count} (${m.bytes}B)`).join(`
`)].join(`
`);
      captureException(new Error(`[RPCProtocol] Incoming RPC drain block detected: ${a.messageCount} messages in ~${a.durationMs}ms`), {
        attachments: [{
          filename: "incoming-rpc-drain-summary.txt",
          data: new TextEncoder().encode(i),
          contentType: "text/plain"
        }],
        captureContext: {
          level: "warning",
          tags: {
            client_error_type: "rpc_incoming_drain_block"
          },
          extra: {
            durationMs: a.durationMs,
            thresholdMs: _rpcIncomingDrainThresholdMs,
            messageCount: a.messageCount,
            totalBytes: a.totalBytes,
            truncated: a.truncated,
            commandsTruncated: a.commandsTruncated,
            topMessages: Object.fromEntries(t),
            topCommands: o
          },
          fingerprint: ["rpc-protocol-incoming-drain-block"]
        }
      });
    }
  };
_RPCProtocol.PENDING_RPC_WARNING_THRESHOLD = 1e5, _RPCProtocol.RPC_CHANNEL_HISTORY_WINDOW_MS = 30 * 1e3, _RPCProtocol.RPC_CHANNEL_HISTORY_BUCKET_MS = 1e3, _RPCProtocol.RPC_CHANNEL_HISTORY_BUCKET_COUNT = _RPCProtocol.RPC_CHANNEL_HISTORY_WINDOW_MS / _RPCProtocol.RPC_CHANNEL_HISTORY_BUCKET_MS, _RPCProtocol.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT = 5;