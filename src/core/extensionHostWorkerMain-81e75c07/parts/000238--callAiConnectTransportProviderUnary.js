async $callAiConnectTransportProviderUnary(a, n, t, s, r, o) {
    if (this._connectTransportProvider) {
      const i = resolveConnectTransportService(a),
        l = i.methods[n],
        m = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
          serviceName: String(a),
          methodName: n,
          context: "ai_connect_transport_unary"
        });
      o.onCancellationRequested(() => {
        m.abort(`${AI_CONNECT_TRANSPORT_UNARY_CANCEL_SIGNATURE} for ${String(a)}.${n}`);
      });
      const d = m.signal;
      let c;
      try {
        c = l.I.fromBinary(t.buffer);
      } catch (u) {
        throw console.error("CONCERNING!!! PLEASE REPORT TO SUALEH", "ERROR IN THE EXTHOST", u), u;
      }
      try {
        const u = await this._connectTransportProvider.unary(i, l, d, s, r, c),
          _ = Object.fromEntries(u.header),
          T = Object.fromEntries(u.trailer),
          v = getHeaderProto(_),
          g = getHeaderProto(T),
          h = new SimpleUnaryCrossExtensionHostMessage({
            message: u.message.toBinary(),
            header: v,
            trailer: g,
            isError: !1
          });
        return VSBuffer.wrap(h.toBinary());
      } catch (u) {
        const _ = new SimpleUnaryCrossExtensionHostMessage({
          message: new Uint8Array(0),
          isError: !0,
          connectError: serializeErrorForCrossExtHost(u)
        });
        return VSBuffer.wrap(_.toBinary());
      }
    }
    throw new Error("BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. Connect transport provider not initialized. BIG PROBLEM.");
  }
  _createNewController(a) {
    const n = a ?? this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS,
      t = new AsyncIterPushable(n),
      s = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
        context: "ai_connect_transport"
      });
    return {
      promiseQueue: t,
      canceller: s
    };
  }
  _createNewSharedConnectController(a) {
    const n = a ?? this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS,
      t = new AsyncIterPushable(n),
      s = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
        context: "shared_connect_transport"
      });
    return {
      promiseQueue: t,
      canceller: s
    };
  }
  _runSharedConnectStreamCleanup(a) {
    this._sharedConnectStreamCleanup.get(a)?.(), this._sharedConnectStreamCleanup.delete(a), this._sharedConnectStreamIdToStreamController.delete(a);
  }
  _normalizeStreamError(a) {
    const n = a !== null && typeof a == "object" && "details" in a && Array.isArray(a.details) ? a.details[0] : void 0,
      t = n !== null && typeof n == "object" && "value" in n ? n.value : void 0,
      s = reviveLocalAgentBytes(t);
    if (s !== void 0 && n !== null && typeof n == "object" && "value" in n && (n.value = s), a instanceof Error) return a;
    if (a && typeof a == "object") {
      const r = a,
        o = r.code;
      if (typeof o == "number") return new ConnectError(r.rawMessage ?? r.message ?? "Unknown stream error", o, r.metadata, r.details, r.cause);
      if (typeof r.message == "string") return new Error(r.message);
    }
    return new Error(String(a));
  }
  _getTransportHostForServiceMethod(a, n) {
    const t = this._connectTransportProvider;
    if (!(!t || typeof t.getTransportHost != "function")) try {
      return t.getTransportHost(a, n);
    } catch {
      return;
    }
  }
  _getAgentWebSocketDiagnostics(a) {
    if (a === null || typeof a != "object") return {};
    const n = a.agentWebSocketDiagnostics;
    if (n === null || typeof n != "object") return {};
    const t = ["agentWsPhase", "agentWsCloseCode", "agentWsCloseCategory", "agentWsCloseReason", "agentWsOutboundStage", "agentWsElapsedMs", "agentWsClientMessagesQueued", "agentWsClientPayloadBytesQueued"],
      s = {};
    for (const r of t) {
      const o = n[r];
      typeof o == "string" && (s[r] = o.slice(0, 128));
    }
    return s;
  }
  _buildStreamErrorLogContext(a) {
    const {
        error: n,
        service: t,
        method: s,
        streamId: r,
        requestId: o,
        transportHost: i,
        trace_id: l,
        span_id: m,
        timeoutMs: d,
        elapsedMs: c,
        signal: u,
        abortController: _
      } = a,
      T = d ?? AI_CONNECT_TRANSPORT_RPC_TIMEOUT_MS,
      v = F => {
        if (!F) return;
        let V = F;
        if (typeof F == "string") try {
          V = JSON.parse(F);
        } catch {
          return;
        }
        if (Array.isArray(V) && V.length > 0 && V[0]?.debug) try {
          return JSON.stringify(V[0].debug);
        } catch {
          return;
        }
      },
      g = F => {
        const V = F?.cause;
        if (!V) return;
        const X = {};
        return V.address && (X.address = String(V.address)), V.port && (X.port = String(V.port)), V.hostname && (X.hostname = String(V.hostname)), X;
      },
      h = n instanceof ConnectError,
      S = h && n.code === Code.Canceled,
      y = n?.name === "AbortError",
      A = u?.aborted ?? !1,
      C = c > T;
    let M = "unknown";
    S || y || A ? M = "user_abort" : C ? M = "timeout" : h ? M = "connect_error" : n?.cause?.code === "ECONNREFUSED" ? M = "connection_refused" : n?.cause?.code === "ENOTFOUND" ? M = "dns_error" : n?.cause?.syscall && (M = "network_error");
    const b = h && [Code.Unavailable, Code.ResourceExhausted, Code.DeadlineExceeded, Code.Unknown].includes(n.code),
      U = c < 1e3 ? "connection_setup" : "during_stream",
      G = g(n),
      x = v(n?.details);
    return {
      service: t,
      method: s,
      streamId: r,
      requestId: o,
      transportHost: i,
      trace_id: l,
      span_id: m,
      timeoutMs: d !== void 0 ? String(d) : void 0,
      elapsedMs: String(c),
      exceededTimeout: String(c > T),
      errorCategory: M,
      errorPhase: U,
      isUserAbort: String(S),
      isAbortError: String(y),
      isSignalAborted: String(A),
      isTimeout: String(C),
      isConnectError: String(h),
      isRetryable: String(b),
      errorName: n?.name,
      errorMessage: n?.message,
      errorCode: n?.code,
      connectErrorCode: h ? String(n.code) : void 0,
      errorDetails: n?.details,
      errorDetailsDebug: x,
      causeCode: n?.cause?.code,
      causeSyscall: n?.cause?.syscall,
      causeErrno: String(n?.cause?.errno),
      networkErrorInfo: G,
      abortReason: String(_?.getReason()),
      membershipType: this._membershipType,
      ...this._getAgentWebSocketDiagnostics(n)
    };
  }
  async $callAiConnectTransportProviderStream(a, n, t, s, r, o, i) {
    if (this._connectTransportProvider) {
      const l = resolveConnectTransportService(n),
        m = toRawBytesMethod(l.methods[t]);
      if (!this._streamIdToStreamController.get(a)) {
        const {
          promiseQueue: x,
          canceller: F
        } = this._createNewController(s);
        this._streamIdToStreamController.set(a, {
          promiseQueue: x,
          canceller: F
        });
      }
      const c = this._streamIdToStreamController.get(a);
      if (c === void 0) throw new Error("Stream ID not found. BIG PROBLEM.");
      const u = c.canceller;
      i.onCancellationRequested(() => {
        u.abort(`Cancellation token requested for stream ${a}`);
      });
      const _ = u.signal,
        T = c.promiseQueue,
        v = this._streamIdToStreamController,
        g = async function* () {
          try {
            for await (const x of T) {
              if (v.get(a)?.canceller.signal.aborted) break;
              yield m.I.fromBinary(x.buffer);
            }
          } finally {}
        },
        h = r && typeof r == "object" ? r["X-Request-ID"] || r["x-request-id"] || r["request-id"] : void 0,
        S = r && typeof r == "object" ? r : void 0,
        y = S ? S.traceparent || S.Traceparent || S["backend-traceparent"] || S["Backend-Traceparent"] : void 0,
        A = typeof y == "string" ? y.split("-") : void 0,
        C = A?.[3] !== void 0 ? (parseInt(A[3], 16) & 1) === 1 : !1,
        M = C ? A?.[1] : void 0,
        b = C ? A?.[2] : void 0,
        U = Date.now(),
        G = this._getTransportHostForServiceMethod(l.typeName, t) ?? "unknown";
      try {
        this._logStructuredInfo("transport", "Initiating stream connect from extension host", {
          service: l.typeName,
          method: t,
          streamId: a,
          requestId: h ?? "not-found",
          transportHost: G,
          trace_id: M,
          span_id: b,
          timeoutMs: String(s ?? "undefined"),
          hasHeader: String(!!r),
          hasContextValues: String(!!o)
        });
        const x = await this._connectTransportProvider.stream(l, m, _, s, r, g(), o);
        this._logStructuredInfo("transport", "Stream connect successful from extension host", {
          service: l.typeName,
          method: t,
          streamId: a,
          requestId: h ?? "not-found",
          trace_id: M,
          span_id: b,
          transportHost: G
        });
        let F = !1;
        Promise.resolve().then(async () => {
          const w = [];
          let B = 0,
            H = Promise.resolve(),
            K;
          const E = 30,
            I = 256 * 1024,
            N = 1024,
            P = () => {
              if (K !== void 0 && (clearTimeout(K), K = void 0), w.length === 0) return;
              const z = w.splice(0);
              B = 0, H = H.then(async () => {
                await this._proxy.$pushAiConnectTransportStreamChunkBatch(z, a);
              });
            },
            $ = () => {
              K === void 0 && (K = setTimeout(P, E));
            };
          try {
            for await (const z of x.message) {
              if (v.get(a)?.canceller.signal.aborted) break;
              const Y = VSBuffer.wrap(z.toBinary());
              if (!F) {
                F = !0;
                const oe = Date.now() - U;
                this._logStructuredInfo("transport", "First chunk received in extension host", {
                  service: l.typeName,
                  method: t,
                  streamId: a,
                  requestId: h ?? "not-found",
                  trace_id: M,
                  span_id: b,
                  ttfbMs: String(oe),
                  chunkSize: String(Y.byteLength),
                  transportHost: G
                }), this._proxy.$pushAiConnectTransportStreamChunk(Y, a, s);
                continue;
              }
              w.push(Y), B += Y.byteLength, B >= I || w.length >= N ? P() : $();
            }
          } finally {
            P();
          }
          await H, this._proxy.$endAiConnectTransportStreamChunk(a);
        }).catch(w => {
          const B = _.aborted;
          B || this._logStructuredError("transport", "Stream error after headers in extension host", w instanceof Error ? w : void 0, {
            service: l.typeName,
            method: t,
            streamId: a,
            requestId: h ?? "not-found",
            trace_id: M,
            span_id: b,
            transportHost: G,
            elapsedMs: String(Date.now() - U),
            hasReceivedFirstChunk: String(F),
            ...this._getAgentWebSocketDiagnostics(w)
          }), this._proxy.$endAiConnectTransportReportError(a, w, B);
        }).finally(() => {
          v.delete(a);
        });
        const V = Object.fromEntries(x.header),
          X = Object.fromEntries(x.trailer),
          J = getHeaderProto(V),
          L = getHeaderProto(X),
          D = new SimpleUnaryCrossExtensionHostMessage({
            message: new Uint8Array(0),
            header: J,
            trailer: L,
            isError: !1
          });
        return VSBuffer.wrap(D.toBinary());
      } catch (x) {
        const F = Date.now() - U,
          V = this._buildStreamErrorLogContext({
            error: x,
            service: l.typeName,
            method: t,
            streamId: a,
            requestId: h ?? "not-found",
            transportHost: G,
            trace_id: M,
            span_id: b,
            timeoutMs: s,
            elapsedMs: F,
            signal: _,
            abortController: u
          });
        this._logStructuredError("transport", "Stream connect error in extension host", x instanceof Error ? x : void 0, V);
        const X = new SimpleUnaryCrossExtensionHostMessage({
          message: new Uint8Array(0),
          isError: !0,
          connectError: serializeErrorForCrossExtHost(x)
        });
        return VSBuffer.wrap(X.toBinary());
      }
    }
    throw new Error("Connect transport provider not initialized. BIG PROBLEM.");
  }
  async $pushAiConnectTransportStreamChunk(a, n, t) {
    const s = this._streamIdToStreamController.get(n);
    if (s) return s.promiseQueue.push(a), {
      success: !0
    };
    {
      const {
        promiseQueue: r,
        canceller: o
      } = this._createNewController(t);
      return this._streamIdToStreamController.set(n, {
        promiseQueue: r,
        canceller: o
      }), r.push(a), {
        success: !0
      };
    }
  }
  $notifyPushSharedConnectTransportStreamChunk(a, n, t) {
    const s = this._sharedConnectStreamIdToStreamController.get(n);
    if (s) {
      s.promiseQueue.push(a);
      return;
    }
    const {
      promiseQueue: r,
      canceller: o
    } = this._createNewSharedConnectController(t);
    this._sharedConnectStreamIdToStreamController.set(n, {
      promiseQueue: r,
      canceller: o
    }), r.push(a);
  }
  $endAiConnectTransportStreamChunk(a) {
    const n = this._streamIdToStreamController.get(a);
    if (n) n.promiseQueue.end();else {
      const {
        promiseQueue: t,
        canceller: s
      } = this._createNewController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._streamIdToStreamController.set(a, {
        promiseQueue: t,
        canceller: s
      }), t.end();
    }
  }
  $endSharedConnectTransportStreamChunk(a) {
    try {
      const n = this._sharedConnectStreamIdToStreamController.get(a);
      if (n) n.promiseQueue.end();else {
        const {
          promiseQueue: t,
          canceller: s
        } = this._createNewSharedConnectController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
        this._sharedConnectStreamIdToStreamController.set(a, {
          promiseQueue: t,
          canceller: s
        }), t.end();
      }
    } finally {
      this._runSharedConnectStreamCleanup(a);
    }
  }
  $cancelAiConnectTransportStreamChunk(a) {
    const n = this._streamIdToStreamController.get(a);
    if (n) this._logStructuredInfo("transport", "Cancelling stream in extension host", {
      streamId: a,
      hadExistingEntry: "true"
    }), n.canceller.abort(`User requested cancellation of ai connect transport stream ${a}`);else {
      this._logStructuredInfo("transport", "Cancelling stream in extension host (creating new entry)", {
        streamId: a,
        hadExistingEntry: "false"
      });
      const {
        promiseQueue: t,
        canceller: s
      } = this._createNewController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._streamIdToStreamController.set(a, {
        promiseQueue: t,
        canceller: s
      }), s.abort(`User requested cancellation of ai connect transport stream ${a} (new entry)`);
    }
  }
  $cancelSharedConnectTransportStreamChunk(a) {
    try {
      const n = this._sharedConnectStreamIdToStreamController.get(a);
      if (n) {
        n.canceller.abort(`User requested cancellation of shared connect transport stream ${a}`);
        return;
      }
      const {
        promiseQueue: t,
        canceller: s
      } = this._createNewSharedConnectController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._sharedConnectStreamIdToStreamController.set(a, {
        promiseQueue: t,
        canceller: s
      }), s.abort(`User requested cancellation of shared connect transport stream ${a} (new entry)`);
    } finally {
      this._runSharedConnectStreamCleanup(a);
    }
  }
  async $endAiConnectTransportReportError(a, n) {
    const t = this._streamIdToStreamController.get(a);
    if (t === void 0) {
      this._logService.warn(`[ExtHostCursor] Received stream error for unknown stream ${a}`);
      return;
    }
    const s = this._normalizeStreamError(n);
    t.promiseQueue.error(s);
  }
  async $endSharedConnectTransportReportError(a, n) {
    try {
      const t = this._sharedConnectStreamIdToStreamController.get(a);
      t !== void 0 && t.promiseQueue.error(this._normalizeStreamError(n));
    } finally {
      this._runSharedConnectStreamCleanup(a);
    }
  }
  registerMetricsProvider(a) {
    return this._metricsProviderBatch = a.batch, this._metricsProviderFlush = a.flush, this._proxy.$registerMetricsProvider(), toDisposable(() => {
      this._proxy.$unregisterMetricsProvider(), this._metricsProviderBatch = void 0, this._metricsProviderFlush = void 0;
    });
  }
  registerStructuredLogProvider(a) {
    return this._structuredLogDebug = a.debug, this._structuredLogInfo = a.info, this._structuredLogWarn = a.warn, this._structuredLogError = a.error, this._proxy.$registerStructuredLogProvider(), toDisposable(() => {
      this._proxy.$unregisterStructuredLogProvider(), this._structuredLogDebug = void 0, this._structuredLogInfo = void 0, this._structuredLogWarn = void 0, this._structuredLogError = void 0;
    });
  }
  registerDiffingProvider(a) {
    return this._wordDiff = a.wordDiff, this._proxy.$registerDiffingProvider(), toDisposable(() => {
      this._proxy.$unregisterDiffingProvider();
    });
  }
  registerGrepProvider(a) {
    if (a === this._routedGrepProvider) throw new Error("Cannot register the routed GrepProvider");
    this._grepProvider = a, this._grepProviderTrackedStateSnapshotDisposable.clear(), this._grepProviderTrackedStateResetDisposable.clear();
    let n = !1,
      t;
    return this._grepProviderTrackedStateSnapshotDisposable.value = a.onDidUpdateTrackedStateSnapshot?.(s => {
      if (!n) {
        t = s;
        return;
      }
      this._proxy.$updateTrackedStateSnapshot(s);
    }), this._grepProviderTrackedStateResetDisposable.value = a.onDidResetTrackedStateSnapshot?.(() => {
      if (!n) {
        t = void 0;
        return;
      }
      this._proxy.$resetTrackedStateSnapshot();
    }), this._proxy.$registerGrepProvider().then(() => {
      this._grepProvider === a && (n = !0, t !== void 0 && (this._proxy.$updateTrackedStateSnapshot(t), t = void 0));
    }, s => {
      this._logService.warn("[ExtHostCursor] Failed to register GrepProvider", s);
    }), toDisposable(() => {
      this._proxy.$unregisterGrepProvider(), this._grepProviderTrackedStateSnapshotDisposable.clear(), this._grepProviderTrackedStateResetDisposable.clear(), this._grepProvider = void 0;
    });
  }
  getGrepProvider() {
    return this._grepProvider ?? this._routedGrepProvider;
  }
  $getGrepProviderQueryContent(a, n, t) {
    return this._grepProvider ? this._grepProvider.queryContent(a, n, t) : Promise.resolve(null);
  }
  $getGrepProviderWarmup(a) {
    return this._grepProvider ? this._grepProvider.warmup(a) : !1;
  }
  $getGrepProviderGetTrackedState(a) {
    return this._grepProvider ? this._grepProvider.getTrackedState(a) : Promise.resolve(null);
  }
  _chunkCursorRulesForBatching(a) {
    if (a.length === 0) return [[]];
    const n = [];
    let t = [],
      s = 0;
    for (const r of a) {
      const o = VSBuffer.fromString(JSON.stringify(r)).byteLength;
      t.length > 0 && s + o > Ie._CURSOR_RULES_BATCH_MAX_BYTES && (n.push(t), t = [], s = 0), t.push(r), s += o;
    }
    return t.length > 0 && n.push(t), n;
  }
  _chunkAgentSkillsForBatching(a, n) {
    if (a.length === 0) return n !== void 0 ? [{
      skills: [],
      fullSkills: []
    }] : [{
      skills: []
    }];
    const t = [];
    let s = [],
      r = n !== void 0 ? [] : void 0,
      o = 0;
    for (let i = 0; i < a.length; i++) {
      const l = a[i],
        m = n?.[i],
        d = VSBuffer.fromString(JSON.stringify(l)).byteLength + (m !== void 0 ? VSBuffer.fromString(JSON.stringify(m)).byteLength : 0);
      s.length > 0 && o + d > Ie._AGENT_SKILLS_BATCH_MAX_BYTES && (t.push(r !== void 0 ? {
        skills: s,
        fullSkills: r
      } : {
        skills: s
      }), s = [], r = n !== void 0 ? [] : void 0, o = 0), s.push(l), r !== void 0 && m !== void 0 && r.push(m), o += d;
    }
    return s.length > 0 && t.push(r !== void 0 ? {
      skills: s,
      fullSkills: r
    } : {
      skills: s
    }), t;
  }
  async updateCursorRules(a) {
    ++this._cursorRulesBatchGeneration, await this._proxy.$updateCursorRules(a);
  }
  async updateCursorRulesInBatches(a) {
    const n = ++this._cursorRulesBatchGeneration,
      t = async () => {
        const r = this._chunkCursorRulesForBatching(a),
          o = generateUuid();
        for (let i = 0; i < r.length; i++) {
          if (n !== this._cursorRulesBatchGeneration) return;
          const l = {
            batchId: o,
            batchIndex: i,
            batchCount: r.length,
            totalRuleCount: a.length,
            rules: r[i]
          };
          await this._proxy.$updateCursorRulesBatch(l), i < r.length - 1 && (await timeout(Ie._CURSOR_RULES_BATCH_DELAY_MS));
        }
      },
      s = this._cursorRulesBatchSendQueue.then(t, t);
    this._cursorRulesBatchSendQueue = s.catch(() => {}), await s;
  }
  async updateAgentSkills(a, n) {
    ++this._agentSkillsBatchGeneration, await this._proxy.$updateAgentSkills(a, n);
  }
  async updateAgentSkillsInBatches(a, n) {
    const t = ++this._agentSkillsBatchGeneration,
      s = async () => {
        const o = this._chunkAgentSkillsForBatching(a, n),
          i = generateUuid();
        for (let l = 0; l < o.length; l++) {
          if (t !== this._agentSkillsBatchGeneration) return;
          const m = o[l],
            d = {
              batchId: i,
              batchIndex: l,
              batchCount: o.length,
              totalSkillCount: a.length,
              skills: m.skills,
              ...(m.fullSkills !== void 0 ? {
                fullSkills: m.fullSkills
              } : {})
            };
          await this._proxy.$updateAgentSkillsBatch(d), l < o.length - 1 && (await timeout(Ie._AGENT_SKILLS_BATCH_DELAY_MS));
        }
      },
      r = this._agentSkillsBatchSendQueue.then(s, s);
    this._agentSkillsBatchSendQueue = r.catch(() => {}), await r;
  }
  registerEverythingProvider(a) {
    const n = a.supportedCommands ?? [];
    if (n.length === 0) throw new Error("EverythingProvider must declare at least one supported command");
    const t = new Set();
    for (const s of n) {
      if (t.has(s)) throw new Error(`EverythingProvider command '${s}' listed more than once in registration request`);
      if (t.add(s), this._runCommandsByName.has(s)) throw new Error(`EverythingProvider command '${s}' already registered in this extension host`);
    }
    for (const s of n) this._runCommandsByName.set(s, a.runCommand);
    return this._proxy.$registerEverythingProvider(n), toDisposable(() => {
      for (const s of n) this._runCommandsByName.get(s) === a.runCommand && this._runCommandsByName.delete(s);
      this._proxy.$unregisterEverythingProvider(n);
    });
  }
  registerEverythingProviderAllLocal(a) {
    const n = a.runCommand;
    return this._runAllLocalCommands.push(n), this._proxy.$registerEverythingProviderAllLocal(), toDisposable(() => {
      const t = this._runAllLocalCommands.indexOf(n);
      t !== -1 && this._runAllLocalCommands.splice(t, 1), this._proxy.$unregisterEverythingProviderAllLocal();
    });
  }
  getConnectionTokenProvider() {
    const a = this._proxy;
    return {
      getOrCreateConnectionToken: (n, t) => a.$connectionTokenProviderGetOrCreate(n, t),
      getOrCreateCursorServerUrl: (n, t, s) => a.$connectionTokenProviderGetOrCreateCursorServerUrl(n, t, s)
    };
  }
  registerConnectionTokenProvider(a) {
    return this._connectionTokenProviderOv.set(a), this._proxy.$registerConnectionTokenProvider?.(), toDisposable(() => {
      this._connectionTokenProviderOv.clear(), this._proxy.$unregisterConnectionTokenProvider?.();
    });
  }
  async $getOrCreateConnectionToken(a, n) {
    return (await getValue(this._connectionTokenProviderOv)).getOrCreateConnectionToken(a, n);
  }
  async $getOrCreateCursorServerUrl(a, n, t) {
    return (await getValue(this._connectionTokenProviderOv)).getOrCreateCursorServerUrl(a, n, t);
  }
  async $peekCursorServerUrl(a, n) {
    return (await getValue(this._connectionTokenProviderOv)).peekCursorServerUrl?.(a, n);
  }
  _pruneAgentExecCancelledBeforeStart() {
    if (this._agentExecCancelledBeforeStart.size <= Ie._agentExecCancelledBeforeStartMaxEntries) return;
    const a = this._agentExecCancelledBeforeStart.size - Ie._agentExecCancelledBeforeStartMaxEntries;
    for (let n = 0; n < a; n++) {
      const t = this._agentExecCancelledBeforeStart.values().next().value;
      if (t === void 0) return;
      this._agentExecCancelledBeforeStart.delete(t);
    }
  }
  _addAgentExecCancelledBeforeStart(a) {
    this._agentExecCancelledBeforeStart.add(a), this._pruneAgentExecCancelledBeforeStart();
  }
  _consumeAgentExecCancelledBeforeStart(a) {
    return this._agentExecCancelledBeforeStart.has(a) ? (this._agentExecCancelledBeforeStart.delete(a), !0) : !1;
  }
  registerAgentExecProvider(a) {
    return this._agentExecProviderOv.set(a), this._proxy.$registerAgentExecProvider?.(), toDisposable(() => {
      this._agentExecProviderOv.clear();
      for (const n of this._agentExecSessions.values()) n.dispose();
      this._agentExecSessions.clear(), this._agentExecPermissionsEmitters.clearAndDisposeAll(), this._agentExecControllers.clear(), this._agentExecCancelledBeforeStart.clear(), this._proxy.$unregisterAgentExecProvider?.();
    });
  }
  registerLocalAgentRuntimeProvider(a) {
    const n = this._localAgentRuntimeProvider.set(a);
    return this._proxy.$registerLocalAgentRuntimeProvider(), toDisposable(() => {
      n.dispose();
      for (const t of this._localAgentExecStreams.values()) t.error(new Error("Local agent runtime provider was disposed"));
      this._localAgentExecStreams.clear(), this._proxy.$unregisterLocalAgentRuntimeProvider();
    });
  }
  invalidateTeamSettingsCache() {
    getValue(this._agentExecProviderOv).then(a => {
      a && typeof a.invalidateTeamSettingsCache == "function" && a.invalidateTeamSettingsCache();
    });
  }
  async $startAgentExecProviderStream(a, n, t, s) {
    const r = this._agentExecSessions.get(a);
    if (!r) {
      const i = new Error(`Agent exec session ${a} not found`);
      throw i.code = AGENT_EXEC_SESSION_NOT_FOUND_ERROR_CODE, i;
    }
    if (this._consumeAgentExecCancelledBeforeStart(n)) {
      const i = new Error(`Agent exec stream ${n} aborted before start`);
      throw i.code = AGENT_EXEC_STREAM_ABORTED_BEFORE_START_ERROR_CODE, i;
    }
    const o = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
      sessionId: a,
      streamId: n,
      context: "agent_exec"
    });
    this._agentExecControllers.set(n, o), (async () => {
      try {
        if (o.signal.aborted) {
          await this._proxy.$endAgentExecProviderStream?.(n);
          return;
        }
        for await (const i of r.createStream(s, t.buffer, o.signal)) await this._proxy.$pushAgentExecProviderStreamChunk?.(VSBuffer.wrap(i), n);
        await this._proxy.$endAgentExecProviderStream?.(n);
      } catch (i) {
        await this._proxy.$endAgentExecProviderStreamError?.(n, i?.message ?? String(i));
      } finally {
        this._agentExecControllers.delete(n);
      }
    })();
  }
  async $initializeAgentExecSession(a, n) {
    const t = await getValue(this._agentExecProviderOv),
      s = new Emitter();
    this._agentExecPermissionsEmitters.set(a, s);
    const r = t.createSession(o => this._proxy.$requestAgentExecApproval(a, o), (o, i, l, m) => this._proxy.$requestAgentExecElicitation(a, o, i, l, m), async o => {
      await this._proxy.$onAgentExecFileChange(a, o);
    }, n, () => this._proxy.$getAgentExecPermissions(a), s.event);
    this._agentExecSessions.set(a, r);
  }
  async $disposeAgentExecSession(a) {
    const n = this._agentExecSessions.get(a);
    n && (n.dispose(), this._agentExecSessions.delete(a)), this._agentExecPermissionsEmitters.deleteAndDispose(a);
  }
  async $notifyAgentExecPermissionsChanged(a, n) {
    const t = this._agentExecPermissionsEmitters.get(a);
    t && t.fire(n);
  }
  $invalidateTeamSettingsCache() {
    this.invalidateTeamSettingsCache();
  }
  $cancelAgentExecProviderStream(a) {
    const n = this._agentExecControllers.get(a);
    if (n) {
      n.signal.aborted || n.abort(`User requested cancellation of agent exec provider stream ${a}`);
      return;
    }
    this._addAgentExecCancelledBeforeStart(a);
  }
  async $spawnAgentExec(a, n) {
    return (await getValue(this._agentExecProviderOv)).spawn(a, n);
  }
  async $startLocalAgentRun(a, n, t, s) {
    const r = n.value,
      o = new AbortController(),
      i = s.onCancellationRequested(() => o.abort());
    s.isCancellationRequested && o.abort();
    let l;
    try {
      l = t ? await getValue(this._localAgentRuntimeProvider, o.signal) : await getValue(this._agentExecProviderOv, o.signal);
    } finally {
      i.dispose();
    }
    const m = l.runLocalAgent;
    if (typeof m != "function") throw new Error("Registered agent exec provider does not support local agent runtime");
    const d = reviveLocalAgentBytes(r.defaultModel);
    if (d === void 0) throw new Error("Local agent request is missing default model bytes");
    const c = reviveLocalAgentBytes(r.modelDetails),
      u = reviveLocalAgentBytes(r.runOptions.requestedModel),
      _ = [];
    for (const M of r.runOptions.subagentModelOverrides ?? []) {
      const b = reviveLocalAgentBytes(M);
      if (b === void 0) throw new Error("Local agent request contains invalid subagent model override bytes");
      _.push(b);
    }
    const T = reviveLocalAgentBytes(r.conversationState),
      v = reviveLocalAgentBytes(r.action);
    if (T === void 0 || v === void 0) throw new Error("Local agent request is missing conversation state or action bytes");
    const g = async (M, b) => {
        const U = new CancellationTokenSource(),
          G = () => U.cancel();
        b?.aborted ? U.cancel() : b?.addEventListener("abort", G, {
          once: !0
        });
        try {
          return (await M(U.token)).buffer;
        } finally {
          b?.removeEventListener("abort", G), U.dispose();
        }
      },
      h = {
        sendInteractionUpdate: M => this._proxy.$localAgentSendInteractionUpdate(a, VSBuffer.wrap(M)),
        queryInteraction: async M => (await this._proxy.$localAgentQueryInteraction(a, VSBuffer.wrap(M))).buffer,
        handleCheckpoint: M => this._proxy.$localAgentHandleCheckpoint(a, VSBuffer.wrap(M)),
        getBlob: async M => (await this._proxy.$localAgentGetBlob(a, VSBuffer.wrap(M)))?.buffer,
        setBlob: (M, b, U) => this._proxy.$localAgentSetBlob(a, VSBuffer.wrap(M), VSBuffer.wrap(b), U),
        uploadPromptQualitySnapshot: (M, b) => this._proxy.$localAgentUploadPromptQualitySnapshot(a, M, b),
        reportGatewayRequest: M => this._proxy.$localAgentReportGatewayRequest(a, M),
        executeSubagent: (M, b) => g(U => this._proxy.$executeRendererSubagent(a, VSBuffer.wrap(M), U), b),
        forceBackgroundSubagent: async M => (await this._proxy.$forceBackgroundRendererSubagent(a, VSBuffer.wrap(M))).buffer,
        awaitSubagent: (M, b) => g(U => this._proxy.$awaitRendererSubagent(a, VSBuffer.wrap(M), U), b),
        executeExec: (M, b) => {
          const U = generateUuid(),
            G = this._localAgentExecStreamKey(a, U),
            x = new AsyncIterPushable(void 0, {
              maxQueueSize: EXT_HOST_STREAM_MAX_QUEUE_SIZE,
              onOverflow: (J, L) => new Error(`Local agent exec stream overflow (size=${J}, max=${L})`)
            });
          this._localAgentExecStreams.set(G, x);
          const F = new CancellationTokenSource(),
            V = () => {
              F.cancel(), this._proxy.$cancelLocalAgentExec(a, U);
            };
          b?.aborted ? V() : b?.addEventListener("abort", V, {
            once: !0
          }), this._proxy.$startLocalAgentExec(a, U, VSBuffer.wrap(M), F.token).catch(J => x.error(J instanceof Error ? J : new Error(String(J))));
          const X = this._localAgentExecStreams;
          return (async function* () {
            try {
              yield* x;
            } finally {
              b?.removeEventListener("abort", V), F.dispose(), X.delete(G);
            }
          })();
        }
      },
      S = typeof r.sessionId == "string" ? r.sessionId : void 0;
    S !== void 0 && (h.getPermissions = () => this._proxy.$getAgentExecPermissions(S), h.onDidChangePermissions = this._agentExecPermissionsEmitters.get(S)?.event ?? Event2.None, h.requestApproval = M => this._proxy.$requestAgentExecApproval(S, M), h.requestElicitation = (M, b, U, G) => this._proxy.$requestAgentExecElicitation(S, M, b, U, G), h.notifyFileChange = M => this._proxy.$onAgentExecFileChange(S, M));
    const y = new AbortController(),
      A = () => {
        this._logService.info("[ExtHostCursor] $startLocalAgentRun token cancelled -> aborting run", {
          runId: a
        }), y.abort();
      };
    s.isCancellationRequested && y.abort();
    const C = s.onCancellationRequested(A);
    try {
      await m.call(l, {
        ...r,
        defaultModel: d,
        modelDetails: c,
        conversationState: T,
        action: v,
        runOptions: {
          ...r.runOptions,
          requestedModel: u,
          subagentModelOverrides: _
        }
      }, h, y.signal);
    } catch (M) {
      throw this._logService.error("[ExtHostCursor] $startLocalAgentRun failed", {
        runId: a,
        errorType: M instanceof Error ? M.name : "unknown",
        errorChain: describeErrorChainForLog(M)
      }), M;
    } finally {
      C.dispose();
    }
  }
  _localAgentExecStreamKey(a, n) {
    return `${a}\0${n}`;
  }
  async $pushLocalAgentExecStreamChunk(a, n, t) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(a, n))?.push(t.buffer);
  }
  async $endLocalAgentExecStream(a, n) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(a, n))?.end();
  }
  async $endLocalAgentExecStreamError(a, n, t) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(a, n))?.error(new Error(t));
  }
  async $runLocalInference(a) {
    const n = await getValue(this._agentExecProviderOv),
      t = n.runLocalInference;
    if (typeof t != "function") throw new Error("Registered agent exec provider does not support local inference");
    return t.call(n, a);
  }
  async $fetchLocalProviderModels(a) {
    const n = await getValue(this._agentExecProviderOv),
      t = n.fetchLocalProviderModels;
    if (typeof t != "function") throw new Error("Registered agent exec provider does not support local provider model discovery");
    return t.call(n, a);
  }
  async getEnabledMcpServerIds() {
    return this._proxy.$getEnabledMcpServerIds();
  }
  async getEnabledMcpTools(a) {
    return this._proxy.$getEnabledMcpTools(a);
  }
  async getMcpToolEnablementPolicy() {
    return this._proxy.$getMcpToolEnablementPolicy();
  }
  logMcpAllowlist(a) {
    this._proxy.$logMcpAllowlist(a);
  }
  async cursorMcpSharedOAuthGet(a, n) {
    return this._proxy.$cursorMcpSharedOAuthGet(a, n);
  }
  async cursorMcpOAuthStoreCall(a, n) {
    return this._proxy.$cursorMcpOAuthStoreCall(a, n);
  }
  async cursorMcpSharedOAuthStore(a, n) {
    return this._proxy.$cursorMcpSharedOAuthStore(a, n);
  }
  async cursorMcpSharedOAuthDelete(a, n) {
    await this._proxy.$cursorMcpSharedOAuthDelete(a, n);
  }
  async cursorMcpSharedOAuthNotifyStateChanged(a, n) {
    await this._proxy.$cursorMcpSharedOAuthNotifyStateChanged(a, n);
  }
  async cursorMcpSharedOAuthRefreshLockBegin(a, n) {
    return this._proxy.$cursorMcpSharedOAuthRefreshLockBegin(a, n);
  }
  async cursorMcpSharedOAuthRefreshLockRelease(a, n) {
    await this._proxy.$cursorMcpSharedOAuthRefreshLockRelease(a, n);
  }
  async getMcpServerTools(a, n, t) {
    return this._proxy.$getMcpServerTools(a, n, t);
  }
  async getMcpLeaseInstructions(a, n) {
    return this._proxy.$getMcpLeaseInstructions(a, n);
  }
  async getMcpLeaseServers(a) {
    return this._proxy.$getMcpLeaseServers(a);
  }
  async getMcpLeaseClientState(a, n) {
    return this._proxy.$getMcpLeaseClientState(a, n);
  }