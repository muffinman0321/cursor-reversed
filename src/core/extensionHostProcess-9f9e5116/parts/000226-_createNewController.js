_createNewController(n) {
    const a = n ?? this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS,
      r = new Y1(a),
      s = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
        context: "ai_connect_transport"
      });
    return {
      promiseQueue: r,
      canceller: s
    };
  }
  _createNewSharedConnectController(n) {
    const a = n ?? this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS,
      r = new Y1(a),
      s = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
        context: "shared_connect_transport"
      });
    return {
      promiseQueue: r,
      canceller: s
    };
  }
  _runSharedConnectStreamCleanup(n) {
    this._sharedConnectStreamCleanup.get(n)?.(), this._sharedConnectStreamCleanup.delete(n), this._sharedConnectStreamIdToStreamController.delete(n);
  }
  _normalizeStreamError(n) {
    const a = n !== null && typeof n == "object" && "details" in n && Array.isArray(n.details) ? n.details[0] : void 0,
      r = a !== null && typeof a == "object" && "value" in a ? a.value : void 0,
      s = _l(r);
    if (s !== void 0 && a !== null && typeof a == "object" && "value" in a && (a.value = s), n instanceof Error) return n;
    if (n && typeof n == "object") {
      const o = n,
        i = o.code;
      if (typeof i == "number") return new VT(o.rawMessage ?? o.message ?? "Unknown stream error", i, o.metadata, o.details, o.cause);
      if (typeof o.message == "string") return new Error(o.message);
    }
    return new Error(String(n));
  }
  _getTransportHostForServiceMethod(n, a) {
    const r = this._connectTransportProvider;
    if (!(!r || typeof r.getTransportHost != "function")) try {
      return r.getTransportHost(n, a);
    } catch {
      return;
    }
  }
  _getAgentWebSocketDiagnostics(n) {
    if (n === null || typeof n != "object") return {};
    const a = n.agentWebSocketDiagnostics;
    if (a === null || typeof a != "object") return {};
    const r = ["agentWsPhase", "agentWsCloseCode", "agentWsCloseCategory", "agentWsCloseReason", "agentWsOutboundStage", "agentWsElapsedMs", "agentWsClientMessagesQueued", "agentWsClientPayloadBytesQueued"],
      s = {};
    for (const o of r) {
      const i = a[o];
      typeof i == "string" && (s[o] = i.slice(0, 128));
    }
    return s;
  }
  _buildStreamErrorLogContext(n) {
    const {
        error: a,
        service: r,
        method: s,
        streamId: o,
        requestId: i,
        transportHost: l,
        trace_id: m,
        span_id: d,
        timeoutMs: u,
        elapsedMs: p,
        signal: _,
        abortController: g
      } = n,
      v = u ?? hU,
      R = ee => {
        if (!ee) return;
        let re = ee;
        if (typeof ee == "string") try {
          re = JSON.parse(ee);
        } catch {
          return;
        }
        if (Array.isArray(re) && re.length > 0 && re[0]?.debug) try {
          return JSON.stringify(re[0].debug);
        } catch {
          return;
        }
      },
      E = ee => {
        const re = ee?.cause;
        if (!re) return;
        const Se = {};
        return re.address && (Se.address = String(re.address)), re.port && (Se.port = String(re.port)), re.hostname && (Se.hostname = String(re.hostname)), Se;
      },
      S = a instanceof VT,
      C = S && a.code === Dt.Canceled,
      I = a?.name === "AbortError",
      M = _?.aborted ?? !1,
      N = p > v;
    let U = "unknown";
    C || I || M ? U = "user_abort" : N ? U = "timeout" : S ? U = "connect_error" : a?.cause?.code === "ECONNREFUSED" ? U = "connection_refused" : a?.cause?.code === "ENOTFOUND" ? U = "dns_error" : a?.cause?.syscall && (U = "network_error");
    const B = S && [Dt.Unavailable, Dt.ResourceExhausted, Dt.DeadlineExceeded, Dt.Unknown].includes(a.code),
      q = p < 1e3 ? "connection_setup" : "during_stream",
      H = E(a),
      W = R(a?.details);
    return {
      service: r,
      method: s,
      streamId: o,
      requestId: i,
      transportHost: l,
      trace_id: m,
      span_id: d,
      timeoutMs: u !== void 0 ? String(u) : void 0,
      elapsedMs: String(p),
      exceededTimeout: String(p > v),
      errorCategory: U,
      errorPhase: q,
      isUserAbort: String(C),
      isAbortError: String(I),
      isSignalAborted: String(M),
      isTimeout: String(N),
      isConnectError: String(S),
      isRetryable: String(B),
      errorName: a?.name,
      errorMessage: a?.message,
      errorCode: a?.code,
      connectErrorCode: S ? String(a.code) : void 0,
      errorDetails: a?.details,
      errorDetailsDebug: W,
      causeCode: a?.cause?.code,
      causeSyscall: a?.cause?.syscall,
      causeErrno: String(a?.cause?.errno),
      networkErrorInfo: H,
      abortReason: String(g?.getReason()),
      membershipType: this._membershipType,
      ...this._getAgentWebSocketDiagnostics(a)
    };
  }
  async $callAiConnectTransportProviderStream(n, a, r, s, o, i, l) {
    if (this._connectTransportProvider) {
      const m = Cce(a),
        d = hot(m.methods[r]);
      if (!this._streamIdToStreamController.get(n)) {
        const {
          promiseQueue: W,
          canceller: ee
        } = this._createNewController(s);
        this._streamIdToStreamController.set(n, {
          promiseQueue: W,
          canceller: ee
        });
      }
      const p = this._streamIdToStreamController.get(n);
      if (p === void 0) throw new Error("Stream ID not found. BIG PROBLEM.");
      const _ = p.canceller;
      l.onCancellationRequested(() => {
        _.abort(`Cancellation token requested for stream ${n}`);
      });
      const g = _.signal,
        v = p.promiseQueue,
        R = this._streamIdToStreamController,
        E = async function* () {
          try {
            for await (const W of v) {
              if (R.get(n)?.canceller.signal.aborted) break;
              yield d.I.fromBinary(W.buffer);
            }
          } finally {}
        },
        S = o && typeof o == "object" ? o["X-Request-ID"] || o["x-request-id"] || o["request-id"] : void 0,
        C = o && typeof o == "object" ? o : void 0,
        I = C ? C.traceparent || C.Traceparent || C["backend-traceparent"] || C["Backend-Traceparent"] : void 0,
        M = typeof I == "string" ? I.split("-") : void 0,
        N = M?.[3] !== void 0 ? (parseInt(M[3], 16) & 1) === 1 : !1,
        U = N ? M?.[1] : void 0,
        B = N ? M?.[2] : void 0,
        q = Date.now(),
        H = this._getTransportHostForServiceMethod(m.typeName, r) ?? "unknown";
      try {
        this._logStructuredInfo("transport", "Initiating stream connect from extension host", {
          service: m.typeName,
          method: r,
          streamId: n,
          requestId: S ?? "not-found",
          transportHost: H,
          trace_id: U,
          span_id: B,
          timeoutMs: String(s ?? "undefined"),
          hasHeader: String(!!o),
          hasContextValues: String(!!i)
        });
        const W = await this._connectTransportProvider.stream(m, d, g, s, o, E(), i);
        this._logStructuredInfo("transport", "Stream connect successful from extension host", {
          service: m.typeName,
          method: r,
          streamId: n,
          requestId: S ?? "not-found",
          trace_id: U,
          span_id: B,
          transportHost: H
        });
        let ee = !1;
        Promise.resolve().then(async () => {
          const ie = [];
          let ce = 0,
            he = Promise.resolve(),
            Ce;
          const O = 30,
            G = 256 * 1024,
            x = 1024,
            X = () => {
              if (Ce !== void 0 && (clearTimeout(Ce), Ce = void 0), ie.length === 0) return;
              const V = ie.splice(0);
              ce = 0, he = he.then(async () => {
                await this._proxy.$pushAiConnectTransportStreamChunkBatch(V, n);
              });
            },
            Re = () => {
              Ce === void 0 && (Ce = setTimeout(X, O));
            };
          try {
            for await (const V of W.message) {
              if (R.get(n)?.canceller.signal.aborted) break;
              const oe = $.wrap(V.toBinary());
              if (!ee) {
                ee = !0;
                const Ee = Date.now() - q;
                this._logStructuredInfo("transport", "First chunk received in extension host", {
                  service: m.typeName,
                  method: r,
                  streamId: n,
                  requestId: S ?? "not-found",
                  trace_id: U,
                  span_id: B,
                  ttfbMs: String(Ee),
                  chunkSize: String(oe.byteLength),
                  transportHost: H
                }), this._proxy.$pushAiConnectTransportStreamChunk(oe, n, s);
                continue;
              }
              ie.push(oe), ce += oe.byteLength, ce >= G || ie.length >= x ? X() : Re();
            }
          } finally {
            X();
          }
          await he, this._proxy.$endAiConnectTransportStreamChunk(n);
        }).catch(ie => {
          const ce = g.aborted;
          ce || this._logStructuredError("transport", "Stream error after headers in extension host", ie instanceof Error ? ie : void 0, {
            service: m.typeName,
            method: r,
            streamId: n,
            requestId: S ?? "not-found",
            trace_id: U,
            span_id: B,
            transportHost: H,
            elapsedMs: String(Date.now() - q),
            hasReceivedFirstChunk: String(ee),
            ...this._getAgentWebSocketDiagnostics(ie)
          }), this._proxy.$endAiConnectTransportReportError(n, ie, ce);
        }).finally(() => {
          R.delete(n);
        });
        const re = Object.fromEntries(W.header),
          Se = Object.fromEntries(W.trailer),
          me = rI(re),
          Y = rI(Se),
          j = new Jd({
            message: new Uint8Array(0),
            header: me,
            trailer: Y,
            isError: !1
          });
        return $.wrap(j.toBinary());
      } catch (W) {
        const ee = Date.now() - q,
          re = this._buildStreamErrorLogContext({
            error: W,
            service: m.typeName,
            method: r,
            streamId: n,
            requestId: S ?? "not-found",
            transportHost: H,
            trace_id: U,
            span_id: B,
            timeoutMs: s,
            elapsedMs: ee,
            signal: g,
            abortController: _
          });
        this._logStructuredError("transport", "Stream connect error in extension host", W instanceof Error ? W : void 0, re);
        const Se = new Jd({
          message: new Uint8Array(0),
          isError: !0,
          connectError: Nce(W)
        });
        return $.wrap(Se.toBinary());
      }
    }
    throw new Error("Connect transport provider not initialized. BIG PROBLEM.");
  }
  async $pushAiConnectTransportStreamChunk(n, a, r) {
    const s = this._streamIdToStreamController.get(a);
    if (s) return s.promiseQueue.push(n), {
      success: !0
    };
    {
      const {
        promiseQueue: o,
        canceller: i
      } = this._createNewController(r);
      return this._streamIdToStreamController.set(a, {
        promiseQueue: o,
        canceller: i
      }), o.push(n), {
        success: !0
      };
    }
  }
  $notifyPushSharedConnectTransportStreamChunk(n, a, r) {
    const s = this._sharedConnectStreamIdToStreamController.get(a);
    if (s) {
      s.promiseQueue.push(n);
      return;
    }
    const {
      promiseQueue: o,
      canceller: i
    } = this._createNewSharedConnectController(r);
    this._sharedConnectStreamIdToStreamController.set(a, {
      promiseQueue: o,
      canceller: i
    }), o.push(n);
  }
  $endAiConnectTransportStreamChunk(n) {
    const a = this._streamIdToStreamController.get(n);
    if (a) a.promiseQueue.end();else {
      const {
        promiseQueue: r,
        canceller: s
      } = this._createNewController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._streamIdToStreamController.set(n, {
        promiseQueue: r,
        canceller: s
      }), r.end();
    }
  }
  $endSharedConnectTransportStreamChunk(n) {
    try {
      const a = this._sharedConnectStreamIdToStreamController.get(n);
      if (a) a.promiseQueue.end();else {
        const {
          promiseQueue: r,
          canceller: s
        } = this._createNewSharedConnectController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
        this._sharedConnectStreamIdToStreamController.set(n, {
          promiseQueue: r,
          canceller: s
        }), r.end();
      }
    } finally {
      this._runSharedConnectStreamCleanup(n);
    }
  }
  $cancelAiConnectTransportStreamChunk(n) {
    const a = this._streamIdToStreamController.get(n);
    if (a) this._logStructuredInfo("transport", "Cancelling stream in extension host", {
      streamId: n,
      hadExistingEntry: "true"
    }), a.canceller.abort(`User requested cancellation of ai connect transport stream ${n}`);else {
      this._logStructuredInfo("transport", "Cancelling stream in extension host (creating new entry)", {
        streamId: n,
        hadExistingEntry: "false"
      });
      const {
        promiseQueue: r,
        canceller: s
      } = this._createNewController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._streamIdToStreamController.set(n, {
        promiseQueue: r,
        canceller: s
      }), s.abort(`User requested cancellation of ai connect transport stream ${n} (new entry)`);
    }
  }
  $cancelSharedConnectTransportStreamChunk(n) {
    try {
      const a = this._sharedConnectStreamIdToStreamController.get(n);
      if (a) {
        a.canceller.abort(`User requested cancellation of shared connect transport stream ${n}`);
        return;
      }
      const {
        promiseQueue: r,
        canceller: s
      } = this._createNewSharedConnectController(this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS);
      this._sharedConnectStreamIdToStreamController.set(n, {
        promiseQueue: r,
        canceller: s
      }), s.abort(`User requested cancellation of shared connect transport stream ${n} (new entry)`);
    } finally {
      this._runSharedConnectStreamCleanup(n);
    }
  }
  async $endAiConnectTransportReportError(n, a) {
    const r = this._streamIdToStreamController.get(n);
    if (r === void 0) {
      this._logService.warn(`[ExtHostCursor] Received stream error for unknown stream ${n}`);
      return;
    }
    const s = this._normalizeStreamError(a);
    r.promiseQueue.error(s);
  }
  async $endSharedConnectTransportReportError(n, a) {
    try {
      const r = this._sharedConnectStreamIdToStreamController.get(n);
      r !== void 0 && r.promiseQueue.error(this._normalizeStreamError(a));
    } finally {
      this._runSharedConnectStreamCleanup(n);
    }
  }
  registerMetricsProvider(n) {
    return this._metricsProviderBatch = n.batch, this._metricsProviderFlush = n.flush, this._proxy.$registerMetricsProvider(), de(() => {
      this._proxy.$unregisterMetricsProvider(), this._metricsProviderBatch = void 0, this._metricsProviderFlush = void 0;
    });
  }
  registerStructuredLogProvider(n) {
    return this._structuredLogDebug = n.debug, this._structuredLogInfo = n.info, this._structuredLogWarn = n.warn, this._structuredLogError = n.error, this._proxy.$registerStructuredLogProvider(), de(() => {
      this._proxy.$unregisterStructuredLogProvider(), this._structuredLogDebug = void 0, this._structuredLogInfo = void 0, this._structuredLogWarn = void 0, this._structuredLogError = void 0;
    });
  }
  registerDiffingProvider(n) {
    return this._wordDiff = n.wordDiff, this._proxy.$registerDiffingProvider(), de(() => {
      this._proxy.$unregisterDiffingProvider();
    });
  }
  registerGrepProvider(n) {
    if (n === this._routedGrepProvider) throw new Error("Cannot register the routed GrepProvider");
    this._grepProvider = n, this._grepProviderTrackedStateSnapshotDisposable.clear(), this._grepProviderTrackedStateResetDisposable.clear();
    let a = !1,
      r;
    return this._grepProviderTrackedStateSnapshotDisposable.value = n.onDidUpdateTrackedStateSnapshot?.(s => {
      if (!a) {
        r = s;
        return;
      }
      this._proxy.$updateTrackedStateSnapshot(s);
    }), this._grepProviderTrackedStateResetDisposable.value = n.onDidResetTrackedStateSnapshot?.(() => {
      if (!a) {
        r = void 0;
        return;
      }
      this._proxy.$resetTrackedStateSnapshot();
    }), this._proxy.$registerGrepProvider().then(() => {
      this._grepProvider === n && (a = !0, r !== void 0 && (this._proxy.$updateTrackedStateSnapshot(r), r = void 0));
    }, s => {
      this._logService.warn("[ExtHostCursor] Failed to register GrepProvider", s);
    }), de(() => {
      this._proxy.$unregisterGrepProvider(), this._grepProviderTrackedStateSnapshotDisposable.clear(), this._grepProviderTrackedStateResetDisposable.clear(), this._grepProvider = void 0;
    });
  }
  getGrepProvider() {
    return this._grepProvider ?? this._routedGrepProvider;
  }
  $getGrepProviderQueryContent(n, a, r) {
    return this._grepProvider ? this._grepProvider.queryContent(n, a, r) : Promise.resolve(null);
  }
  $getGrepProviderWarmup(n) {
    return this._grepProvider ? this._grepProvider.warmup(n) : !1;
  }
  $getGrepProviderGetTrackedState(n) {
    return this._grepProvider ? this._grepProvider.getTrackedState(n) : Promise.resolve(null);
  }
  _chunkCursorRulesForBatching(n) {
    if (n.length === 0) return [[]];
    const a = [];
    let r = [],
      s = 0;
    for (const o of n) {
      const i = $.fromString(JSON.stringify(o)).byteLength;
      r.length > 0 && s + i > Es._CURSOR_RULES_BATCH_MAX_BYTES && (a.push(r), r = [], s = 0), r.push(o), s += i;
    }
    return r.length > 0 && a.push(r), a;
  }
  _chunkAgentSkillsForBatching(n, a) {
    if (n.length === 0) return a !== void 0 ? [{
      skills: [],
      fullSkills: []
    }] : [{
      skills: []
    }];
    const r = [];
    let s = [],
      o = a !== void 0 ? [] : void 0,
      i = 0;
    for (let l = 0; l < n.length; l++) {
      const m = n[l],
        d = a?.[l],
        u = $.fromString(JSON.stringify(m)).byteLength + (d !== void 0 ? $.fromString(JSON.stringify(d)).byteLength : 0);
      s.length > 0 && i + u > Es._AGENT_SKILLS_BATCH_MAX_BYTES && (r.push(o !== void 0 ? {
        skills: s,
        fullSkills: o
      } : {
        skills: s
      }), s = [], o = a !== void 0 ? [] : void 0, i = 0), s.push(m), o !== void 0 && d !== void 0 && o.push(d), i += u;
    }
    return s.length > 0 && r.push(o !== void 0 ? {
      skills: s,
      fullSkills: o
    } : {
      skills: s
    }), r;
  }
  async updateCursorRules(n) {
    ++this._cursorRulesBatchGeneration, await this._proxy.$updateCursorRules(n);
  }
  async updateCursorRulesInBatches(n) {
    const a = ++this._cursorRulesBatchGeneration,
      r = async () => {
        const o = this._chunkCursorRulesForBatching(n),
          i = qn();
        for (let l = 0; l < o.length; l++) {
          if (a !== this._cursorRulesBatchGeneration) return;
          const m = {
            batchId: i,
            batchIndex: l,
            batchCount: o.length,
            totalRuleCount: n.length,
            rules: o[l]
          };
          await this._proxy.$updateCursorRulesBatch(m), l < o.length - 1 && (await qa(Es._CURSOR_RULES_BATCH_DELAY_MS));
        }
      },
      s = this._cursorRulesBatchSendQueue.then(r, r);
    this._cursorRulesBatchSendQueue = s.catch(() => {}), await s;
  }
  async updateAgentSkills(n, a) {
    ++this._agentSkillsBatchGeneration, await this._proxy.$updateAgentSkills(n, a);
  }
  async updateAgentSkillsInBatches(n, a) {
    const r = ++this._agentSkillsBatchGeneration,
      s = async () => {
        const i = this._chunkAgentSkillsForBatching(n, a),
          l = qn();
        for (let m = 0; m < i.length; m++) {
          if (r !== this._agentSkillsBatchGeneration) return;
          const d = i[m],
            u = {
              batchId: l,
              batchIndex: m,
              batchCount: i.length,
              totalSkillCount: n.length,
              skills: d.skills,
              ...(d.fullSkills !== void 0 ? {
                fullSkills: d.fullSkills
              } : {})
            };
          await this._proxy.$updateAgentSkillsBatch(u), m < i.length - 1 && (await qa(Es._AGENT_SKILLS_BATCH_DELAY_MS));
        }
      },
      o = this._agentSkillsBatchSendQueue.then(s, s);
    this._agentSkillsBatchSendQueue = o.catch(() => {}), await o;
  }
  registerEverythingProvider(n) {
    const a = n.supportedCommands ?? [];
    if (a.length === 0) throw new Error("EverythingProvider must declare at least one supported command");
    const r = new Set();
    for (const s of a) {
      if (r.has(s)) throw new Error(`EverythingProvider command '${s}' listed more than once in registration request`);
      if (r.add(s), this._runCommandsByName.has(s)) throw new Error(`EverythingProvider command '${s}' already registered in this extension host`);
    }
    for (const s of a) this._runCommandsByName.set(s, n.runCommand);
    return this._proxy.$registerEverythingProvider(a), de(() => {
      for (const s of a) this._runCommandsByName.get(s) === n.runCommand && this._runCommandsByName.delete(s);
      this._proxy.$unregisterEverythingProvider(a);
    });
  }
  registerEverythingProviderAllLocal(n) {
    const a = n.runCommand;
    return this._runAllLocalCommands.push(a), this._proxy.$registerEverythingProviderAllLocal(), de(() => {
      const r = this._runAllLocalCommands.indexOf(a);
      r !== -1 && this._runAllLocalCommands.splice(r, 1), this._proxy.$unregisterEverythingProviderAllLocal();
    });
  }
  getConnectionTokenProvider() {
    const n = this._proxy;
    return {
      getOrCreateConnectionToken: (a, r) => n.$connectionTokenProviderGetOrCreate(a, r),
      getOrCreateCursorServerUrl: (a, r, s) => n.$connectionTokenProviderGetOrCreateCursorServerUrl(a, r, s)
    };
  }
  registerConnectionTokenProvider(n) {
    return this._connectionTokenProviderOv.set(n), this._proxy.$registerConnectionTokenProvider?.(), de(() => {
      this._connectionTokenProviderOv.clear(), this._proxy.$unregisterConnectionTokenProvider?.();
    });
  }
  async $getOrCreateConnectionToken(n, a) {
    return (await nn(this._connectionTokenProviderOv)).getOrCreateConnectionToken(n, a);
  }
  async $getOrCreateCursorServerUrl(n, a, r) {
    return (await nn(this._connectionTokenProviderOv)).getOrCreateCursorServerUrl(n, a, r);
  }
  async $peekCursorServerUrl(n, a) {
    return (await nn(this._connectionTokenProviderOv)).peekCursorServerUrl?.(n, a);
  }
  _pruneAgentExecCancelledBeforeStart() {
    if (this._agentExecCancelledBeforeStart.size <= Es._agentExecCancelledBeforeStartMaxEntries) return;
    const n = this._agentExecCancelledBeforeStart.size - Es._agentExecCancelledBeforeStartMaxEntries;
    for (let a = 0; a < n; a++) {
      const r = this._agentExecCancelledBeforeStart.values().next().value;
      if (r === void 0) return;
      this._agentExecCancelledBeforeStart.delete(r);
    }
  }
  _addAgentExecCancelledBeforeStart(n) {
    this._agentExecCancelledBeforeStart.add(n), this._pruneAgentExecCancelledBeforeStart();
  }
  _consumeAgentExecCancelledBeforeStart(n) {
    return this._agentExecCancelledBeforeStart.has(n) ? (this._agentExecCancelledBeforeStart.delete(n), !0) : !1;
  }
  registerAgentExecProvider(n) {
    return this._agentExecProviderOv.set(n), this._proxy.$registerAgentExecProvider?.(), de(() => {
      this._agentExecProviderOv.clear();
      for (const a of this._agentExecSessions.values()) a.dispose();
      this._agentExecSessions.clear(), this._agentExecPermissionsEmitters.clearAndDisposeAll(), this._agentExecControllers.clear(), this._agentExecCancelledBeforeStart.clear(), this._proxy.$unregisterAgentExecProvider?.();
    });
  }
  registerLocalAgentRuntimeProvider(n) {
    const a = this._localAgentRuntimeProvider.set(n);
    return this._proxy.$registerLocalAgentRuntimeProvider(), de(() => {
      a.dispose();
      for (const r of this._localAgentExecStreams.values()) r.error(new Error("Local agent runtime provider was disposed"));
      this._localAgentExecStreams.clear(), this._proxy.$unregisterLocalAgentRuntimeProvider();
    });
  }
  invalidateTeamSettingsCache() {
    nn(this._agentExecProviderOv).then(n => {
      n && typeof n.invalidateTeamSettingsCache == "function" && n.invalidateTeamSettingsCache();
    });
  }
  async $startAgentExecProviderStream(n, a, r, s) {
    const o = this._agentExecSessions.get(n);
    if (!o) {
      const l = new Error(`Agent exec session ${n} not found`);
      throw l.code = RRe, l;
    }
    if (this._consumeAgentExecCancelledBeforeStart(a)) {
      const l = new Error(`Agent exec stream ${a} aborted before start`);
      throw l.code = SRe, l;
    }
    const i = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
      sessionId: n,
      streamId: a,
      context: "agent_exec"
    });
    this._agentExecControllers.set(a, i), (async () => {
      try {
        if (i.signal.aborted) {
          await this._proxy.$endAgentExecProviderStream?.(a);
          return;
        }
        for await (const l of o.createStream(s, r.buffer, i.signal)) await this._proxy.$pushAgentExecProviderStreamChunk?.($.wrap(l), a);
        await this._proxy.$endAgentExecProviderStream?.(a);
      } catch (l) {
        await this._proxy.$endAgentExecProviderStreamError?.(a, l?.message ?? String(l));
      } finally {
        this._agentExecControllers.delete(a);
      }
    })();
  }
  async $initializeAgentExecSession(n, a) {
    const r = await nn(this._agentExecProviderOv),
      s = new w();
    this._agentExecPermissionsEmitters.set(n, s);
    const o = r.createSession(i => this._proxy.$requestAgentExecApproval(n, i), (i, l, m, d) => this._proxy.$requestAgentExecElicitation(n, i, l, m, d), async i => {
      await this._proxy.$onAgentExecFileChange(n, i);
    }, a, () => this._proxy.$getAgentExecPermissions(n), s.event);
    this._agentExecSessions.set(n, o);
  }
  async $disposeAgentExecSession(n) {
    const a = this._agentExecSessions.get(n);
    a && (a.dispose(), this._agentExecSessions.delete(n)), this._agentExecPermissionsEmitters.deleteAndDispose(n);
  }
  async $notifyAgentExecPermissionsChanged(n, a) {
    const r = this._agentExecPermissionsEmitters.get(n);
    r && r.fire(a);
  }
  $invalidateTeamSettingsCache() {
    this.invalidateTeamSettingsCache();
  }
  $cancelAgentExecProviderStream(n) {
    const a = this._agentExecControllers.get(n);
    if (a) {
      a.signal.aborted || a.abort(`User requested cancellation of agent exec provider stream ${n}`);
      return;
    }
    this._addAgentExecCancelledBeforeStart(n);
  }
  async $spawnAgentExec(n, a) {
    return (await nn(this._agentExecProviderOv)).spawn(n, a);
  }
  async $startLocalAgentRun(n, a, r, s) {
    const o = a.value,
      i = new AbortController(),
      l = s.onCancellationRequested(() => i.abort());
    s.isCancellationRequested && i.abort();
    let m;
    try {
      m = r ? await nn(this._localAgentRuntimeProvider, i.signal) : await nn(this._agentExecProviderOv, i.signal);
    } finally {
      l.dispose();
    }
    const d = m.runLocalAgent;
    if (typeof d != "function") throw new Error("Registered agent exec provider does not support local agent runtime");
    const u = _l(o.defaultModel);
    if (u === void 0) throw new Error("Local agent request is missing default model bytes");
    const p = _l(o.modelDetails),
      _ = _l(o.runOptions.requestedModel),
      g = [];
    for (const U of o.runOptions.subagentModelOverrides ?? []) {
      const B = _l(U);
      if (B === void 0) throw new Error("Local agent request contains invalid subagent model override bytes");
      g.push(B);
    }
    const v = _l(o.conversationState),
      R = _l(o.action);
    if (v === void 0 || R === void 0) throw new Error("Local agent request is missing conversation state or action bytes");
    const E = async (U, B) => {
        const q = new on(),
          H = () => q.cancel();
        B?.aborted ? q.cancel() : B?.addEventListener("abort", H, {
          once: !0
        });
        try {
          return (await U(q.token)).buffer;
        } finally {
          B?.removeEventListener("abort", H), q.dispose();
        }
      },
      S = {
        sendInteractionUpdate: U => this._proxy.$localAgentSendInteractionUpdate(n, $.wrap(U)),
        queryInteraction: async U => (await this._proxy.$localAgentQueryInteraction(n, $.wrap(U))).buffer,
        handleCheckpoint: U => this._proxy.$localAgentHandleCheckpoint(n, $.wrap(U)),
        getBlob: async U => (await this._proxy.$localAgentGetBlob(n, $.wrap(U)))?.buffer,
        setBlob: (U, B, q) => this._proxy.$localAgentSetBlob(n, $.wrap(U), $.wrap(B), q),
        uploadPromptQualitySnapshot: (U, B) => this._proxy.$localAgentUploadPromptQualitySnapshot(n, U, B),
        reportGatewayRequest: U => this._proxy.$localAgentReportGatewayRequest(n, U),
        executeSubagent: (U, B) => E(q => this._proxy.$executeRendererSubagent(n, $.wrap(U), q), B),
        forceBackgroundSubagent: async U => (await this._proxy.$forceBackgroundRendererSubagent(n, $.wrap(U))).buffer,
        awaitSubagent: (U, B) => E(q => this._proxy.$awaitRendererSubagent(n, $.wrap(U), q), B),
        executeExec: (U, B) => {
          const q = qn(),
            H = this._localAgentExecStreamKey(n, q),
            W = new Y1(void 0, {
              maxQueueSize: CVe,
              onOverflow: (me, Y) => new Error(`Local agent exec stream overflow (size=${me}, max=${Y})`)
            });
          this._localAgentExecStreams.set(H, W);
          const ee = new on(),
            re = () => {
              ee.cancel(), this._proxy.$cancelLocalAgentExec(n, q);
            };
          B?.aborted ? re() : B?.addEventListener("abort", re, {
            once: !0
          }), this._proxy.$startLocalAgentExec(n, q, $.wrap(U), ee.token).catch(me => W.error(me instanceof Error ? me : new Error(String(me))));
          const Se = this._localAgentExecStreams;
          return (async function* () {
            try {
              yield* W;
            } finally {
              B?.removeEventListener("abort", re), ee.dispose(), Se.delete(H);
            }
          })();
        }
      },
      C = typeof o.sessionId == "string" ? o.sessionId : void 0;
    C !== void 0 && (S.getPermissions = () => this._proxy.$getAgentExecPermissions(C), S.onDidChangePermissions = this._agentExecPermissionsEmitters.get(C)?.event ?? De.None, S.requestApproval = U => this._proxy.$requestAgentExecApproval(C, U), S.requestElicitation = (U, B, q, H) => this._proxy.$requestAgentExecElicitation(C, U, B, q, H), S.notifyFileChange = U => this._proxy.$onAgentExecFileChange(C, U));
    const I = new AbortController(),
      M = () => {
        this._logService.info("[ExtHostCursor] $startLocalAgentRun token cancelled -> aborting run", {
          runId: n
        }), I.abort();
      };
    s.isCancellationRequested && I.abort();
    const N = s.onCancellationRequested(M);
    try {
      await d.call(m, {
        ...o,
        defaultModel: u,
        modelDetails: p,
        conversationState: v,
        action: R,
        runOptions: {
          ...o.runOptions,
          requestedModel: _,
          subagentModelOverrides: g
        }
      }, S, I.signal);
    } catch (U) {
      throw this._logService.error("[ExtHostCursor] $startLocalAgentRun failed", {
        runId: n,
        errorType: U instanceof Error ? U.name : "unknown",
        errorChain: Uot(U)
      }), U;
    } finally {
      N.dispose();
    }
  }
  _localAgentExecStreamKey(n, a) {
    return `${n}\0${a}`;
  }
  async $pushLocalAgentExecStreamChunk(n, a, r) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(n, a))?.push(r.buffer);
  }
  async $endLocalAgentExecStream(n, a) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(n, a))?.end();
  }
  async $endLocalAgentExecStreamError(n, a, r) {
    this._localAgentExecStreams.get(this._localAgentExecStreamKey(n, a))?.error(new Error(r));
  }
  async $runLocalInference(n) {
    const a = await nn(this._agentExecProviderOv),
      r = a.runLocalInference;
    if (typeof r != "function") throw new Error("Registered agent exec provider does not support local inference");
    return r.call(a, n);
  }
  async $fetchLocalProviderModels(n) {
    const a = await nn(this._agentExecProviderOv),
      r = a.fetchLocalProviderModels;
    if (typeof r != "function") throw new Error("Registered agent exec provider does not support local provider model discovery");
    return r.call(a, n);
  }
  async getEnabledMcpServerIds() {
    return this._proxy.$getEnabledMcpServerIds();
  }
  async getEnabledMcpTools(n) {
    return this._proxy.$getEnabledMcpTools(n);
  }
  async getMcpToolEnablementPolicy() {
    return this._proxy.$getMcpToolEnablementPolicy();
  }
  logMcpAllowlist(n) {
    this._proxy.$logMcpAllowlist(n);
  }
  async cursorMcpSharedOAuthGet(n, a) {
    return this._proxy.$cursorMcpSharedOAuthGet(n, a);
  }
  async cursorMcpOAuthStoreCall(n, a) {
    return this._proxy.$cursorMcpOAuthStoreCall(n, a);
  }
  async cursorMcpSharedOAuthStore(n, a) {
    return this._proxy.$cursorMcpSharedOAuthStore(n, a);
  }
  async cursorMcpSharedOAuthDelete(n, a) {
    await this._proxy.$cursorMcpSharedOAuthDelete(n, a);
  }
  async cursorMcpSharedOAuthNotifyStateChanged(n, a) {
    await this._proxy.$cursorMcpSharedOAuthNotifyStateChanged(n, a);
  }
  async cursorMcpSharedOAuthRefreshLockBegin(n, a) {
    return this._proxy.$cursorMcpSharedOAuthRefreshLockBegin(n, a);
  }
  async cursorMcpSharedOAuthRefreshLockRelease(n, a) {
    await this._proxy.$cursorMcpSharedOAuthRefreshLockRelease(n, a);
  }
  async getMcpServerTools(n, a, r) {
    return this._proxy.$getMcpServerTools(n, a, r);
  }
  async getMcpLeaseInstructions(n, a) {
    return this._proxy.$getMcpLeaseInstructions(n, a);
  }
  async getMcpLeaseServers(n) {
    return this._proxy.$getMcpLeaseServers(n);
  }
  async getMcpLeaseClientState(n, a) {
    return this._proxy.$getMcpLeaseClientState(n, a);
  }
  async callMcpLeaseTool(n, a, r, s, o, i, l, m) {
    let d;
    l && (d = `elicit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, this._mcpLeaseElicitationHandlers.set(d, l));
    try {
      return await this._proxy.$callMcpLeaseTool(n, a, r, s, o, d, m, i);
    } finally {
      d && this._mcpLeaseElicitationHandlers.delete(d);
    }
  }
  registerMcpLeaseChangeListener() {
    this._mcpLeaseChangeListenerRefCount++ === 0 && this._proxy.$registerMcpLeaseChangeListener();
    let n = !1;
    return de(() => {
      n || (n = !0, this._mcpLeaseChangeListenerRefCount !== 0 && (this._mcpLeaseChangeListenerRefCount--, this._mcpLeaseChangeListenerRefCount === 0 && this._proxy.$unregisterMcpLeaseChangeListener()));
    });
  }
  async getMcpSnapshots(n) {
    return this._proxy.$getMcpSnapshots(n);
  }
  async getMcpSnapshot(n, a) {
    return this._proxy.$getMcpSnapshot(n, a);
  }
  async getMcpSnapshotTools(n) {
    return this._proxy.$getMcpSnapshotTools(n);
  }
  pushMcpSnapshots(n) {
    if (n.length === 0) {
      this._proxy.$receiveMcpSnapshots([]);
      return;
    }
    bce(this._mcpSnapshotPushQueued, n), this._schedulePushMcpSnapshots();
  }
  pushMcpFileSystemDescriptors(n) {
    this._proxy.$receiveMcpFileSystemDescriptors(n);
  }
  pushMcpWorkspaceProjectDir(n) {
    this._proxy.$receiveMcpWorkspaceProjectDir(n);
  }
  pushSandboxNetworkFileEntries(n) {
    this._proxy.$receiveSandboxNetworkFileEntries(n);
  }
  pushEnvStaticData(n) {
    this._proxy.$receiveEnvStaticData(n);
  }
  pushGitWorkspaceCaches(n) {
    this._proxy.$receiveGitWorkspaceCaches(n);
  }