var ijn = yWc,
  jZE = Symbol.for("rpcProtocol"),
  $ZE = Symbol.for("rpcProxy"),
  HZE = "$notify",
  qVi = 3e3,
  z3t = class rE extends (gEb = at, fEb = jZE, gEb) {
    constructor(e, n = null, i = null, r = null, s = !1) {
      super(), this[fEb] = !0, this._onDidChangeResponsiveState = this._register(new Ze()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._incomingDrainTracker = new kEb(() => WVi, o => this._reportIncomingDrainBlock(o)), this._ingressGovernor = new ijn(), this._deferredIncoming = [], this._deferredIncomingHead = 0, this._incomingFlushScheduled = !1, this._yieldOnIncomingStorms = s, this._protocol = e, this._logger = n, this._metricsRecorder = r, this._uriTransformer = i, this._uriReplacer = FZE(this._uriTransformer), this._isDisposed = !1, this._locals = [], this._proxies = [];
      for (let o = 0, a = Cfb.count; o < a; o++) this._locals[o] = null, this._proxies[o] = null;
      this._lastMessageId = 0, this._cancelInvokedHandlers = Object.create(null), this._pendingRPCs = new Map(), this._outgoingRPCHistory = Array.from({
        length: rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => rE._createOutgoingRPCHistoryBucket()), this._incomingRPCHistory = Array.from({
        length: rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => rE._createIncomingRPCHistoryBucket()), this._incomingMessageHistory = Array.from({
        length: rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => rE._createIncomingMessageHistoryBucket()), this._responsiveState = 0, this._unacknowledgedCount = 0, this._unresponsiveTime = 0, this._hasPendingRPCWarningLogged = !1, this._asyncCheckUresponsive = this._register(new Wu(() => this._checkUnresponsive(), 1e3)), this._register(this._protocol.onMessage(o => this._onIncomingMessage(o)));
    }
    dispose() {
      this._isDisposed = !0, this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
      for (const [e, n] of this._pendingRPCs) this._pendingRPCs.delete(e), n.resolveErr(DOe());
      this._locals.length = 0, this._proxies.length = 0;
      for (const e in this._cancelInvokedHandlers) delete this._cancelInvokedHandlers[e];
      for (let e = 0; e < this._outgoingRPCHistory.length; e++) this._outgoingRPCHistory[e] = rE._createOutgoingRPCHistoryBucket();
      for (let e = 0; e < this._incomingRPCHistory.length; e++) this._incomingRPCHistory[e] = rE._createIncomingRPCHistoryBucket();
      for (let e = 0; e < this._incomingMessageHistory.length; e++) this._incomingMessageHistory[e] = rE._createIncomingMessageHistoryBucket();
      super.dispose();
    }
    drain() {
      return typeof this._protocol.drain == "function" ? this._protocol.drain() : Promise.resolve();
    }
    _onWillSendRequest(e) {
      this._unacknowledgedCount === 0 && (this._unresponsiveTime = Date.now() + qVi), this._unacknowledgedCount++, this._asyncCheckUresponsive.isScheduled() || this._asyncCheckUresponsive.schedule();
    }
    _onDidReceiveAcknowledge(e) {
      const n = this._pendingRPCs.get(e);
      n && (n.startedAt = void 0), this._unresponsiveTime = Date.now() + qVi, this._unacknowledgedCount--, this._setResponsiveState(0);
    }
    _checkUnresponsive() {
      this._unacknowledgedCount !== 0 && (Date.now() > this._unresponsiveTime ? this._setResponsiveState(1) : this._asyncCheckUresponsive.schedule());
    }
    _setResponsiveState(e) {
      this._responsiveState !== e && (this._responsiveState = e, this._onDidChangeResponsiveState.fire(this._responsiveState));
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
    static _getTopMethodCounts(e) {
      return Array.from(e.entries()).sort((n, i) => i[1] - n[1]).slice(0, rE.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([n, i]) => ({
        method: n,
        count: i
      }));
    }
    static _getFallbackMessageName(e) {
      switch (e) {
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
          return `unknown:${e}`;
      }
    }
    _recordOutgoingRPCHistory(e, n, i, r) {
      if (!kfe) return;
      const s = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(r / s) * s,
        a = Math.floor(o / s) % rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        l = this._outgoingRPCHistory[a];
      l.bucketStartMs !== o && (l.bucketStartMs = o, l.outgoingCount = 0, l.maxPendingRPCRepliesCount = 0, l.maxUnacknowledgedCount = 0, l.methodCounts.clear()), l.outgoingCount++, l.maxPendingRPCRepliesCount = Math.max(l.maxPendingRPCRepliesCount, n), l.maxUnacknowledgedCount = Math.max(l.maxUnacknowledgedCount, i), l.methodCounts.set(e, (l.methodCounts.get(e) ?? 0) + 1);
    }
    _recordIncomingRPCHistory(e, n) {
      if (!kfe) return;
      const i = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        r = Math.floor(n / i) * i,
        s = Math.floor(r / i) % rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = this._incomingRPCHistory[s];
      o.bucketStartMs !== r && (o.bucketStartMs = r, o.incomingCount = 0, o.methodCounts.clear()), o.incomingCount++, o.methodCounts.set(e, (o.methodCounts.get(e) ?? 0) + 1);
    }
    _recordIncomingMessageHistory(e, n, i, r) {
      if (!kfe) return;
      const s = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(r / s) * s,
        a = Math.floor(o / s) % rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        l = this._incomingMessageHistory[a];
      l.bucketStartMs !== o && (l.bucketStartMs = o, l.byteCount = 0, l.messageBytes.clear()), l.byteCount += i;
      const c = `${e}:${n}`;
      l.messageBytes.set(c, (l.messageBytes.get(c) ?? 0) + i);
    }
    _getOutgoingRPCHistorySnapshot(e) {
      const n = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(e / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        l = 0,
        c = 0,
        u = null,
        d = 0;
      for (let h = 0; h < i; h++) {
        const p = s + h * n,
          f = Math.floor(p / n) % i,
          g = this._outgoingRPCHistory[f],
          _ = g.bucketStartMs === p,
          b = _ ? rE._getTopMethodCounts(g.methodCounts) : [],
          y = _ ? g.outgoingCount : 0,
          S = _ ? g.maxPendingRPCRepliesCount : 0,
          k = _ ? g.maxUnacknowledgedCount : 0;
        y > a && (a = y, u = b[0]?.method ?? null, d = b[0]?.count ?? 0), l = Math.max(l, S), c = Math.max(c, k), o.push({
          ageMs: e - p,
          outgoingCount: y,
          maxPendingRPCRepliesCount: S,
          maxUnacknowledgedCount: k,
          topMethods: b
        });
      }
      return {
        windowMs: rE.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakOutgoingCount: a,
        peakPendingRPCRepliesCount: l,
        peakUnacknowledgedCount: c,
        peakMethodName: u,
        peakMethodCount: d
      };
    }
    _getIncomingRPCHistorySnapshot(e) {
      const n = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(e / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        l = null,
        c = 0;
      for (let u = 0; u < i; u++) {
        const d = s + u * n,
          h = Math.floor(d / n) % i,
          p = this._incomingRPCHistory[h],
          f = p.bucketStartMs === d,
          g = f ? rE._getTopMethodCounts(p.methodCounts) : [],
          _ = f ? p.incomingCount : 0;
        _ > a && (a = _, l = g[0]?.method ?? null, c = g[0]?.count ?? 0), o.push({
          ageMs: e - d,
          incomingCount: _,
          topMethods: g
        });
      }
      return {
        windowMs: rE.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakIncomingCount: a,
        peakMethodName: l,
        peakMethodCount: c
      };
    }
    _getIncomingMessageHistorySnapshot(e) {
      const n = rE.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = rE.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(e / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        l = 0,
        c = null,
        u = null;
      for (let d = 0; d < i; d++) {
        const h = s + d * n,
          p = Math.floor(h / n) % i,
          f = this._incomingMessageHistory[p],
          g = f.bucketStartMs === h,
          _ = g ? Array.from(f.messageBytes.entries()).sort((y, S) => S[1] - y[1]).slice(0, rE.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([y, S]) => {
            const {
              frameType: k,
              method: w
            } = rE._splitIncomingMessageKey(y);
            return {
              frameType: k,
              method: w,
              bytes: S
            };
          }) : [],
          b = g ? f.byteCount : 0;
        a = Math.max(a, b), g && _.length > 0 && _[0].bytes > l && (l = _[0].bytes, c = _[0].frameType, u = _[0].method), o.push({
          ageMs: e - h,
          byteCount: b,
          topMessages: _
        });
      }
      return {
        windowMs: rE.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakByteCount: a,
        peakMessageFrameType: c,
        peakMessageMethod: u,
        peakMessageBytes: l
      };
    }
    static _splitIncomingMessageKey(e) {
      const n = e.indexOf(":");
      if (n < 0) return {
        frameType: "unknown",
        method: e
      };
      const i = e.slice(0, n),
        r = e.slice(n + 1);
      return {
        frameType: i,
        method: r
      };
    }
    _getRPCChannelHistorySnapshot(e) {
      return {
        outgoingRpcHistory: this._getOutgoingRPCHistorySnapshot(e),
        incomingRpcHistory: this._getIncomingRPCHistorySnapshot(e),
        incomingMessageHistory: this._getIncomingMessageHistorySnapshot(e)
      };
    }
    getDiagnostics() {
      const e = Date.now(),
        n = new Set();
      let i = null,
        r = null,
        s = null,
        o = null,
        a = 0,
        l = null,
        c = null;
      for (const d of this._pendingRPCs.values()) {
        const h = d.method;
        n.add(h);
        const p = e - d.sentAt;
        (i === null || p > i) && (i = p, r = h), !OZE.has(h) && (s === null || p > s) && (s = p, o = h);
        const f = d.startedAt;
        if (typeof f == "number") {
          a++;
          const g = e - f;
          (l === null || g > l) && (l = g, c = h);
        }
      }
      const u = this._unacknowledgedCount === 0 ? null : this._unresponsiveTime - e;
      return {
        responsiveState: this._responsiveState === 0 ? "responsive" : "unresponsive",
        pendingRPCRepliesCount: this._pendingRPCs.size,
        unacknowledgedCount: this._unacknowledgedCount,
        msUntilUnresponsive: u,
        distinctPendingMethodCount: n.size,
        oldestPendingMethodAgeMs: i,
        oldestPendingMethodName: r,
        oldestActionablePendingMethodAgeMs: s,
        oldestActionablePendingMethodName: o,
        startedUnacknowledgedCount: a,
        oldestStartedUnacknowledgedMethodAgeMs: l,
        oldestStartedUnacknowledgedMethodName: c,
        rpcChannelHistory: kfe ? this._getRPCChannelHistorySnapshot(e) : void 0
      };
    }
    transformIncomingURIs(e) {
      return this._uriTransformer ? LVi(e, this._uriTransformer) : e;
    }
    getProxy(e) {
      const {
        nid: n,
        sid: i
      } = e;
      return this._proxies[n] || (this._proxies[n] = this._createProxy(n, i)), this._proxies[n];
    }
    _createProxy(e, n) {
      const i = {
        get: (r, s) => (typeof s == "string" && !r[s] && s.charCodeAt(0) === li.DollarSign && (r[s] = (...o) => s.startsWith(HZE) ? (this._remoteNotify(e, s, o), Promise.resolve(void 0)) : this._remoteCall(e, s, o)), s === $ZE ? n : r[s])
      };
      return new Proxy(Object.create(null), i);
    }
    set(e, n) {
      return this._locals[e.nid] = n, n;
    }
    assertRegistered(e) {
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
        if (!this._locals[r.nid]) throw new Error(`Missing proxy instance ${r.sid}`);
      }
    }
    static _isAcknowledgedMessage(e) {
      return e.byteLength === 5 && e.readUInt8(0) === 5;
    }
    _hasDeferredIncoming() {
      return this._deferredIncomingHead < this._deferredIncoming.length;
    }
    _onIncomingMessage(e) {
      if (!this._yieldOnIncomingStorms) {
        this._receiveOneMessage(e);
        return;
      }
      if (this._hasDeferredIncoming()) {
        if (rE._isAcknowledgedMessage(e)) {
          this._receiveOneMessage(e);
          return;
        }
        this._deferredIncoming.push(e), this._scheduleIncomingFlush();
        return;
      }
      const n = ijn.clockNow();
      if (this._ingressGovernor.shouldDefer(n)) {
        this._deferredIncoming.push(e), this._scheduleIncomingFlush();
        return;
      }
      this._receiveOneMessage(e), this._ingressGovernor.noteDispatched(n, ijn.clockNow());
    }
    _scheduleIncomingFlush() {
      this._incomingFlushScheduled || (this._incomingFlushScheduled = !0, Mde(() => this._flushDeferredIncoming()));
    }
    _flushDeferredIncoming() {
      if (this._incomingFlushScheduled = !1, this._isDisposed) {
        this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
        return;
      }
      const e = ijn.clockNow();
      for (; this._hasDeferredIncoming();) {
        const n = this._deferredIncoming[this._deferredIncomingHead];
        this._deferredIncoming[this._deferredIncomingHead] = void 0, this._deferredIncomingHead++;
        try {
          this._receiveOneMessage(n);
        } catch (i) {
          Sr(i);
        }
        if (ijn.clockNow() - e > ijn.SYNC_BUDGET_MS) break;
      }
      this._hasDeferredIncoming() ? this._scheduleIncomingFlush() : (this._deferredIncoming.length = 0, this._deferredIncomingHead = 0, this._ingressGovernor.reset());
    }
    _receiveOneMessage(e) {
      if (this._isDisposed) return;
      const n = e.byteLength,
        i = N7.read(e, 0),
        r = i.readUInt8(),
        s = i.readUInt32(),
        o = Date.now(),
        a = WVi > 0;
      a && this._incomingDrainTracker.onMessageStart(o, n);
      try {
        this._dispatchOneMessage(e, i, r, s, n, o, a);
      } finally {
        a && this._incomingDrainTracker.onMessageEnd(Date.now());
      }
    }
    _dispatchOneMessage(e, n, i, r, s, o, a) {
      switch (i) {
        case 1:
        case 2:
          {
            let {
              rpcId: l,
              method: c,
              args: u
            } = wfe.deserializeRequestJSONArgs(n, r === 0 ? "notify" : "request");
            if (kfe || a) {
              const d = `${Tpt(l)}.${c}`;
              if (this._noteIncomingMessage("req", HVi(d, u), s, o, a), a) {
                const h = SEb(d, u);
                h !== void 0 && this._incomingDrainTracker.noteCommand(h, s);
              }
            }
            this._uriTransformer && (u = LVi(u, this._uriTransformer)), this._receiveRequest(s, r, l, c, u, i === 2);
            break;
          }
        case 3:
        case 4:
          {
            let {
              rpcId: l,
              method: c,
              args: u
            } = wfe.deserializeRequestMixedArgs(n, r === 0 ? "notify" : "request");
            if (kfe || a) {
              const d = `${Tpt(l)}.${c}`;
              if (this._noteIncomingMessage("req", HVi(d, u), s, o, a), a) {
                const h = SEb(d, u);
                h !== void 0 && this._incomingDrainTracker.noteCommand(h, s);
              }
            }
            this._uriTransformer && (u = LVi(u, this._uriTransformer)), this._receiveRequest(s, r, l, c, u, i === 4);
            break;
          }
        case 13:
          {
            const l = this._pendingRPCs.get(r);
            l && (l.startedAt = o), this._logger?.logIncoming(s, r, 0, "requestStarted");
            break;
          }
        case 5:
          {
            a && this._incomingDrainTracker.noteLabel("ack"), this._logger?.logIncoming(s, r, 0, "ack"), this._onDidReceiveAcknowledge(r);
            break;
          }
        case 6:
          {
            a && this._incomingDrainTracker.noteLabel("cancel"), this._receiveCancel(s, r);
            break;
          }
        case 7:
          {
            (kfe || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a), this._receiveReply(s, r, void 0);
            break;
          }
        case 9:
          {
            (kfe || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a);
            let l = wfe.deserializeReplyOKJSON(n, this._getPendingRPCParseContext(r, "reply"));
            this._uriTransformer && (l = LVi(l, this._uriTransformer)), this._receiveReply(s, r, l);
            break;
          }
        case 10:
          {
            (kfe || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a);
            const l = wfe.deserializeReplyOKJSONWithBuffers(n, this._uriTransformer, this._getPendingRPCParseContext(r, "reply"));
            this._receiveReply(s, r, l);
            break;
          }
        case 8:
          {
            (kfe || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a);
            const l = wfe.deserializeReplyOKVSBuffer(n);
            this._receiveReply(s, r, l);
            break;
          }
        case 11:
          {
            (kfe || a) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a);
            let l = wfe.deserializeReplyErrError(n, this._getPendingRPCParseContext(r, "replyErr"));
            this._uriTransformer && (l = LVi(l, this._uriTransformer)), this._receiveReplyErr(s, r, l);
            break;
          }
        case 12:
          {
            (kfe || a) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(r)?.method ?? rE._getFallbackMessageName(i), s, o, a), this._receiveReplyErr(s, r, void 0);
            break;
          }
        default:
          (kfe || a) && this._noteIncomingMessage("unknown", `unknown:${i}`, s, o, a), console.error("received unexpected message"), console.error(e);
      }
    }
    _noteIncomingMessage(e, n, i, r, s) {
      kfe && this._recordIncomingMessageHistory(e, n, i, r), s && this._incomingDrainTracker.noteLabel(`${e}:${n}`);
    }
    _getPendingRPCParseContext(e, n) {
      const i = this._pendingRPCs.get(e)?.method;
      if (i) return {
        source: "rpc",
        rpcMethod: i,
        rpcPhase: n
      };
    }
    _receiveRequest(e, n, i, r, s, o) {
      const a = `${Tpt(i)}.${r}`,
        l = HVi(a, s),
        c = Date.now();
      if (this._logger?.logIncoming(e, n, 1, `receiveRequest ${a}(`, s), this._recordIncomingRPCHistory(l, c), Vpt() && this._metricsRecorder) try {
        this._metricsRecorder.onDidReceiveRequest?.({
          direction: "extensionHostToRenderer",
          requestId: n,
          method: l,
          fullMethodName: a,
          byteLength: e,
          isNotify: n === 0,
          timestamp: c,
          args: s
        });
      } catch {}
      try {
        this._metricsRecorder?.onReceiveRequest(l, e, n === 0);
      } catch {}
      if (n === 0) {
        this._invokeHandler(i, r, s).catch(g => Sr(g));
        return;
      }
      const u = String(n);
      if (n !== 0 && BZE) {
        const g = wfe.serializeRequestStarted(n);
        this._logger?.logOutgoing(g.byteLength, n, 1, "requestStarted"), this._protocol.send(g);
      }
      let d, h;
      if (o) {
        const g = new Al();
        s.push(g.token), d = this._invokeHandler(i, r, s), h = () => g.cancel();
      } else d = this._invokeHandler(i, r, s);
      h && (this._cancelInvokedHandlers[u] = h);
      const p = wfe.serializeAcknowledged(n);
      this._logger?.logOutgoing(p.byteLength, n, 1, "ack"), this._protocol.send(p);
      const f = bWc(a, s);
      d.then(g => {
        delete this._cancelInvokedHandlers[u];
        const _ = $Ti({
          source: "rpc",
          rpcMethod: a,
          rpcPhase: "reply",
          ...f
        }, () => wfe.serializeReplyOK(n, g, this._uriReplacer));
        if (this._logger?.logOutgoing(_.byteLength, n, 1, "reply:", g), Vpt() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: l,
            fullMethodName: a,
            byteLength: _.byteLength,
            ok: !0,
            latencyMs: Date.now() - c,
            timestamp: Date.now(),
            value: g
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: l,
            byteLength: _.byteLength,
            ok: !0,
            latencyMs: Date.now() - c
          });
        } catch {}
        this._protocol.send(_);
      }, g => {
        delete this._cancelInvokedHandlers[u];
        const _ = $Ti({
          source: "rpc",
          rpcMethod: a,
          rpcPhase: "replyErr",
          ...f
        }, () => wfe.serializeReplyErr(n, g));
        if (this._logger?.logOutgoing(_.byteLength, n, 1, "replyErr:", g), Vpt() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: l,
            fullMethodName: a,
            byteLength: _.byteLength,
            ok: !1,
            latencyMs: Date.now() - c,
            timestamp: Date.now(),
            value: g
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: l,
            byteLength: _.byteLength,
            ok: !1,
            latencyMs: Date.now() - c
          });
        } catch {}
        this._protocol.send(_);
      });
    }
    _receiveCancel(e, n) {
      this._logger?.logIncoming(e, n, 1, "receiveCancel");
      const i = String(n),
        r = this._cancelInvokedHandlers[i];
      delete this._cancelInvokedHandlers[i], r?.();
    }
    _receiveReply(e, n, i) {
      this._logger?.logIncoming(e, n, 0, "receiveReply:", i);
      const r = this._pendingRPCs.get(n);
      if (r) {
        if (this._metricsRecorder) {
          const s = r.method,
            o = r.sentAt;
          if (Vpt()) try {
            this._metricsRecorder.onDidReceiveReply?.({
              direction: "rendererToExtensionHost",
              requestId: n,
              method: s,
              fullMethodName: s,
              byteLength: e,
              ok: !0,
              latencyMs: Date.now() - o,
              timestamp: Date.now(),
              value: i
            });
          } catch {}
          try {
            this._metricsRecorder.onReceiveReply({
              method: s,
              byteLength: e,
              ok: !0,
              latencyMs: Date.now() - o
            });
          } catch {}
        }
        this._pendingRPCs.delete(n), r.resolveOk(i);
      }
    }
    _receiveReplyErr(e, n, i) {
      this._logger?.logIncoming(e, n, 0, "receiveReplyErr:", i);
      const r = this._pendingRPCs.get(n);
      if (!r) return;
      if (this._metricsRecorder) {
        const o = r.method,
          a = r.sentAt;
        if (Vpt()) try {
          this._metricsRecorder.onDidReceiveReply?.({
            direction: "rendererToExtensionHost",
            requestId: n,
            method: o,
            fullMethodName: o,
            byteLength: e,
            ok: !1,
            latencyMs: Date.now() - a,
            timestamp: Date.now(),
            value: i
          });
        } catch {}
        try {
          this._metricsRecorder.onReceiveReply({
            method: o,
            byteLength: e,
            ok: !1,
            latencyMs: Date.now() - a
          });
        } catch {}
      }
      this._pendingRPCs.delete(n);
      let s;
      i && (i.$isError ? (s = new Error(), s.name = i.name, s.message = i.message, s.stack = i.stack) : s = i), r.resolveErr(s);
    }
    _invokeHandler(e, n, i) {
      try {
        return Promise.resolve(this._doInvokeHandler(e, n, i));
      } catch (r) {
        return Promise.reject(r);
      }
    }
    _doInvokeHandler(e, n, i) {
      const r = this._locals[e];
      if (!r) throw new Error("Unknown actor " + Tpt(e));
      const s = r[n];
      if (typeof s != "function") throw new Error("Unknown method " + n + " on actor " + Tpt(e));
      return s.apply(r, i);
    }
    _remoteCall(e, n, i) {
      if (this._isDisposed) return new DZE();
      let r = null;
      if (i.length > 0 && Qs.isCancellationToken(i[i.length - 1]) && (r = i.pop()), r && r.isCancellationRequested) return Promise.reject(DOe());
      const s = `${Tpt(e)}.${n}`,
        o = $Ti({
          source: "rpc",
          rpcMethod: s,
          rpcPhase: "request",
          ...bWc(s, i)
        }, () => wfe.serializeRequestArguments(i, this._uriReplacer)),
        a = ++this._lastMessageId,
        l = new pEb(),
        c = r ? r.onCancellationRequested(() => {
          const p = wfe.serializeCancel(a);
          this._logger?.logOutgoing(p.byteLength, a, 0, "cancel"), this._protocol.send(p);
        }) : at.None,
        u = HVi(s, i),
        d = Date.now();
      this._pendingRPCs.set(a, new GZE(l, c, u, d)), this._checkPendingRPCLimits(), this._onWillSendRequest(a), this._recordOutgoingRPCHistory(u, this._pendingRPCs.size, this._unacknowledgedCount, d);
      const h = wfe.serializeRequest(a, e, n, o, !!r);
      if (this._logger?.logOutgoing(h.byteLength, a, 0, `request: ${s}(`, i), Vpt() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: a,
          method: u,
          fullMethodName: s,
          byteLength: h.byteLength,
          isNotify: !1,
          timestamp: d,
          args: i
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(u, h.byteLength, !1);
      } catch {}
      return this._protocol.send(h), l;
    }
    _remoteNotify(e, n, i) {
      if (this._isDisposed) return;
      const r = `${Tpt(e)}.${n}`,
        s = $Ti({
          source: "rpc",
          rpcMethod: r,
          rpcPhase: "notify",
          ...bWc(r, i)
        }, () => wfe.serializeRequestArguments(i, this._uriReplacer)),
        o = wfe.serializeRequest(0, e, n, s, !1),
        a = HVi(r, i),
        l = Date.now();
      if (this._recordOutgoingRPCHistory(a, this._pendingRPCs.size, this._unacknowledgedCount, l), this._logger?.logOutgoing(o.byteLength, 0, 0, `notify: ${r}(`, i), Vpt() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: 0,
          method: a,
          fullMethodName: r,
          byteLength: o.byteLength,
          isNotify: !0,
          timestamp: l,
          args: i
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(a, o.byteLength, !0);
      } catch {}
      this._protocol.send(o);
    }
    _checkPendingRPCLimits() {
      const e = this._pendingRPCs.size;
      e >= rE.PENDING_RPC_WARNING_THRESHOLD && !this._hasPendingRPCWarningLogged && (this._hasPendingRPCWarningLogged = !0, this._logPendingRPCWarning(e));
    }
    _logPendingRPCWarning(e) {
      const n = new Map();
      for (const l of this._pendingRPCs.values()) {
        const c = l.method;
        n.set(c, (n.get(c) || 0) + 1);
      }
      const i = Array.from(n.entries()).sort((l, c) => c[1] - l[1]),
        r = i.slice(0, 10),
        s = r.map(([l, c]) => `  ${l}: ${c}`).join(`
`);
      console.warn(`[RPCProtocol] Pending RPC count (${e}) exceeded threshold ${rE.PENDING_RPC_WARNING_THRESHOLD}. Top pending methods:
${s}`);
      const o = i.map(([l, c]) => `${l}: ${c}`).join(`
`),
        a = [`Pending RPC count: ${e}`, `Threshold: ${rE.PENDING_RPC_WARNING_THRESHOLD}`, `Timestamp: ${new Date().toISOString()}`, "", "All pending methods by count:", o].join(`
`);
      mv(new Error(`[RPCProtocol] Pending RPC storm detected: ${e} pending RPCs`), {
        attachments: [{
          filename: "pending-rpc-summary.txt",
          data: new TextEncoder().encode(a),
          contentType: "text/plain"
        }],
        captureContext: {
          tags: {
            client_error_type: "rpc_pending_storm"
          },
          extra: {
            pendingCount: e,
            threshold: rE.PENDING_RPC_WARNING_THRESHOLD,
            topMethods: Object.fromEntries(r)
          },
          fingerprint: ["rpc-protocol-pending-rpc-storm"]
        }
      });
    }
    _reportIncomingDrainBlock(e) {
      const n = [...e.messageCounts.entries()].sort((l, c) => c[1] - l[1]),
        i = n.slice(0, 20),
        r = [...e.commandCounts.entries()].sort((l, c) => c[1].count - l[1].count),
        s = new Set();
      for (const [l] of r.slice(0, 20)) s.add(l);
      for (const [l] of [...e.commandCounts.entries()].sort((c, u) => u[1].bytes - c[1].bytes).slice(0, 20)) s.add(l);
      const o = {};
      for (const l of s) o[l] = e.commandCounts.get(l);
      const a = [`Drain duration: ${e.durationMs}ms`, `Threshold: ${WVi}ms`, `Messages processed: ${e.messageCount}`, `Total wire bytes: ${e.totalBytes}`, `Distinct labels truncated: ${e.truncated}`, `Distinct commands truncated: ${e.commandsTruncated}`, `Timestamp: ${new Date().toISOString()}`, "", "All messages by count:", n.map(([l, c]) => `${l}: ${c}`).join(`
`), "", "Commands by count (id / setContext:<key>):", r.map(([l, c]) => `${l}: ${c.count} (${c.bytes}B)`).join(`
`)].join(`
`);
      mv(new Error(`[RPCProtocol] Incoming RPC drain block detected: ${e.messageCount} messages in ~${e.durationMs}ms`), {
        attachments: [{
          filename: "incoming-rpc-drain-summary.txt",
          data: new TextEncoder().encode(a),
          contentType: "text/plain"
        }],
        captureContext: {
          level: "warning",
          tags: {
            client_error_type: "rpc_incoming_drain_block"
          },
          extra: {
            durationMs: e.durationMs,
            thresholdMs: WVi,
            messageCount: e.messageCount,
            totalBytes: e.totalBytes,
            truncated: e.truncated,
            commandsTruncated: e.commandsTruncated,
            topMessages: Object.fromEntries(i),
            topCommands: o
          },
          fingerprint: ["rpc-protocol-incoming-drain-block"]
        }
      });
    }
  };
z3t.PENDING_RPC_WARNING_THRESHOLD = 1e5, z3t.RPC_CHANNEL_HISTORY_WINDOW_MS = 30 * 1e3, z3t.RPC_CHANNEL_HISTORY_BUCKET_MS = 1e3, z3t.RPC_CHANNEL_HISTORY_BUCKET_COUNT = z3t.RPC_CHANNEL_HISTORY_WINDOW_MS / z3t.RPC_CHANNEL_HISTORY_BUCKET_MS, z3t.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT = 5;