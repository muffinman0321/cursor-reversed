var $p = class Sk {
  constructor(n, a) {
    this._getThresholdMs = n, this._onReport = a, this._runStartMs = -1, this._lastEndMs = -1, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._lastReportMs = -1, this._messageCounts = new Map(), this._commandCounts = new Map();
  }
  onMessageStart(n, a) {
    (this._runStartMs < 0 || n - this._lastEndMs > Sk.BREAK_GAP_MS) && (this._runStartMs = n, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._messageCounts.clear(), this._commandCounts.clear()), this._messageCount++, this._totalBytes += a;
  }
  noteLabel(n) {
    const a = this._messageCounts.get(n);
    a !== void 0 ? this._messageCounts.set(n, a + 1) : this._messageCounts.size < Sk.MAX_TRACKED_LABELS ? this._messageCounts.set(n, 1) : this._truncated = !0;
  }
  noteCommand(n, a) {
    const r = this._commandCounts.get(n);
    r !== void 0 ? (r.count++, r.bytes += a) : this._commandCounts.size < Sk.MAX_TRACKED_COMMANDS ? this._commandCounts.set(n, {
      count: 1,
      bytes: a
    }) : this._commandsTruncated = !0;
  }
  onMessageEnd(n) {
    if (this._lastEndMs = n, this._reportedForRun) return;
    const a = this._getThresholdMs();
    if (a <= 0) return;
    const r = n - this._runStartMs;
    if (!(r < a) && (this._reportedForRun = !0, !(this._lastReportMs >= 0 && n - this._lastReportMs < Sk.REPORT_COOLDOWN_MS))) {
      this._lastReportMs = n;
      try {
        this._onReport({
          durationMs: r,
          messageCount: this._messageCount,
          totalBytes: this._totalBytes,
          messageCounts: this._messageCounts,
          commandCounts: this._commandCounts,
          truncated: this._truncated,
          commandsTruncated: this._commandsTruncated
        });
      } catch {}
    }
  }
};
$p.BREAK_GAP_MS = 50, $p.MAX_TRACKED_LABELS = 256, $p.MAX_TRACKED_COMMANDS = 64, $p.REPORT_COOLDOWN_MS = 6e4;
var Z4 = $p,
  iM = class l_e {
    constructor() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
    shouldDefer(n) {
      return this._lastEndMs >= 0 && n - this._lastEndMs > Z4.BREAK_GAP_MS && (this._runAccumMs = 0), this._runAccumMs > l_e.SYNC_BUDGET_MS;
    }
    noteDispatched(n, a) {
      this._runAccumMs += a - n, this._lastEndMs = a;
    }
    reset() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
  };
iM.clockNow = globalThis.performance && typeof globalThis.performance.now == "function" ? globalThis.performance.now.bind(globalThis.performance) : Date.now, iM.SYNC_BUDGET_MS = 32;
var Xc = iM,
  eCe = Symbol.for("rpcProtocol"),
  nCe = Symbol.for("rpcProxy"),
  aCe = "$notify",
  e8 = 3e3,
  Ni = class sn extends ($4 = pe, K4 = eCe, $4) {
    constructor(n, a = null, r = null, s = null, o = !1) {
      super(), this[K4] = !0, this._onDidChangeResponsiveState = this._register(new w()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._incomingDrainTracker = new Z4(() => gf, i => this._reportIncomingDrainBlock(i)), this._ingressGovernor = new Xc(), this._deferredIncoming = [], this._deferredIncomingHead = 0, this._incomingFlushScheduled = !1, this._yieldOnIncomingStorms = o, this._protocol = n, this._logger = a, this._metricsRecorder = s, this._uriTransformer = r, this._uriReplacer = Zye(this._uriTransformer), this._isDisposed = !1, this._locals = [], this._proxies = [];
      for (let i = 0, l = p5.count; i < l; i++) this._locals[i] = null, this._proxies[i] = null;
      this._lastMessageId = 0, this._cancelInvokedHandlers = Object.create(null), this._pendingRPCs = new Map(), this._outgoingRPCHistory = Array.from({
        length: sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => sn._createOutgoingRPCHistoryBucket()), this._incomingRPCHistory = Array.from({
        length: sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => sn._createIncomingRPCHistoryBucket()), this._incomingMessageHistory = Array.from({
        length: sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT
      }, () => sn._createIncomingMessageHistoryBucket()), this._responsiveState = 0, this._unacknowledgedCount = 0, this._unresponsiveTime = 0, this._hasPendingRPCWarningLogged = !1, this._asyncCheckUresponsive = this._register(new yo(() => this._checkUnresponsive(), 1e3)), this._register(this._protocol.onMessage(i => this._onIncomingMessage(i)));
    }
    dispose() {
      this._isDisposed = !0, this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
      for (const [n, a] of this._pendingRPCs) this._pendingRPCs.delete(n), a.resolveErr(fp());
      this._locals.length = 0, this._proxies.length = 0;
      for (const n in this._cancelInvokedHandlers) delete this._cancelInvokedHandlers[n];
      for (let n = 0; n < this._outgoingRPCHistory.length; n++) this._outgoingRPCHistory[n] = sn._createOutgoingRPCHistoryBucket();
      for (let n = 0; n < this._incomingRPCHistory.length; n++) this._incomingRPCHistory[n] = sn._createIncomingRPCHistoryBucket();
      for (let n = 0; n < this._incomingMessageHistory.length; n++) this._incomingMessageHistory[n] = sn._createIncomingMessageHistoryBucket();
      super.dispose();
    }
    drain() {
      return typeof this._protocol.drain == "function" ? this._protocol.drain() : Promise.resolve();
    }
    _onWillSendRequest(n) {
      this._unacknowledgedCount === 0 && (this._unresponsiveTime = Date.now() + e8), this._unacknowledgedCount++, this._asyncCheckUresponsive.isScheduled() || this._asyncCheckUresponsive.schedule();
    }
    _onDidReceiveAcknowledge(n) {
      const a = this._pendingRPCs.get(n);
      a && (a.startedAt = void 0), this._unresponsiveTime = Date.now() + e8, this._unacknowledgedCount--, this._setResponsiveState(0);
    }
    _checkUnresponsive() {
      this._unacknowledgedCount !== 0 && (Date.now() > this._unresponsiveTime ? this._setResponsiveState(1) : this._asyncCheckUresponsive.schedule());
    }
    _setResponsiveState(n) {
      this._responsiveState !== n && (this._responsiveState = n, this._onDidChangeResponsiveState.fire(this._responsiveState));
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
    static _getTopMethodCounts(n) {
      return Array.from(n.entries()).sort((a, r) => r[1] - a[1]).slice(0, sn.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([a, r]) => ({
        method: a,
        count: r
      }));
    }
    static _getFallbackMessageName(n) {
      switch (n) {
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
          return `unknown:${n}`;
      }
    }
    _recordOutgoingRPCHistory(n, a, r, s) {
      if (!$t) return;
      const o = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = Math.floor(s / o) * o,
        l = Math.floor(i / o) % sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        m = this._outgoingRPCHistory[l];
      m.bucketStartMs !== i && (m.bucketStartMs = i, m.outgoingCount = 0, m.maxPendingRPCRepliesCount = 0, m.maxUnacknowledgedCount = 0, m.methodCounts.clear()), m.outgoingCount++, m.maxPendingRPCRepliesCount = Math.max(m.maxPendingRPCRepliesCount, a), m.maxUnacknowledgedCount = Math.max(m.maxUnacknowledgedCount, r), m.methodCounts.set(n, (m.methodCounts.get(n) ?? 0) + 1);
    }
    _recordIncomingRPCHistory(n, a) {
      if (!$t) return;
      const r = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        s = Math.floor(a / r) * r,
        o = Math.floor(s / r) % sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        i = this._incomingRPCHistory[o];
      i.bucketStartMs !== s && (i.bucketStartMs = s, i.incomingCount = 0, i.methodCounts.clear()), i.incomingCount++, i.methodCounts.set(n, (i.methodCounts.get(n) ?? 0) + 1);
    }
    _recordIncomingMessageHistory(n, a, r, s) {
      if (!$t) return;
      const o = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        i = Math.floor(s / o) * o,
        l = Math.floor(i / o) % sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        m = this._incomingMessageHistory[l];
      m.bucketStartMs !== i && (m.bucketStartMs = i, m.byteCount = 0, m.messageBytes.clear()), m.byteCount += r;
      const d = `${n}:${a}`;
      m.messageBytes.set(d, (m.messageBytes.get(d) ?? 0) + r);
    }
    _getOutgoingRPCHistorySnapshot(n) {
      const a = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        r = sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = Math.floor(n / a) * a - (r - 1) * a,
        i = [];
      let l = 0,
        m = 0,
        d = 0,
        u = null,
        p = 0;
      for (let _ = 0; _ < r; _++) {
        const g = o + _ * a,
          v = Math.floor(g / a) % r,
          R = this._outgoingRPCHistory[v],
          E = R.bucketStartMs === g,
          S = E ? sn._getTopMethodCounts(R.methodCounts) : [],
          C = E ? R.outgoingCount : 0,
          I = E ? R.maxPendingRPCRepliesCount : 0,
          M = E ? R.maxUnacknowledgedCount : 0;
        C > l && (l = C, u = S[0]?.method ?? null, p = S[0]?.count ?? 0), m = Math.max(m, I), d = Math.max(d, M), i.push({
          ageMs: n - g,
          outgoingCount: C,
          maxPendingRPCRepliesCount: I,
          maxUnacknowledgedCount: M,
          topMethods: S
        });
      }
      return {
        windowMs: sn.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: a,
        buckets: i,
        peakOutgoingCount: l,
        peakPendingRPCRepliesCount: m,
        peakUnacknowledgedCount: d,
        peakMethodName: u,
        peakMethodCount: p
      };
    }
    _getIncomingRPCHistorySnapshot(n) {
      const a = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        r = sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = Math.floor(n / a) * a - (r - 1) * a,
        i = [];
      let l = 0,
        m = null,
        d = 0;
      for (let u = 0; u < r; u++) {
        const p = o + u * a,
          _ = Math.floor(p / a) % r,
          g = this._incomingRPCHistory[_],
          v = g.bucketStartMs === p,
          R = v ? sn._getTopMethodCounts(g.methodCounts) : [],
          E = v ? g.incomingCount : 0;
        E > l && (l = E, m = R[0]?.method ?? null, d = R[0]?.count ?? 0), i.push({
          ageMs: n - p,
          incomingCount: E,
          topMethods: R
        });
      }
      return {
        windowMs: sn.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: a,
        buckets: i,
        peakIncomingCount: l,
        peakMethodName: m,
        peakMethodCount: d
      };
    }
    _getIncomingMessageHistorySnapshot(n) {
      const a = sn.RPC_CHANNEL_HISTORY_BUCKET_MS,
        r = sn.RPC_CHANNEL_HISTORY_BUCKET_COUNT,
        o = Math.floor(n / a) * a - (r - 1) * a,
        i = [];
      let l = 0,
        m = 0,
        d = null,
        u = null;
      for (let p = 0; p < r; p++) {
        const _ = o + p * a,
          g = Math.floor(_ / a) % r,
          v = this._incomingMessageHistory[g],
          R = v.bucketStartMs === _,
          E = R ? Array.from(v.messageBytes.entries()).sort((C, I) => I[1] - C[1]).slice(0, sn.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT).map(([C, I]) => {
            const {
              frameType: M,
              method: N
            } = sn._splitIncomingMessageKey(C);
            return {
              frameType: M,
              method: N,
              bytes: I
            };
          }) : [],
          S = R ? v.byteCount : 0;
        l = Math.max(l, S), R && E.length > 0 && E[0].bytes > m && (m = E[0].bytes, d = E[0].frameType, u = E[0].method), i.push({
          ageMs: n - _,
          byteCount: S,
          topMessages: E
        });
      }
      return {
        windowMs: sn.RPC_CHANNEL_HISTORY_WINDOW_MS,
        bucketMs: a,
        buckets: i,
        peakByteCount: l,
        peakMessageFrameType: d,
        peakMessageMethod: u,
        peakMessageBytes: m
      };
    }
    static _splitIncomingMessageKey(n) {
      const a = n.indexOf(":");
      if (a < 0) return {
        frameType: "unknown",
        method: n
      };
      const r = n.slice(0, a),
        s = n.slice(a + 1);
      return {
        frameType: r,
        method: s
      };
    }
    _getRPCChannelHistorySnapshot(n) {
      return {
        outgoingRpcHistory: this._getOutgoingRPCHistorySnapshot(n),
        incomingRpcHistory: this._getIncomingRPCHistorySnapshot(n),
        incomingMessageHistory: this._getIncomingMessageHistorySnapshot(n)
      };
    }
    getDiagnostics() {
      const n = Date.now(),
        a = new Set();
      let r = null,
        s = null,
        o = null,
        i = null,
        l = 0,
        m = null,
        d = null;
      for (const p of this._pendingRPCs.values()) {
        const _ = p.method;
        a.add(_);
        const g = n - p.sentAt;
        (r === null || g > r) && (r = g, s = _), !Qye.has(_) && (o === null || g > o) && (o = g, i = _);
        const v = p.startedAt;
        if (typeof v == "number") {
          l++;
          const R = n - v;
          (m === null || R > m) && (m = R, d = _);
        }
      }
      const u = this._unacknowledgedCount === 0 ? null : this._unresponsiveTime - n;
      return {
        responsiveState: this._responsiveState === 0 ? "responsive" : "unresponsive",
        pendingRPCRepliesCount: this._pendingRPCs.size,
        unacknowledgedCount: this._unacknowledgedCount,
        msUntilUnresponsive: u,
        distinctPendingMethodCount: a.size,
        oldestPendingMethodAgeMs: r,
        oldestPendingMethodName: s,
        oldestActionablePendingMethodAgeMs: o,
        oldestActionablePendingMethodName: i,
        startedUnacknowledgedCount: l,
        oldestStartedUnacknowledgedMethodAgeMs: m,
        oldestStartedUnacknowledgedMethodName: d,
        rpcChannelHistory: $t ? this._getRPCChannelHistorySnapshot(n) : void 0
      };
    }
    transformIncomingURIs(n) {
      return this._uriTransformer ? Up(n, this._uriTransformer) : n;
    }
    getProxy(n) {
      const {
        nid: a,
        sid: r
      } = n;
      return this._proxies[a] || (this._proxies[a] = this._createProxy(a, r)), this._proxies[a];
    }
    _createProxy(n, a) {
      const r = {
        get: (s, o) => (typeof o == "string" && !s[o] && o.charCodeAt(0) === te.DollarSign && (s[o] = (...i) => o.startsWith(aCe) ? (this._remoteNotify(n, o, i), Promise.resolve(void 0)) : this._remoteCall(n, o, i)), o === nCe ? a : s[o])
      };
      return new Proxy(Object.create(null), r);
    }
    set(n, a) {
      return this._locals[n.nid] = a, a;
    }
    assertRegistered(n) {
      for (let a = 0, r = n.length; a < r; a++) {
        const s = n[a];
        if (!this._locals[s.nid]) throw new Error(`Missing proxy instance ${s.sid}`);
      }
    }
    static _isAcknowledgedMessage(n) {
      return n.byteLength === 5 && n.readUInt8(0) === 5;
    }
    _hasDeferredIncoming() {
      return this._deferredIncomingHead < this._deferredIncoming.length;
    }
    _onIncomingMessage(n) {
      if (!this._yieldOnIncomingStorms) {
        this._receiveOneMessage(n);
        return;
      }
      if (this._hasDeferredIncoming()) {
        if (sn._isAcknowledgedMessage(n)) {
          this._receiveOneMessage(n);
          return;
        }
        this._deferredIncoming.push(n), this._scheduleIncomingFlush();
        return;
      }
      const a = Xc.clockNow();
      if (this._ingressGovernor.shouldDefer(a)) {
        this._deferredIncoming.push(n), this._scheduleIncomingFlush();
        return;
      }
      this._receiveOneMessage(n), this._ingressGovernor.noteDispatched(a, Xc.clockNow());
    }
    _scheduleIncomingFlush() {
      this._incomingFlushScheduled || (this._incomingFlushScheduled = !0, SA(() => this._flushDeferredIncoming()));
    }
    _flushDeferredIncoming() {
      if (this._incomingFlushScheduled = !1, this._isDisposed) {
        this._deferredIncoming.length = 0, this._deferredIncomingHead = 0;
        return;
      }
      const n = Xc.clockNow();
      for (; this._hasDeferredIncoming();) {
        const a = this._deferredIncoming[this._deferredIncomingHead];
        this._deferredIncoming[this._deferredIncomingHead] = void 0, this._deferredIncomingHead++;
        try {
          this._receiveOneMessage(a);
        } catch (r) {
          On(r);
        }
        if (Xc.clockNow() - n > Xc.SYNC_BUDGET_MS) break;
      }
      this._hasDeferredIncoming() ? this._scheduleIncomingFlush() : (this._deferredIncoming.length = 0, this._deferredIncomingHead = 0, this._ingressGovernor.reset());
    }
    _receiveOneMessage(n) {
      if (this._isDisposed) return;
      const a = n.byteLength,
        r = la.read(n, 0),
        s = r.readUInt8(),
        o = r.readUInt32(),
        i = Date.now(),
        l = gf > 0;
      l && this._incomingDrainTracker.onMessageStart(i, a);
      try {
        this._dispatchOneMessage(n, r, s, o, a, i, l);
      } finally {
        l && this._incomingDrainTracker.onMessageEnd(Date.now());
      }
    }
    _dispatchOneMessage(n, a, r, s, o, i, l) {
      switch (r) {
        case 1:
        case 2:
          {
            let {
              rpcId: m,
              method: d,
              args: u
            } = Ct.deserializeRequestJSONArgs(a, s === 0 ? "notify" : "request");
            if ($t || l) {
              const p = `${No(m)}.${d}`;
              if (this._noteIncomingMessage("req", Kp(p, u), o, i, l), l) {
                const _ = Q4(p, u);
                _ !== void 0 && this._incomingDrainTracker.noteCommand(_, o);
              }
            }
            this._uriTransformer && (u = Up(u, this._uriTransformer)), this._receiveRequest(o, s, m, d, u, r === 2);
            break;
          }
        case 3:
        case 4:
          {
            let {
              rpcId: m,
              method: d,
              args: u
            } = Ct.deserializeRequestMixedArgs(a, s === 0 ? "notify" : "request");
            if ($t || l) {
              const p = `${No(m)}.${d}`;
              if (this._noteIncomingMessage("req", Kp(p, u), o, i, l), l) {
                const _ = Q4(p, u);
                _ !== void 0 && this._incomingDrainTracker.noteCommand(_, o);
              }
            }
            this._uriTransformer && (u = Up(u, this._uriTransformer)), this._receiveRequest(o, s, m, d, u, r === 4);
            break;
          }
        case 13:
          {
            const m = this._pendingRPCs.get(s);
            m && (m.startedAt = i), this._logger?.logIncoming(o, s, 0, "requestStarted");
            break;
          }
        case 5:
          {
            l && this._incomingDrainTracker.noteLabel("ack"), this._logger?.logIncoming(o, s, 0, "ack"), this._onDidReceiveAcknowledge(s);
            break;
          }
        case 6:
          {
            l && this._incomingDrainTracker.noteLabel("cancel"), this._receiveCancel(o, s);
            break;
          }
        case 7:
          {
            ($t || l) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l), this._receiveReply(o, s, void 0);
            break;
          }
        case 9:
          {
            ($t || l) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l);
            let m = Ct.deserializeReplyOKJSON(a, this._getPendingRPCParseContext(s, "reply"));
            this._uriTransformer && (m = Up(m, this._uriTransformer)), this._receiveReply(o, s, m);
            break;
          }
        case 10:
          {
            ($t || l) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l);
            const m = Ct.deserializeReplyOKJSONWithBuffers(a, this._uriTransformer, this._getPendingRPCParseContext(s, "reply"));
            this._receiveReply(o, s, m);
            break;
          }
        case 8:
          {
            ($t || l) && this._noteIncomingMessage("reply", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l);
            const m = Ct.deserializeReplyOKVSBuffer(a);
            this._receiveReply(o, s, m);
            break;
          }
        case 11:
          {
            ($t || l) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l);
            let m = Ct.deserializeReplyErrError(a, this._getPendingRPCParseContext(s, "replyErr"));
            this._uriTransformer && (m = Up(m, this._uriTransformer)), this._receiveReplyErr(o, s, m);
            break;
          }
        case 12:
          {
            ($t || l) && this._noteIncomingMessage("replyErr", this._pendingRPCs.get(s)?.method ?? sn._getFallbackMessageName(r), o, i, l), this._receiveReplyErr(o, s, void 0);
            break;
          }
        default:
          ($t || l) && this._noteIncomingMessage("unknown", `unknown:${r}`, o, i, l), console.error("received unexpected message"), console.error(n);
      }
    }
    _noteIncomingMessage(n, a, r, s, o) {
      $t && this._recordIncomingMessageHistory(n, a, r, s), o && this._incomingDrainTracker.noteLabel(`${n}:${a}`);
    }
    _getPendingRPCParseContext(n, a) {
      const r = this._pendingRPCs.get(n)?.method;
      if (r) return {
        source: "rpc",
        rpcMethod: r,
        rpcPhase: a
      };
    }
    _receiveRequest(n, a, r, s, o, i) {
      const l = `${No(r)}.${s}`,
        m = Kp(l, o),
        d = Date.now();
      if (this._logger?.logIncoming(n, a, 1, `receiveRequest ${l}(`, o), this._recordIncomingRPCHistory(m, d), Kl() && this._metricsRecorder) try {
        this._metricsRecorder.onDidReceiveRequest?.({
          direction: "extensionHostToRenderer",
          requestId: a,
          method: m,
          fullMethodName: l,
          byteLength: n,
          isNotify: a === 0,
          timestamp: d,
          args: o
        });
      } catch {}
      try {
        this._metricsRecorder?.onReceiveRequest(m, n, a === 0);
      } catch {}
      if (a === 0) {
        this._invokeHandler(r, s, o).catch(R => On(R));
        return;
      }
      const u = String(a);
      if (a !== 0 && X4) {
        const R = Ct.serializeRequestStarted(a);
        this._logger?.logOutgoing(R.byteLength, a, 1, "requestStarted"), this._protocol.send(R);
      }
      let p, _;
      if (i) {
        const R = new on();
        o.push(R.token), p = this._invokeHandler(r, s, o), _ = () => R.cancel();
      } else p = this._invokeHandler(r, s, o);
      _ && (this._cancelInvokedHandlers[u] = _);
      const g = Ct.serializeAcknowledged(a);
      this._logger?.logOutgoing(g.byteLength, a, 1, "ack"), this._protocol.send(g);
      const v = oM(l, o);
      p.then(R => {
        delete this._cancelInvokedHandlers[u];
        const E = _f({
          source: "rpc",
          rpcMethod: l,
          rpcPhase: "reply",
          ...v
        }, () => Ct.serializeReplyOK(a, R, this._uriReplacer));
        if (this._logger?.logOutgoing(E.byteLength, a, 1, "reply:", R), Kl() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: a,
            method: m,
            fullMethodName: l,
            byteLength: E.byteLength,
            ok: !0,
            latencyMs: Date.now() - d,
            timestamp: Date.now(),
            value: R
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: m,
            byteLength: E.byteLength,
            ok: !0,
            latencyMs: Date.now() - d
          });
        } catch {}
        this._protocol.send(E);
      }, R => {
        delete this._cancelInvokedHandlers[u];
        const E = _f({
          source: "rpc",
          rpcMethod: l,
          rpcPhase: "replyErr",
          ...v
        }, () => Ct.serializeReplyErr(a, R));
        if (this._logger?.logOutgoing(E.byteLength, a, 1, "replyErr:", R), Kl() && this._metricsRecorder) try {
          this._metricsRecorder.onWillSendReply?.({
            direction: "extensionHostToRenderer",
            requestId: a,
            method: m,
            fullMethodName: l,
            byteLength: E.byteLength,
            ok: !1,
            latencyMs: Date.now() - d,
            timestamp: Date.now(),
            value: R
          });
        } catch {}
        try {
          this._metricsRecorder?.onSendReply({
            method: m,
            byteLength: E.byteLength,
            ok: !1,
            latencyMs: Date.now() - d
          });
        } catch {}
        this._protocol.send(E);
      });
    }
    _receiveCancel(n, a) {
      this._logger?.logIncoming(n, a, 1, "receiveCancel");
      const r = String(a),
        s = this._cancelInvokedHandlers[r];
      delete this._cancelInvokedHandlers[r], s?.();
    }
    _receiveReply(n, a, r) {
      this._logger?.logIncoming(n, a, 0, "receiveReply:", r);
      const s = this._pendingRPCs.get(a);
      if (s) {
        if (this._metricsRecorder) {
          const o = s.method,
            i = s.sentAt;
          if (Kl()) try {
            this._metricsRecorder.onDidReceiveReply?.({
              direction: "rendererToExtensionHost",
              requestId: a,
              method: o,
              fullMethodName: o,
              byteLength: n,
              ok: !0,
              latencyMs: Date.now() - i,
              timestamp: Date.now(),
              value: r
            });
          } catch {}
          try {
            this._metricsRecorder.onReceiveReply({
              method: o,
              byteLength: n,
              ok: !0,
              latencyMs: Date.now() - i
            });
          } catch {}
        }
        this._pendingRPCs.delete(a), s.resolveOk(r);
      }
    }
    _receiveReplyErr(n, a, r) {
      this._logger?.logIncoming(n, a, 0, "receiveReplyErr:", r);
      const s = this._pendingRPCs.get(a);
      if (!s) return;
      if (this._metricsRecorder) {
        const i = s.method,
          l = s.sentAt;
        if (Kl()) try {
          this._metricsRecorder.onDidReceiveReply?.({
            direction: "rendererToExtensionHost",
            requestId: a,
            method: i,
            fullMethodName: i,
            byteLength: n,
            ok: !1,
            latencyMs: Date.now() - l,
            timestamp: Date.now(),
            value: r
          });
        } catch {}
        try {
          this._metricsRecorder.onReceiveReply({
            method: i,
            byteLength: n,
            ok: !1,
            latencyMs: Date.now() - l
          });
        } catch {}
      }
      this._pendingRPCs.delete(a);
      let o;
      r && (r.$isError ? (o = new Error(), o.name = r.name, o.message = r.message, o.stack = r.stack) : o = r), s.resolveErr(o);
    }
    _invokeHandler(n, a, r) {
      try {
        return Promise.resolve(this._doInvokeHandler(n, a, r));
      } catch (s) {
        return Promise.reject(s);
      }
    }
    _doInvokeHandler(n, a, r) {
      const s = this._locals[n];
      if (!s) throw new Error("Unknown actor " + No(n));
      const o = s[a];
      if (typeof o != "function") throw new Error("Unknown method " + a + " on actor " + No(n));
      return o.apply(s, r);
    }
    _remoteCall(n, a, r) {
      if (this._isDisposed) return new jye();
      let s = null;
      if (r.length > 0 && Cn.isCancellationToken(r[r.length - 1]) && (s = r.pop()), s && s.isCancellationRequested) return Promise.reject(fp());
      const o = `${No(n)}.${a}`,
        i = _f({
          source: "rpc",
          rpcMethod: o,
          rpcPhase: "request",
          ...oM(o, r)
        }, () => Ct.serializeRequestArguments(r, this._uriReplacer)),
        l = ++this._lastMessageId,
        m = new W4(),
        d = s ? s.onCancellationRequested(() => {
          const g = Ct.serializeCancel(l);
          this._logger?.logOutgoing(g.byteLength, l, 0, "cancel"), this._protocol.send(g);
        }) : pe.None,
        u = Kp(o, r),
        p = Date.now();
      this._pendingRPCs.set(l, new rCe(m, d, u, p)), this._checkPendingRPCLimits(), this._onWillSendRequest(l), this._recordOutgoingRPCHistory(u, this._pendingRPCs.size, this._unacknowledgedCount, p);
      const _ = Ct.serializeRequest(l, n, a, i, !!s);
      if (this._logger?.logOutgoing(_.byteLength, l, 0, `request: ${o}(`, r), Kl() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: l,
          method: u,
          fullMethodName: o,
          byteLength: _.byteLength,
          isNotify: !1,
          timestamp: p,
          args: r
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(u, _.byteLength, !1);
      } catch {}
      return this._protocol.send(_), m;
    }
    _remoteNotify(n, a, r) {
      if (this._isDisposed) return;
      const s = `${No(n)}.${a}`,
        o = _f({
          source: "rpc",
          rpcMethod: s,
          rpcPhase: "notify",
          ...oM(s, r)
        }, () => Ct.serializeRequestArguments(r, this._uriReplacer)),
        i = Ct.serializeRequest(0, n, a, o, !1),
        l = Kp(s, r),
        m = Date.now();
      if (this._recordOutgoingRPCHistory(l, this._pendingRPCs.size, this._unacknowledgedCount, m), this._logger?.logOutgoing(i.byteLength, 0, 0, `notify: ${s}(`, r), Kl() && this._metricsRecorder) try {
        this._metricsRecorder.onWillSendRequest?.({
          direction: "rendererToExtensionHost",
          requestId: 0,
          method: l,
          fullMethodName: s,
          byteLength: i.byteLength,
          isNotify: !0,
          timestamp: m,
          args: r
        });
      } catch {}
      try {
        this._metricsRecorder?.onSendRequest(l, i.byteLength, !0);
      } catch {}
      this._protocol.send(i);
    }
    _checkPendingRPCLimits() {
      const n = this._pendingRPCs.size;
      n >= sn.PENDING_RPC_WARNING_THRESHOLD && !this._hasPendingRPCWarningLogged && (this._hasPendingRPCWarningLogged = !0, this._logPendingRPCWarning(n));
    }
    _logPendingRPCWarning(n) {
      const a = new Map();
      for (const m of this._pendingRPCs.values()) {
        const d = m.method;
        a.set(d, (a.get(d) || 0) + 1);
      }
      const r = Array.from(a.entries()).sort((m, d) => d[1] - m[1]),
        s = r.slice(0, 10),
        o = s.map(([m, d]) => `  ${m}: ${d}`).join(`
`);
      console.warn(`[RPCProtocol] Pending RPC count (${n}) exceeded threshold ${sn.PENDING_RPC_WARNING_THRESHOLD}. Top pending methods:
${o}`);
      const i = r.map(([m, d]) => `${m}: ${d}`).join(`
`),
        l = [`Pending RPC count: ${n}`, `Threshold: ${sn.PENDING_RPC_WARNING_THRESHOLD}`, `Timestamp: ${new Date().toISOString()}`, "", "All pending methods by count:", i].join(`
`);
      Oo(new Error(`[RPCProtocol] Pending RPC storm detected: ${n} pending RPCs`), {
        attachments: [{
          filename: "pending-rpc-summary.txt",
          data: new TextEncoder().encode(l),
          contentType: "text/plain"
        }],
        captureContext: {
          tags: {
            client_error_type: "rpc_pending_storm"
          },
          extra: {
            pendingCount: n,
            threshold: sn.PENDING_RPC_WARNING_THRESHOLD,
            topMethods: Object.fromEntries(s)
          },
          fingerprint: ["rpc-protocol-pending-rpc-storm"]
        }
      });
    }
    _reportIncomingDrainBlock(n) {
      const a = [...n.messageCounts.entries()].sort((m, d) => d[1] - m[1]),
        r = a.slice(0, 20),
        s = [...n.commandCounts.entries()].sort((m, d) => d[1].count - m[1].count),
        o = new Set();
      for (const [m] of s.slice(0, 20)) o.add(m);
      for (const [m] of [...n.commandCounts.entries()].sort((d, u) => u[1].bytes - d[1].bytes).slice(0, 20)) o.add(m);
      const i = {};
      for (const m of o) i[m] = n.commandCounts.get(m);
      const l = [`Drain duration: ${n.durationMs}ms`, `Threshold: ${gf}ms`, `Messages processed: ${n.messageCount}`, `Total wire bytes: ${n.totalBytes}`, `Distinct labels truncated: ${n.truncated}`, `Distinct commands truncated: ${n.commandsTruncated}`, `Timestamp: ${new Date().toISOString()}`, "", "All messages by count:", a.map(([m, d]) => `${m}: ${d}`).join(`
`), "", "Commands by count (id / setContext:<key>):", s.map(([m, d]) => `${m}: ${d.count} (${d.bytes}B)`).join(`
`)].join(`
`);
      Oo(new Error(`[RPCProtocol] Incoming RPC drain block detected: ${n.messageCount} messages in ~${n.durationMs}ms`), {
        attachments: [{
          filename: "incoming-rpc-drain-summary.txt",
          data: new TextEncoder().encode(l),
          contentType: "text/plain"
        }],
        captureContext: {
          level: "warning",
          tags: {
            client_error_type: "rpc_incoming_drain_block"
          },
          extra: {
            durationMs: n.durationMs,
            thresholdMs: gf,
            messageCount: n.messageCount,
            totalBytes: n.totalBytes,
            truncated: n.truncated,
            commandsTruncated: n.commandsTruncated,
            topMessages: Object.fromEntries(r),
            topCommands: i
          },
          fingerprint: ["rpc-protocol-incoming-drain-block"]
        }
      });
    }
  };
Ni.PENDING_RPC_WARNING_THRESHOLD = 1e5, Ni.RPC_CHANNEL_HISTORY_WINDOW_MS = 30 * 1e3, Ni.RPC_CHANNEL_HISTORY_BUCKET_MS = 1e3, Ni.RPC_CHANNEL_HISTORY_BUCKET_COUNT = Ni.RPC_CHANNEL_HISTORY_WINDOW_MS / Ni.RPC_CHANNEL_HISTORY_BUCKET_MS, Ni.RPC_CHANNEL_HISTORY_TOP_METHODS_LIMIT = 5;