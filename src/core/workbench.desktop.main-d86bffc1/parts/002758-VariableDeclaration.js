var snn = efa,
  j9S = Symbol.for("rpcProtocol"),
  V9S = Symbol.for("rpcProxy"),
  q9S = "$notify",
  Szn = 3e3,
  Qat = class aC extends (rbm = Ee, ibm = j9S, rbm) {
    constructor(t, n = null, i = null, r = null, s = !1) {
      super(), this[ibm] = !0, this._onDidChangeResponsiveState = this._register(new be()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._incomingDrainTracker = new ubm(() => bzn, o => this._reportIncomingDrainBlock(o)), this._ingressGovernor = new snn(), this._deferredIncoming = [], this._deferredIncomingHead = 0, this._incomingFlushScheduled = !1, this._yieldOnIncomingStorms = s, this._protocol = t, this._logger = n, this._metricsRecorder = r, this._uriTransformer = i, this._uriReplacer = H9S(this._uriTransformer), this._isDisposed = !1, this._locals = [], this._proxies = [];
      for (let o = 0, a = jFp.count; o < a; o++) this._locals[o] = null, this._proxies[o] = null;
      this._lastMessageId = 0, this._cancelInvokedHandlers = Object.create(null), this._pendingRPCs = new Map(), this._outgoingRPCHistory = Array.from({
        length: aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => aC._createOutgoingRPCHistoryBucket()), this._incomingRPCHistory = Array.from({
        length: aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => aC._createIncomingRPCHistoryBucket()), this._incomingMessageHistory = Array.from({
        length: aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => aC._createIncomingMessageHistoryBucket()), this._responsiveState = 0, this._unacknowledgedCount = 0, this._unresponsiveTime = 0, this._hasPendingRPCWarningLogged = !1, this._asyncCheckUresponsive = this._register(new sc(() => this._checkUnresponsive(), 1e3)), this._register(this._protocol.onMessage(o => this._onIncomingMessage(o)));
    }
    dispose() {
      this._isDisposed = !0, this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
      for (const [t, n] of this._pendingRPCs) this._pendingRPCs.delete(t), n.resolveErr(Pfe());
      this._locals.length = 0, this._proxies.length = 0;
      for (const t in this._cancelInvokedHandlers) delete this._cancelInvokedHandlers[t];
      for (let t = 0; t < this._outgoingRPCHistory.length; t++) this._outgoingRPCHistory[t] = aC._createOutgoingRPCHistoryBucket();
      for (let t = 0; t < this._incomingRPCHistory.length; t++) this._incomingRPCHistory[t] = aC._createIncomingRPCHistoryBucket();
      for (let t = 0; t < this._incomingMessageHistory.length; t++) this._incomingMessageHistory[t] = aC._createIncomingMessageHistoryBucket();
      super.dispose();
    }
    drain() {
      return typeof this._protocol.drain == "function" ? this._protocol.drain() : Promise.resolve();
    }
    _onWillSendRequest(t) {
      this._unacknowledgedCount === 0 && (this._unresponsiveTime = Date.now() + Szn), this._unacknowledgedCount++, this._asyncCheckUresponsive.isScheduled() || this._asyncCheckUresponsive.schedule();
    }
    _onDidReceiveAcknowledge(t) {
      const n = this._pendingRPCs.get(t);
      n && (n.startedAt = void 0), this._unresponsiveTime = Date.now() + Szn, this._unacknowledgedCount--, this._setResponsiveState(0);
    }
    _checkUnresponsive() {
      this._unacknowledgedCount !== 0 && (Date.now() > this._unresponsiveTime ? this._setResponsiveState(1) : this._asyncCheckUresponsive.schedule());
    }
    _setResponsiveState(t) {
      this._responsiveState !== t && (this._responsiveState = t, this._onDidChangeResponsiveState.fire(this._responsiveState));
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
    static _getTopMethodCounts(t) {
      return Array.from(t.entries()).sort((n, i) => i[1] - n[1]).slice(0, aC.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([n, i]) => ({
        method: n,
        count: i
      }));
    }
    static _getFallbackMessageName(t) {
      switch (t) {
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
          return `unknown:${t}`;
      }
    }
    _recordOutgoingRPCHistory(t, n, i, r) {
      if (!Zne) return;
      const s = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(r / s) * s,
        a = Math.floor(o / s) % aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        c = this._outgoingRPCHistory[a];
      c.bucketStartMs !== o && (c.bucketStartMs = o, c.outgoingCount = 0, c.maxPendingRPCRepliesCount = 0, c.maxUnacknowledgedCount = 0, c.methodCounts.clear()), c.outgoingCount++, c.maxPendingRPCRepliesCount = Math.max(c.maxPendingRPCRepliesCount, n), c.maxUnacknowledgedCount = Math.max(c.maxUnacknowledgedCount, i), c.methodCounts.set(t, (c.methodCounts.get(t) ?? 0) + 1);
    }
    _recordIncomingRPCHistory(t, n) {
      if (!Zne) return;
      const i = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        r = Math.floor(n / i) * i,
        s = Math.floor(r / i) % aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = this._incomingRPCHistory[s];
      o.bucketStartMs !== r && (o.bucketStartMs = r, o.incomingCount = 0, o.methodCounts.clear()), o.incomingCount++, o.methodCounts.set(t, (o.methodCounts.get(t) ?? 0) + 1);
    }
    _recordIncomingMessageHistory(t, n, i, r) {
      if (!Zne) return;
      const s = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        o = Math.floor(r / s) * s,
        a = Math.floor(o / s) % aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        c = this._incomingMessageHistory[a];
      c.bucketStartMs !== o && (c.bucketStartMs = o, c.byteCount = 0, c.messageBytes.clear()), c.byteCount += i;
      const l = `${t}:${n}`;
      c.messageBytes.set(l, (c.messageBytes.get(l) ?? 0) + i);
    }
    _getOutgoingRPCHistorySnapshot(t) {
      const n = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(t / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        c = 0,
        l = 0,
        u = null,
        h = 0;
      for (let p = 0; p < i; p++) {
        const g = s + p * n,
          f = Math.floor(g / n) % i,
          v = this._outgoingRPCHistory[f],
          b = v.bucketStartMs === g,
          y = b ? aC._getTopMethodCounts(v.methodCounts) : [],
          w = b ? v.outgoingCount : 0,
          E = b ? v.maxPendingRPCRepliesCount : 0,
          x = b ? v.maxUnacknowledgedCount : 0;
        w > a && (a = w, u = y[0]?.method ?? null, h = y[0]?.count ?? 0), c = Math.max(c, E), l = Math.max(l, x), o.push({
          ageMs: t - g,
          outgoingCount: w,
          maxPendingRPCRepliesCount: E,
          maxUnacknowledgedCount: x,
          topMethods: y
        });
      }
      return {
        windowMs: aC.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakOutgoingCount: a,
        peakPendingRPCRepliesCount: c,
        peakUnacknowledgedCount: l,
        peakMethodName: u,
        peakMethodCount: h
      };
    }
    _getIncomingRPCHistorySnapshot(t) {
      const n = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(t / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        c = null,
        l = 0;
      for (let u = 0; u < i; u++) {
        const h = s + u * n,
          p = Math.floor(h / n) % i,
          g = this._incomingRPCHistory[p],
          f = g.bucketStartMs === h,
          v = f ? aC._getTopMethodCounts(g.methodCounts) : [],
          b = f ? g.incomingCount : 0;
        b > a && (a = b, c = v[0]?.method ?? null, l = v[0]?.count ?? 0), o.push({
          ageMs: t - h,
          incomingCount: b,
          topMethods: v
        });
      }
      return {
        windowMs: aC.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakIncomingCount: a,
        peakMethodName: c,
        peakMethodCount: l
      };
    }
    _getIncomingMessageHistorySnapshot(t) {
      const n = aC.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = aC.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        s = Math.floor(t / n) * n - (i - 1) * n,
        o = [];
      let a = 0,
        c = 0,
        l = null,
        u = null;
      for (let h = 0; h < i; h++) {
        const p = s + h * n,
          g = Math.floor(p / n) % i,
          f = this._incomingMessageHistory[g],
          v = f.bucketStartMs === p,
          b = v ? Array.from(f.messageBytes.entries()).sort((w, E) => E[1] - w[1]).slice(0, aC.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([w, E]) => {
            const {
              frameType: x,
              method: A
            } = aC._splitIncomingMessageKey(w);
            return {
              frameType: x,
              method: A,
              bytes: E
            };
          }) : [],
          y = v ? f.byteCount : 0;
        a = Math.max(a, y), v && b.length > 0 && b[0].bytes > c && (c = b[0].bytes, l = b[0].frameType, u = b[0].method), o.push({
          ageMs: t - p,
          byteCount: y,
          topMessages: b
        });
      }
      return {
        windowMs: aC.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: n,
        buckets: o,
        peakByteCount: a,
        peakMessageFrameType: l,
        peakMessageMethod: u,
        peakMessageBytes: c
      };
    }
    static _splitIncomingMessageKey(t) {
      const n = t.indexOf(":");
      if (n < 0) return {
        frameType: "unknown",
        method: t
      };
      const i = t.slice(0, n),
        r = t.slice(n + 1);
      return {
        frameType: i,
        method: r
      };
    }
    _getRPCChannelHistorySnapshot(t) {
      return {
        outgoingRpcHistory: this._getOutgoingRPCHistorySnapshot(t),
        incomingRpcHistory: this._getIncomingRPCHistorySnapshot(t),
        incomingMessageHistory: this._getIncomingMessageHistorySnapshot(t)
      };
    }
    getDiagnostics() {
      const t = Date.now(),
        n = new Set();
      let i = null,
        r = null,
        s = null,
        o = null,
        a = 0,
        c = null,
        l = null;
      for (const h of this._pendingRPCs.values()) {
        const p = h.method;
        n.add(p);
        const g = t - h.sentAt;
        (i === null || g > i) && (i = g, r = p), !$9S.has(p) && (s === null || g > s) && (s = g, o = p);
        const f = h.startedAt;
        if (typeof f == "number") {
          a++;
          const v = t - f;
          (c === null || v > c) && (c = v, l = p);
        }
      }
      const u = this._unacknowledgedCount === 0 ? null : this._unresponsiveTime - t;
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
        oldestStartedUnacknowledgedMethodAgeMs: c,
        oldestStartedUnacknowledgedMethodName: l,
        rpcChannelHistory: Zne ? this._getRPCChannelHistorySnapshot(t) : void 0
      };
    }
    transformIncomingURIs(t) {
      return this._uriTransformer ? hzn(t, this._uriTransformer) : t;
    }
    getProxy(t) {
      const {
        nid: n,
        sid: i
      } = t;
      return this._proxies[n] || (this._proxies[n] = this._createProxy(n, i)), this._proxies[n];
    }
    _createProxy(t, n) {
      const i = {
        get: (r, s) => (typeof s == "string" && !r[s] && s.charCodeAt(0) === Cn.DollarSign && (r[s] = (...o) => s.startsWith(q9S) ? (this._remoteNotify(t, s, o), Promise.resolve(void 0)) : this._remoteCall(t, s, o)), s === V9S ? n : r[s])
      };
      return new Proxy(Object.create(null), i);
    }
    set(t, n) {
      return this._locals[t.nid] = n, n;
    }
    assertRegistered(t) {
      for (let n = 0, i = t.length; n < i; n++) {
        const r = t[n];
        if (!this._locals[r.nid]) throw new Error(`Missing proxy instance ${r.sid}`);
      }
    }
    static _isAcknowledgedMessage(t) {
      return t.byteLength === 5 && t.readUInt8(0) === 5;
    }
    _hasDeferredIncoming() {
      return this._deferredIncomingHead < this._deferredIncoming.length;
    }
    _onIncomingMessage(t) {
      if (!this._yieldOnIncomingStorms) {
        this._receiveOneMessage(t);
        return;
      }
      if (this._hasDeferredIncoming()) {
        if (aC._isAcknowledgedMessage(t)) {
          this._receiveOneMessage(t);
          return;
        }
        this._deferredIncoming.push(t), this._scheduleIncomingFlush();
        return;
      }
      const n = snn.clockNow();
      if (this._ingressGovernor.shouldDefer(n)) {
        this._deferredIncoming.push(t), this._scheduleIncomingFlush();
        return;
      }
      this._receiveOneMessage(t), this._ingressGovernor.noteDispatched(n, snn.clockNow());
    }
    _scheduleIncomingFlush() {
      this._incomingFlushScheduled || (this._incomingFlushScheduled = !0, Gre(() => this._flushDeferredIncoming()));
    }
    _flushDeferredIncoming() {
      if (this._incomingFlushScheduled = !1, this._isDisposed) {
        this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
        return;
      }
      const t = snn.clockNow();
      for (; this._hasDeferredIncoming();) {
        const n = this._deferredIncoming[this._deferredIncomingHead];
        this._deferredIncoming[this._deferredIncomingHead] = void 0, this._deferredIncomingHead++;
        try {
          this._receiveOneMessage(n);
        } catch (i) {
          Vr(i);
        }
        if (snn.clockNow() - t > snn.SYNC_BUDGET_MS) break;
      }
      this._hasDeferredIncoming() ? this._scheduleIncomingFlush() : (this._deferredIncoming.length = 0, this._deferredIncomingHead = 0, this._ingressGovernor.reset());
    }
    _receiveOneMessage(t) {
      if (this._isDisposed) return;
      const n = t.byteLength,
        i = JF.read(t, 0),
        r = i.readUInt8(),
        s = i.readUInt32(),
        o = Date.now(),
        a = bzn > 0;
      a && this._incomingDrainTracker.onMessageStart(o, n);
      try {
        this._dispatchOneMessage(t, i, r, s, n, o, a);
      } finally {
        a && this._incomingDrainTracker.onMessageEnd(Date.now());
      }
    }
    _dispatchOneMessage(t, n, i, r, s, o, a) {
      switch (i) {
        case 1:
        case 2:
          {
            let {
              rpcId: c,
              method: l,
              args: u
            } = Qne.deserializeRequestJSONArgs(n, r === 0 ? "notify" : "request");
            if (Zne || a) {
              const h = `${rWe(c)}.${l}`;
              if (this._noteIncomingMessage("req", _zn(h, u), s, o, a), a) {
                const p = lbm(h, u);
                p !== void 0 && this._incomingDrainTracker.noteCommand(p, s);
              }
            }
            this._uriTransformer && (u = hzn(u, this._uriTransformer)), this._receiveRequest(s, r, c, l, u, i === 2);
            break;
          }
        case 3:
        case 4:
          {
            let {
              rpcId: c,
              method: l,
              args: u
            } = Qne.deserializeRequestMixedArgs(n, r === 0 ? "notify" : "request");
            if (Zne || a) {
              const h = `${rWe(c)}.${l}`;
              if (this._noteIncomingMessage("req", _zn(h, u), s, o, a), a) {
                const p = lbm(h, u);
                p !== void 0 && this._incomingDrainTracker.noteCommand(p, s);
              }
            }
            this._uriTransformer && (u = hzn(u, this._uriTransformer)), this._receiveRequest(s, r, c, l, u, i === 4);
            break;
          }
        case 13:
          {
            const c = this._pendingRPCs.get(r);
            c && (c.startedAt = o), this._logger?.logIncoming(s, r, 0, "requestStarted");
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
            (Zne || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a), this._receiveReply(s, r, void 0);
            break;
          }
        case 9:
          {
            (Zne || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a);
            let c = Qne.deserializeReplyOKJSON(n, this._getPendingRPCParseContext(r, "reply"));
            this._uriTransformer && (c = hzn(c, this._uriTransformer)), this._receiveReply(s, r, c);
            break;
          }
        case 10:
          {
            (Zne || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a);
            const c = Qne.deserializeReplyOKJSONWithBuffers(n, this._uriTransformer, this._getPendingRPCParseContext(r, "reply"));
            this._receiveReply(s, r, c);
            break;
          }
        case 8:
          {
            (Zne || a) && this._noteIncomingMessage("reply", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a);
            const c = Qne.deserializeReplyOKVSBuffer(n);
            this._receiveReply(s, r, c);
            break;
          }
        case 11:
          {
            (Zne || a) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a);
            let c = Qne.deserializeReplyErrError(n, this._getPendingRPCParseContext(r, "replyErr"));
            this._uriTransformer && (c = hzn(c, this._uriTransformer)), this._receiveReplyErr(s, r, c);
            break;
          }
        case 12:
          {
            (Zne || a) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(r)?.method ?? aC._getFallbackMessageName(i), s, o, a), this._receiveReplyErr(s, r, void 0);
            break;
          }
        default:
          (Zne || a) && this._noteIncomingMessage("unknown", `unknown:${i}`, s, o, a), console.error("received unexpected message"), console.error(t);
      }
    }
    _noteIncomingMessage(t, n, i, r, s) {
      Zne && this._recordIncomingMessageHistory(t, n, i, r), s && this._incomingDrainTracker.noteLabel(`${t}:${n}`);
    }
    _getPendingRPCParseContext(t, n) {
      const i = this._pendingRPCs.get(t)?.method;
      if (i) return {
        source: "rpc",
        rpcMethod: i,
        rpcPhase: n
      };
    }
    _receiveRequest(t, n, i, r, s, o) {
      const a = `${rWe(i)}.${r}`,
        c = _zn(a, s),
        l = Date.now();
      if (this._logger?.logIncoming(t, n, 1, `receiveRequest ${a}(`, s), this._recordIncomingRPCHistory(c, l), kGe() && this._metricsRecorder) try {
        this._metricsRecorder.onDidReceiveRequest?.({
          direction: "extensionHostToRenderer",
          requestId: n,
          method: c,
          fullMethodName: a,
          byteLength: t,
          isNotify: n === 0,
          timestamp: l,
          args: s
        });
      } catch {}
      try {
        this._metricsRecorder?.onReceiveRequest(c, t, n === 0);
      } catch {}
      if (n === 0) {
        this._invokeHandler(i, r, s).catch(v => Vr(v));
        return;
      }
      const u = String(n);
      if (n !== 0 && W9S) {
        const v = Qne.serializeRequestStarted(n);
        this._logger?.logOutgoing(v.byteLength, n, 1, "requestStarted"), this._protocol.send(v);
      }
      let h, p;
      if (o) {
        const v = new So();
        s.push(v.token), h = this._invokeHandler(i, r, s), p = () => v.cancel();
      } else h = this._invokeHandler(i, r, s);
      p && (this._cancelInvokedHandlers[u] = p);
      const g = Qne.serializeAcknowledged(n);
      this._logger?.logOutgoing(g.byteLength, n, 1, "ack"), this._protocol.send(g);
      const f = Jga(a, s);
      h.then(v => {
        delete this._cancelInvokedHandlers[u];
        const b = k3n({
          source: "rpc",
          rpcMethod: a,
          rpcPhase: "reply",
          ...f
        }, () => Qne.serializeReplyOK(n, v, this._uriReplacer));
        if (this._logger?.logOutgoing(b.byteLength, n, 1, "reply:", v), kGe() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: c,
            fullMethodName: a,
            byteLength: b.byteLength,
            ok: !0,
            latencyMs: Date.now() - l,
            timestamp: Date.now(),
            value: v
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: c,
            byteLength: b.byteLength,
            ok: !0,
            latencyMs: Date.now() - l
          });
        } catch {}
        this._protocol.send(b);
      }, v => {
        delete this._cancelInvokedHandlers[u];
        const b = k3n({
          source: "rpc",
          rpcMethod: a,
          rpcPhase: "replyErr",
          ...f
        }, () => Qne.serializeReplyErr(n, v));
        if (this._logger?.logOutgoing(b.byteLength, n, 1, "replyErr:", v), kGe() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: n,
            method: c,
            fullMethodName: a,
            byteLength: b.byteLength,
            ok: !1,
            latencyMs: Date.now() - l,
            timestamp: Date.now(),
            value: v
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: c,
            byteLength: b.byteLength,
            ok: !1,
            latencyMs: Date.now() - l
          });
        } catch {}
        this._protocol.send(b);
      });
    }
    _receiveCancel(t, n) {
      this._logger?.logIncoming(t, n, 1, "receiveCancel");
      const i = String(n),
        r = this._cancelInvokedHandlers[i];
      delete this._cancelInvokedHandlers[i], r?.();
    }
    _receiveReply(t, n, i) {
      this._logger?.logIncoming(t, n, 0, "receiveReply:", i);
      const r = this._pendingRPCs.get(n);
      if (r) {
        if (this._metricsRecorder) {
          const s = r.method,
            o = r.sentAt;
          if (kGe()) try {
            this._metricsRecorder.onDidReceiveReply?.({
              direction: "rendererToExtensionHost",
              requestId: n,
              method: s,
              fullMethodName: s,
              byteLength: t,
              ok: !0,
              latencyMs: Date.now() - o,
              timestamp: Date.now(),
              value: i
            });
          } catch {}
          try {
            this._metricsRecorder.onReceiveReply({
              method: s,
              byteLength: t,
              ok: !0,
              latencyMs: Date.now() - o
            });
          } catch {}
        }
        this._pendingRPCs.delete(n), r.resolveOk(i);
      }
    }
    _receiveReplyErr(t, n, i) {
      this._logger?.logIncoming(t, n, 0, "receiveReplyErr:", i);
      const r = this._pendingRPCs.get(n);
      if (!r) return;
      if (this._metricsRecorder) {
        const o = r.method,
          a = r.sentAt;
        if (kGe()) try {
          this._metricsRecorder.onDidReceiveReply?.({
            direction: "rendererToExtensionHost",
            requestId: n,
            method: o,
            fullMethodName: o,
            byteLength: t,
            ok: !1,
            latencyMs: Date.now() - a,
            timestamp: Date.now(),
            value: i
          });
        } catch {}
        try {
          this._metricsRecorder.onReceiveReply({
            method: o,
            byteLength: t,
            ok: !1,
            latencyMs: Date.now() - a
          });
        } catch {}
      }
      this._pendingRPCs.delete(n);
      let s;
      i && (i.$isError ? (s = new Error(), s.name = i.name, s.message = i.message, s.stack = i.stack) : s = i), r.resolveErr(s);
    }
    _invokeHandler(t, n, i) {
      try {
        return Promise.resolve(this._doInvokeHandler(t, n, i));
      } catch (r) {
        return Promise.reject(r);
      }
    }
    _doInvokeHandler(t, n, i) {
      const r = this._locals[t];
      if (!r) throw new Error("Unknown actor " + rWe(t));
      const s = r[n];
      if (typeof s != "function") throw new Error("Unknown method " + n + " on actor " + rWe(t));
      return s.apply(r, i);
    }
    _remoteCall(t, n, i) {
      if (this._isDisposed) return new F9S();
      let r = null;
      if (i.length > 0 && ur.isCancellationToken(i[i.length - 1]) && (r = i.pop()), r && r.isCancellationRequested) return Promise.reject(Pfe());
      const s = `${rWe(t)}.${n}`,
        o = k3n({
          source: "rpc",
          rpcMethod: s,
          rpcPhase: "request",
          ...Jga(s, i)
        }, () => Qne.serializeRequestArguments(i, this._uriReplacer)),
        a = ++this._lastMessageId,
        c = new tbm(),
        l = r ? r.onCancellationRequested(() => {
          const g = Qne.serializeCancel(a);
          this._logger?.logOutgoing(g.byteLength, a, 0, "cancel"), this._protocol.send(g);
        }) : Ee.None,
        u = _zn(s, i),
        h = Date.now();
      this._pendingRPCs.set(a, new K9S(c, l, u, h)), this._checkPendingRPCLimits(), this._onWillSendRequest(a), this._recordOutgoingRPCHistory(u, this._pendingRPCs.size, this._unacknowledgedCount, h);
      const p = Qne.serializeRequest(a, t, n, o, !!r);
      if (this._logger?.logOutgoing(p.byteLength, a, 0, `request: ${s}(`, i), kGe() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: a,
          method: u,
          fullMethodName: s,
          byteLength: p.byteLength,
          isNotify: !1,
          timestamp: h,
          args: i
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(u, p.byteLength, !1);
      } catch {}
      return this._protocol.send(p), c;
    }
    _remoteNotify(t, n, i) {
      if (this._isDisposed) return;
      const r = `${rWe(t)}.${n}`,
        s = k3n({
          source: "rpc",
          rpcMethod: r,
          rpcPhase: "notify",
          ...Jga(r, i)
        }, () => Qne.serializeRequestArguments(i, this._uriReplacer)),
        o = Qne.serializeRequest(0, t, n, s, !1),
        a = _zn(r, i),
        c = Date.now();
      if (this._recordOutgoingRPCHistory(a, this._pendingRPCs.size, this._unacknowledgedCount, c), this._logger?.logOutgoing(o.byteLength, 0, 0, `notify: ${r}(`, i), kGe() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: 0,
          method: a,
          fullMethodName: r,
          byteLength: o.byteLength,
          isNotify: !0,
          timestamp: c,
          args: i
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(a, o.byteLength, !0);
      } catch {}
      this._protocol.send(o);
    }
    _checkPendingRPCLimits() {
      const t = this._pendingRPCs.size;
      t >= aC.PENDING_RPC_WARNING_THRESHOLD && !this._hasPendingRPCWarningLogged && (this._hasPendingRPCWarningLogged = !0, this._logPendingRPCWarning(t));
    }
    _logPendingRPCWarning(t) {
      const n = new Map();
      for (const c of this._pendingRPCs.values()) {
        const l = c.method;
        n.set(l, (n.get(l) || 0) + 1);
      }
      const i = Array.from(n.entries()).sort((c, l) => l[1] - c[1]),
        r = i.slice(0, 10),
        s = r.map(([c, l]) => `  ${c}: ${l}`).join(`
`);
      console.warn(`[RPCProtocol] Pending RPC count (${t}) exceeded threshold ${aC.PENDING_RPC_WARNING_THRESHOLD}. Top pending methods:
${s}`);
      const o = i.map(([c, l]) => `${c}: ${l}`).join(`
`),
        a = [`Pending RPC count: ${t}`, `Threshold: ${aC.PENDING_RPC_WARNING_THRESHOLD}`, `Timestamp: ${new Date().toISOString()}`, "", "All pending methods by count:", o].join(`
`);
      Jm(new Error(`[RPCProtocol] Pending RPC storm detected: ${t} pending RPCs`), {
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
            pendingCount: t,
            threshold: aC.PENDING_RPC_WARNING_THRESHOLD,
            topMethods: Object.fromEntries(r)
          },
          fingerprint: ["rpc-protocol-pending-rpc-storm"]
        }
      });
    }
    _reportIncomingDrainBlock(t) {
      const n = [...t.messageCounts.entries()].sort((c, l) => l[1] - c[1]),
        i = n.slice(0, 20),
        r = [...t.commandCounts.entries()].sort((c, l) => l[1].count - c[1].count),
        s = new Set();
      for (const [c] of r.slice(0, 20)) s.add(c);
      for (const [c] of [...t.commandCounts.entries()].sort((l, u) => u[1].bytes - l[1].bytes).slice(0, 20)) s.add(c);
      const o = {};
      for (const c of s) o[c] = t.commandCounts.get(c);
      const a = [`Drain duration: ${t.durationMs}ms`, `Threshold: ${bzn}ms`, `Messages processed: ${t.messageCount}`, `Total wire bytes: ${t.totalBytes}`, `Distinct labels truncated: ${t.truncated}`, `Distinct commands truncated: ${t.commandsTruncated}`, `Timestamp: ${new Date().toISOString()}`, "", "All messages by count:", n.map(([c, l]) => `${c}: ${l}`).join(`
`), "", "Commands by count (id / setContext:<key>):", r.map(([c, l]) => `${c}: ${l.count} (${l.bytes}B)`).join(`
`)].join(`
`);
      Jm(new Error(`[RPCProtocol] Incoming RPC drain block detected: ${t.messageCount} messages in ~${t.durationMs}ms`), {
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
            durationMs: t.durationMs,
            thresholdMs: bzn,
            messageCount: t.messageCount,
            totalBytes: t.totalBytes,
            truncated: t.truncated,
            commandsTruncated: t.commandsTruncated,
            topMessages: Object.fromEntries(i),
            topCommands: o
          },
          fingerprint: ["rpc-protocol-incoming-drain-block"]
        }
      });
    }
  };
Qat.PENDING_RPC_WARNING_THRESHOLD = 1e5, Qat.RPC_CHANNEL_HISTORY_WINDOW_MS = 30 * 1e3, Qat.RPC_CHANNEL_HISTORY_BUCKET_MS = 1e3, Qat.RPC_CHANNEL_HISTORY_BUCKET_COUNT = Qat.RPC_CHANNEL_HISTORY_WINDOW_MS / Qat.RPC_CHANNEL_HISTORY_BUCKET_MS, Qat.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT = 5;