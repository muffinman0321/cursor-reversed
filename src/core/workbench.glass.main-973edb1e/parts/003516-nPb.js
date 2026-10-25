function nPb(t, e) {
  const n = iuI(t, e);
  if (n <= e) return {
    span: t,
    bytes: n
  };
  let i = e - ePb - nuI;
  const r = u => {
      const d = u.length <= i ? u : u.slice(0, Math.max(i, 0));
      return i -= d.length, d;
    },
    s = r(t.name),
    o = t.statusMessage === void 0 ? void 0 : r(t.statusMessage),
    a = t.traceState === void 0 ? void 0 : r(t.traceState),
    l = {};
  for (const u in t.attributes) {
    if (u.length > i) break;
    i -= u.length, l[u] = r(t.attributes[u]);
  }
  let c;
  if (t.links !== void 0) {
    c = [];
    for (const u of t.links) {
      const d = tPb + (u.traceState?.length ?? 0);
      if (d > i) break;
      i -= d;
      const h = {};
      for (const p in u.attributes) {
        if (p.length > i) break;
        i -= p.length, h[p] = r(u.attributes[p]);
      }
      c.push({
        ...u,
        attributes: h
      });
    }
  }
  return l[J2b] = "true", {
    span: {
      ...t,
      name: s,
      statusMessage: o,
      traceState: a,
      attributes: l,
      links: c
    },
    bytes: e - Math.max(i, 0)
  };
}
function iuI(t, e) {
  let n = ePb + t.name.length + (t.statusMessage?.length ?? 0) + (t.traceState?.length ?? 0);
  for (const i in t.attributes) if (n += i.length + t.attributes[i].length, n > e) return n;
  for (const i of t.links ?? []) {
    if (n += tPb + (i.traceState?.length ?? 0), n > e) return n;
    for (const r in i.attributes) if (n += r.length + i.attributes[r].length, n > e) return n;
  }
  return n;
}
cC(), lve(), aRn(), Ffn(), Xi(), au(), er(), Y1s(), _L(), ao(), bs(), bd(), Ef(), g_(), E();
function iPb(t) {
  const e = ["# Cursor Request Traces attachment", `capturedAt=${new Date().toISOString()}`, `scope=${t.scope}`, `requestId=${t.requestId ?? "undefined"}`, `composerId=${t.composerId ?? "undefined"}`, `traceIds=${t.traceIds.length > 0 ? t.traceIds.join(",") : "none"}`];
  return t.fallbackReason && e.push(`diagnostic=${t.fallbackReason}`), e.join(`
`);
}
function ruI(t, e) {
  return e <= 0 ? "" : t.slice(-e);
}
function suI(t, e) {
  if (e <= 0) return new Uint8Array();
  const n = new TextEncoder(),
    i = n.encode(t);
  if (i.byteLength <= e) return i;
  const r = n.encode(`# Attachment truncated to last ${e} bytes
`);
  if (r.byteLength >= e) return r.subarray(0, e);
  const s = Math.max(0, e - r.byteLength),
    o = i.subarray(i.byteLength - s),
    a = new Uint8Array(r.byteLength + o.byteLength);
  return a.set(r, 0), a.set(o, r.byteLength), a;
}
function ouI(t) {
  return t.replace(/[^A-Za-z0-9_.-]/g, "_");
}
aN(), oDo(), jm(), Pm();
var EXs = "cursor.requestTraces",
  auI = "Cursor Request Traces",
  Ezc = 5e3,
  luI = 100 * 1024,
  rPb = "local_request_tracing",
  sPb = "local_request_trace_dd_slogs",
  cuI = "local_request_trace",
  uuI = 5e3,
  duI = 1024 * 1024,
  oPb = 256 * 1024,
  huI = {
    disableConsoleFallback: !0
  },
  tmt = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.productService = t, this.aiServerConfigService = e, this.instantiationService = n, this.logService = i, this.workbenchEnvironmentService = r, this.storageService = s, this.outputService = o, this.experimentService = a, this.structuredLogService = l, this.textModelService = c, this.hostService = u, this._isCollecting = !1, this._flushPoller = this._register(new ei()), this._isLiveRequestTraceRecording = !1, this._onDidChangeLiveRequestTraceRecording = this._register(new Ze()), this.onDidChangeLiveRequestTraceRecording = this._onDidChangeLiveRequestTraceRecording.event, this._liveRequestTraceDroppedEvents = 0, this._emitLiveRequestTraceDatadogSlogs = !1, this._activeLiveRequestTraceSpans = new Map(), this._liveAgentRequestTraceIds = new Set(), this._liveAgentRequestIdsByTraceId = new Map(), this._liveTraceCountsByRequestId = new Map(), this._liveForwardedExecTraceIds = new Set(), this._commonAttributes = {}, this._computeCommonAttributes(), this._backendClient = this.instantiationService.createInstance(gb, {
        service: sKs
      }), WOe.configure({
        maxBuffer: this._getBufferSize()
      }), this._shouldCollectSpans() && this.startCollection(), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
        this._handleServerConfigChange();
      })), this._register(this.experimentService.onDidChangeGates(d => {
        (d.changedGates === void 0 || d.changedGates.has(rPb) || d.changedGates.has(sPb)) && this._syncLiveRequestTraceRecordingWithGate();
      })), this._syncLiveRequestTraceRecordingWithGate();
    }
    _handleServerConfigChange() {
      this._updateGlobalSampleRate();
      const t = this._shouldCollectSpans();
      t && !this._isCollecting ? (this.logService.debug("TraceSpanService: Config enabled collection \u2013 starting"), this.startCollection()) : !t && this._isCollecting && (this.logService.debug("TraceSpanService: Config disabled collection \u2013 stopping"), this.stopCollection());
    }
    startCollection() {
      this._isCollecting || !this._shouldCollectSpans() || (this._updateGlobalSampleRate(), this._initializeBrowserBridge(t => {
        WOe.collect(t);
      }, this._getBridgeSampleRate()), this._isCollecting = !0, this.logService.debug("TraceSpanService: Starting span collection"), this._startFlushPoller());
    }
    _startFlushPoller() {
      const t = this._getFlushInterval(),
        e = Math.max(t, tmt.UNFOCUSED_FLUSH_INTERVAL_MS),
        n = new pX(i => this._flushTick(i), {
          focusedIntervalMs: t,
          unfocusedIntervalMs: e,
          maxIntervalMs: e,
          focus: this.hostService,
          context: Ut
        });
      this._flushPoller.value = n, n.start({
        immediate: !1
      });
    }
    _flushTick(t) {
      return new Promise(e => {
        if (t.aborted) {
          e();
          return;
        }
        let n = !1;
        const i = () => {
          n || (n = !0, t.removeEventListener("abort", s), e());
        };
        let r;
        const s = () => {
          r.dispose(), i();
        };
        t.addEventListener("abort", s), r = _4(Ut, () => {
          this.flushSpans().catch(o => {
            this.logService.debug("TraceSpanService: Error flushing spans", o);
          }).finally(() => i());
        }, uuI);
      });
    }
    stopCollection() {
      this._isCollecting && (this._isCollecting = !1, this.logService.debug("TraceSpanService: Stopping span collection"), this._flushPoller.clear(), this.flushSpans(!0).catch(t => {
        this.logService.debug("TraceSpanService: Error in final flush", t);
      }).finally(() => {
        LCk().catch(t => {
          this.logService.debug("TraceSpanService: Error shutting down bridge", t);
        });
      }));
    }
    async flushSpans(t) {
      await NCk();
      const {
        spans: e,
        dropped: n,
        topEmittedNames: i,
        topDroppedNames: r,
        totalEmittedAttributeCount: s
      } = WOe.takeAll();
      if (!(e.length === 0 && n === 0)) try {
        n > 0 && (i2("cursor.traceSpanService.droppedSpans", {
          dropped: n,
          emittedCount: e.length,
          topEmittedNames: JSON.stringify(i),
          topDroppedNames: JSON.stringify(r),
          totalEmittedAttributeCount: s
        }), this.logService.info(`TraceSpanService: Dropped ${n} spans due to buffer overflow`)), this._backendClient && e.length > 0 && (await this._sendSpansToBackend(e, t === !0)), this.logService.debug("TraceSpanService: Flush summary", {
          emittedCount: e.length,
          dropped: n,
          topEmittedNames: i,
          topDroppedNames: r,
          totalEmittedAttributeCount: s
        });
      } catch (o) {
        this.logService.debug("TraceSpanService: Error flushing spans", o);
      }
    }
    isCollectionEnabled() {
      return this._isCollecting;
    }
    async getLiveRequestTraceAttachment(t) {
      if (!this._isLiveRequestTraceRecording) return;
      const e = this.outputService.getChannel(EXs);
      if (!e) return;
      const n = t.maxBytes ?? luI;
      let i, r;
      try {
        i = await this.textModelService.createModelReference(e.uri), r = i.object.textEditorModel.getValue();
      } catch (l) {
        this.logService.debug("TraceSpanService: failed to read live request trace output for attachment", l);
        return;
      } finally {
        i?.dispose();
      }
      const s = this._getLiveTraceIdsForRequestId(t.requestId),
        o = s.length > 0 ? r.split(/\r?\n/).filter(l => s.some(c => l.includes(`traceId=${c}`))) : [];
      let a;
      if (s.length > 0 && o.length > 0) a = [iPb({
        requestId: t.requestId,
        composerId: t.composerId,
        scope: "requestId",
        traceIds: s,
        fallbackReason: void 0
      }), ...o, ""].join(`
`);else {
        const l = t.requestId ? "No live traceId mapping was present for requestId; attaching tail of Cursor Request Traces output." : "No requestId was provided; attaching tail of Cursor Request Traces output.",
          c = iPb({
            requestId: t.requestId,
            composerId: t.composerId,
            scope: "tail",
            traceIds: s,
            fallbackReason: l
          }),
          u = Math.max(0, n - new TextEncoder().encode(c).byteLength - 1);
        a = `${c}
${ruI(r, u)}`;
      }
      return {
        filename: `cursor-request-trace-${ouI(t.requestId ?? t.composerId ?? "unknown")}.log`,
        data: suI(a, n),
        contentType: "text/plain"
      };
    }
    async _syncLiveRequestTraceRecordingWithGate() {
      this._emitLiveRequestTraceDatadogSlogs = this.experimentService.checkFeatureGate(sPb, {
        disableExposureLog: !1
      }), this.experimentService.checkFeatureGate(rPb, {
        disableExposureLog: !1
      }) ? await this._startLiveRequestTraceRecording() : this._stopLiveRequestTraceRecording();
    }
    async _startLiveRequestTraceRecording() {
      this._isLiveRequestTraceRecording || (this._isLiveRequestTraceRecording = !0, this._liveRequestTraceDroppedEvents = 0, this._activeLiveRequestTraceSpans.clear(), this._liveAgentRequestTraceIds.clear(), this._liveAgentRequestIdsByTraceId.clear(), this._liveTraceCountsByRequestId.clear(), this._liveForwardedExecTraceIds.clear(), this._ensureRequestTraceOutputChannel(), this._recordLiveRequestTraceLine("recording_started", "recording started"), hfd(this._getNativeLiveSpanObserver()), OVm(this._getBrowserLiveSpanObserver()), this._initializeBrowserBridge(t => {
        WOe.collect(t);
      }, this._getBridgeSampleRate()), this._onDidChangeLiveRequestTraceRecording.fire(!0));
    }
    _stopLiveRequestTraceRecording() {
      this._isLiveRequestTraceRecording && (this._recordLiveRequestTraceLine("recording_stopped", `recording stopped activeSpans=${this._activeLiveRequestTraceSpans.size} droppedEvents=${this._liveRequestTraceDroppedEvents}`, {
        activeSpans: this._activeLiveRequestTraceSpans.size,
        droppedEvents: this._liveRequestTraceDroppedEvents
      }), this._isLiveRequestTraceRecording = !1, this._activeLiveRequestTraceSpans.clear(), this._liveAgentRequestTraceIds.clear(), this._liveAgentRequestIdsByTraceId.clear(), this._liveTraceCountsByRequestId.clear(), this._liveForwardedExecTraceIds.clear(), hfd(void 0), OVm(void 0), this._onDidChangeLiveRequestTraceRecording.fire(!1));
    }
    isLiveRequestTraceRecording() {
      return this._isLiveRequestTraceRecording;
    }
    recordForwardedSpans(t) {
      if (this._isLiveRequestTraceRecording) for (const e of t) e.kind === "started" ? this._recordLiveSpanStarted(e.span) : this._recordLiveSpanEnded(e.span);
    }
    _ensureRequestTraceOutputChannel() {
      const t = Ui.as(cU.OutputChannels);
      t.getChannel(EXs) || t.registerChannel({
        id: EXs,
        label: auI,
        log: !0
      });
    }
    _appendLiveRequestTraceLine(t) {
      try {
        this._ensureRequestTraceOutputChannel(), this.outputService.getChannel(EXs)?.append(`${new Date().toISOString()} ${t}
`);
      } catch (e) {
        this.logService.debug("TraceSpanService: failed to append live request trace line", e);
      }
    }
    _recordLiveRequestTraceLine(t, e, n) {
      if (this._appendLiveRequestTraceLine(e), !!this._emitLiveRequestTraceDatadogSlogs) try {
        this.structuredLogService.info(cuI, e, {
          subkey: "live_request_trace",
          event: t,
          ...n
        }, huI);
      } catch (i) {
        this.logService.debug("TraceSpanService: failed to emit live request trace structured log", i);
      }
    }
    _getNativeLiveSpanObserver() {
      return {
        spanStarted: t => this._recordLiveSpanStarted(t),
        spanUpdated: t => this._recordLiveSpanUpdated(t),
        spanEnded: t => this._recordLiveSpanEnded(t)
      };
    }
    _initializeBrowserBridge(t, e) {
      MCk(t, e, Efd, this._isLiveRequestTraceRecording ? this._getBrowserLiveSpanObserver() : void 0);
    }
    _getBrowserLiveSpanObserver() {
      return {
        spanStarted: t => this._recordLiveSpanStarted(t),
        spanUpdated: t => this._recordLiveSpanUpdated(t),
        spanEnded: t => this._recordLiveSpanEnded(t)
      };
    }
    _recordLiveSpanStarted(t) {
      if (this._isLiveRequestTraceRecording && this._shouldRecordLiveSpan(t)) {
        if (this._recordLiveAgentRequestIdTag(t), this._activeLiveRequestTraceSpans.size >= Ezc) {
          this._liveRequestTraceDroppedEvents++, this._liveRequestTraceDroppedEvents === 1 && this._recordLiveRequestTraceLine("active_span_cap_reached", `active span cap reached max=${Ezc}; suppressing additional span_started records`, {
            maxActiveSpans: Ezc,
            droppedEvents: this._liveRequestTraceDroppedEvents
          });
          return;
        }
        this._activeLiveRequestTraceSpans.set(t.spanId, t), this._recordLiveRequestTraceLine("span_started", `span_started ${this._formatLiveSpan(t)}`, this._getLiveSpanStructuredMetadata(t));
      }
    }
    _recordLiveSpanUpdated(t) {
      this._isLiveRequestTraceRecording && this._shouldRecordLiveSpan(t) && this._activeLiveRequestTraceSpans.has(t.spanId) && (this._activeLiveRequestTraceSpans.set(t.spanId, t), this._recordLiveAgentRequestIdTag(t));
    }
    _recordLiveSpanEnded(t) {
      if (!this._isLiveRequestTraceRecording || (this._activeLiveRequestTraceSpans.delete(t.spanId), !this._shouldRecordLiveSpan(t))) return;
      this._recordLiveAgentRequestIdTag(t);
      const e = "endTime" in t && typeof t.endTime == "number" ? Math.max(0, t.endTime - t.startTime) : void 0;
      this._recordLiveRequestTraceLine("span_completed", `span_completed ${this._formatLiveSpan(t)}${e === void 0 ? "" : ` durationMs=${e}`}`, {
        ...this._getLiveSpanStructuredMetadata(t),
        durationMs: e
      }), this._markLiveSpanTraceEndedIfRoot(t);
    }
    _shouldRecordLiveSpan(t) {
      if (t.name === "agent.request") return this._liveAgentRequestTraceIds.add(t.traceId), !0;
      if (this._liveAgentRequestTraceIds.has(t.traceId) || this._liveForwardedExecTraceIds.has(t.traceId)) return !0;
      const e = t.attributes?.requestId ?? t.attributes?.reqId;
      return e && this._isActiveLiveRequestId(e) ? (this._liveForwardedExecTraceIds.add(t.traceId), this._setLiveRequestIdForTraceId(t.traceId, e), !0) : !1;
    }
    _isActiveLiveRequestId(t) {
      return this._liveTraceCountsByRequestId.has(t);
    }
    _setLiveRequestIdForTraceId(t, e) {
      const n = this._liveAgentRequestIdsByTraceId.get(t);
      n !== e && (n !== void 0 && this._releaseLiveTraceCountForRequestId(n), this._liveAgentRequestIdsByTraceId.set(t, e), this._liveTraceCountsByRequestId.set(e, (this._liveTraceCountsByRequestId.get(e) ?? 0) + 1));
    }
    _deleteLiveRequestIdForTraceId(t) {
      const e = this._liveAgentRequestIdsByTraceId.get(t);
      e !== void 0 && (this._liveAgentRequestIdsByTraceId.delete(t), this._releaseLiveTraceCountForRequestId(e));
    }
    _releaseLiveTraceCountForRequestId(t) {
      const e = this._liveTraceCountsByRequestId.get(t) ?? 0;
      e <= 1 ? this._liveTraceCountsByRequestId.delete(t) : this._liveTraceCountsByRequestId.set(t, e - 1);
    }
    _markLiveSpanTraceEndedIfRoot(t) {
      t.name === "agent.request" && (this._liveAgentRequestTraceIds.delete(t.traceId), this._deleteLiveRequestIdForTraceId(t.traceId));
    }
    _recordLiveAgentRequestIdTag(t) {
      const e = this._getLiveRequestId(t);
      !e || !this._liveAgentRequestTraceIds.has(t.traceId) || this._liveAgentRequestIdsByTraceId.get(t.traceId) === e || (this._setLiveRequestIdForTraceId(t.traceId, e), this._recordLiveRequestTraceLine("agent_request_tagged", `agent_request_tagged traceId=${t.traceId} requestId=${e} spanId=${t.spanId}`, {
        traceId: t.traceId,
        spanId: t.spanId,
        trace_id: t.traceId,
        span_id: t.spanId,
        requestId: e
      }));
    }
    _getLiveRequestId(t) {
      const e = t.attributes ?? {};
      return e.requestId ?? e.reqId ?? this._liveAgentRequestIdsByTraceId.get(t.traceId);
    }
    _getLiveTraceIdsForRequestId(t) {
      if (!t) return [];
      const e = [];
      for (const [n, i] of this._liveAgentRequestIdsByTraceId) i === t && e.push(n);
      return e;
    }
    _formatLiveSpan(t) {
      const e = t.attributes ?? {},
        n = this._getLiveRequestId(t),
        i = e.composerId ?? e["composer.id"],
        r = t.attributes?.["cursor.process"],
        s = t.parentSpanId ? ` parentSpanId=${t.parentSpanId}` : "",
        o = n ? ` requestId=${n}` : "",
        a = i ? ` composerId=${i}` : "",
        l = r ? ` process=${r}` : "",
        c = t.error ? " error=true" : "";
      return `name="${t.name}" traceId=${t.traceId} spanId=${t.spanId}${s}${o}${a}${l}${c}`;
    }
    _getLiveSpanStructuredMetadata(t) {
      const e = t.attributes ?? {},
        n = this._getLiveRequestId(t),
        i = e.composerId ?? e["composer.id"];
      return {
        traceId: t.traceId,
        spanId: t.spanId,
        parentSpanId: t.parentSpanId,
        trace_id: t.traceId,
        span_id: t.spanId,
        spanName: t.name,
        requestId: n,
        composerId: i,
        process: t.attributes?.["cursor.process"],
        error: t.error === !0
      };
    }
    _shouldCollectSpans() {
      const e = this.aiServerConfigService.cachedServerConfig?.traceConfig;
      return !e || e.enabled === !1 ? !1 : e.enabled === !0;
    }
    _getBufferSize() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.bufferSize || tmt.DEFAULT_BUFFER_SIZE;
    }
    _getFlushInterval() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.flushIntervalMs || tmt.DEFAULT_FLUSH_INTERVAL_MS;
    }
    getSampleRate() {
      return this._shouldCollectSpans() ? this.aiServerConfigService.cachedServerConfig?.traceConfig?.sampleRate ?? 0 : 0;
    }
    getInternalSampleRate() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.internalSampleRate ?? 1;
    }
    getInternalExtHostSampleRate() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.internalExtHostSampleRate ?? 1;
    }
    _getBridgeSampleRate() {
      return this._shouldCollectSpans() ? rR().isInternalUser ? this.getInternalSampleRate() : this.getSampleRate() : 0;
    }
    _updateGlobalSampleRate() {
      const t = this.getSampleRate();
      rR().trace2SampleRate = t, rR().internalSampleRate = this.getInternalSampleRate(), DCk(this._getBridgeSampleRate());
    }
    _computeCommonAttributes() {
      if (Object.keys(this._commonAttributes).length > 0) return;
      const t = JUn(this.productService);
      try {
        let e;
        vr ? e = "darwin" : La ? e = "win32" : n_ ? e = "linux" : e = aAe ?? "unknown";
        const n = oAe ?? "unknown",
          i = Hpd();
        this._commonAttributes = {
          "service.name": "cursor-client",
          "os.platform": e,
          "os.arch": n,
          "os.release": i,
          "vscode.version": this.productService.version,
          "vscode.channel": t,
          "github.client_commit.sha": this.productService.commit ?? "unknown",
          "github.client_dev_commit.sha": this.productService.devCommit ?? "unknown"
        };
      } catch (e) {
        this.logService.debug("TraceSpanService: Failed to compute common attributes", e), this._commonAttributes = {
          "service.name": "cursor-client",
          "vscode.version": this.productService.version,
          "vscode.channel": t,
          "github.client_commit.sha": this.productService.commit ?? "unknown",
          "github.client_dev_commit.sha": this.productService.devCommit ?? "unknown"
        };
      }
    }
    async _sendSpansToBackend(t, e) {
      if (!this._backendClient) return;
      const n = Hpd(),
        i = YVe({
          isGlass: this.workbenchEnvironmentService.isGlass ?? !1,
          storageService: this.storageService
        }),
        r = u => new Idl({
          traceId: u.traceId,
          spanId: u.spanId,
          parentSpanId: u.parentSpanId,
          name: u.name,
          startTime: Fs.fromDate(new Date(u.startTime)),
          endTime: Fs.fromDate(new Date(u.endTime)),
          attributes: {
            ...u.attributes,
            ...this._commonAttributes,
            "os.release": n,
            layout: i
          },
          error: u.error,
          traceState: u.traceState,
          flags: u.flags,
          kind: u.kind,
          status: u.statusCode ? {
            code: u.statusCode,
            message: u.statusMessage || ""
          } : void 0,
          links: u.links || []
        }),
        s = await this._backendClient.get();
      if (e) {
        await s.submitSpans(new Lxi({
          spans: t.map(u => r(nPb(u, oPb).span)),
          clientVersion: this.productService.version,
          clientCommit: this.productService.commit || "unknown"
        }));
        return;
      }
      let o = 10 + n.length + 6 + i.length;
      for (const u in this._commonAttributes) o += u.length + this._commonAttributes[u].length;
      let a = [],
        l = 0;
      const c = new _be();
      for (const u of t) {
        await c.yieldIfExhausted();
        const d = nPb(u, oPb);
        if (a.push(r(d.span)), l += d.bytes + o, l >= duI) {
          const h = new Lxi({
            spans: a,
            clientVersion: this.productService.version,
            clientCommit: this.productService.commit || "unknown"
          });
          a = [], l = 0, await s.submitSpans(h);
        }
      }
      a.length > 0 && (await s.submitSpans(new Lxi({
        spans: a,
        clientVersion: this.productService.version,
        clientCommit: this.productService.commit || "unknown"
      })));
    }
    dispose() {
      this._stopLiveRequestTraceRecording(), this.stopCollection(), super.dispose();
    }
  };
tmt.DEFAULT_FLUSH_INTERVAL_MS = 3e4, tmt.UNFOCUSED_FLUSH_INTERVAL_MS = 12e4, tmt.DEFAULT_BUFFER_SIZE = 1e3, tmt = Ae([F(0, _c), F(1, Fy), F(2, _n), F(3, Ni), F(4, cs), F(5, yi), F(6, KT), F(7, Pr), F(8, qh), F(9, zh), F(10, Ec)], tmt), Cn(D3i, tmt, 1), E(), ss(), Wm(), A_(), Lt(), E();
var Izc = "workbench.action.sessionRecording.flagAndAddContext",
  xzc = "workbench.action.sessionRecording.reportLag",
  aPb = "workbench.action.sessionRecording.reportMenu",
  lPb = "issues-cursor-desktop";
function puI(t) {
  return t.trim().replace(/^#/, "");
}
function Azc(t, e) {
  const n = puI(t ?? "");
  return n.length === 0 ? e : n;
}
E(), qn(), ba(), Lt(), ta(), Lk(), Rs(), bd(), Hl(), Un(), Gs(), ED(), Vi(), A_(), kt(), ds(), Zw(), lve(), cM(), ao(), E();
function IXs(t) {
  return t !== void 0 && t.data.byteLength > 0;
}
function cPb(t) {
  return {
    data: new Uint8Array(t.data),
    mimeType: t.mimeType
  };
}
function Rzc(t, e) {
  return {
    data: t,
    mimeType: e.length > 0 ? e : "image/png"
  };
}
function uPb(t, e) {
  if (t.byteLength !== 0) return Rzc(new Uint8Array(t.buffer), e);
}
E(), Rt(), P3n(), E(), Rt(), qn(), Ri();
import { useRef as dPb, useState as zsn } from "./react-runtime/react/esm-index-production.js";
import { flushSync as hPb } from "./react-runtime/react-dom/esm-index-production.js";
E(), Rt();
import { useCallback as X3t, useEffect as muI, useMemo as fuI, useRef as guI, useState as vuI } from "./react-runtime/react/esm-index-production.js";
import { jsx as tNe, jsxs as xXs, Fragment as _uI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pPb(t) {
  if (t) {
    for (const e of t) if (e.type.startsWith("image/")) return e;
  }
}
async function buI(t) {
  return Rzc(new Uint8Array(await t.arrayBuffer()), t.type);
}
function Pzc({
  icon: t,
  label: e,
  onClick: n
}) {
  return tNe(Cs, {
    content: tNe(to, {
      title: e
    }),
    children: tNe(co, {
      "aria-label": e,
      icon: t,
      onClick: n,
      size: "sm",
      tone: "tertiary"
    })
  });
}
function yuI({
  onClear: t,
  onRetake: e,
  onWork: n,
  screenshot: i
}) {
  const r = guI(null),
    [s, o] = vuI(!1),
    a = fuI(() => {
      if (IXs(i)) return URL.createObjectURL(new Blob([SuI(i.data)], {
        type: i.mimeType
      }));
    }, [i]);
  muI(() => () => {
    a !== void 0 && URL.revokeObjectURL(a);
  }, [a]);
  const l = X3t(b => {
      n(() => buI(b));
    }, [n]),
    c = X3t(b => {
      b.preventDefault(), b.stopPropagation();
    }, []),
    u = X3t(b => {
      b.preventDefault(), b.stopPropagation(), o(!0);
    }, []),
    d = X3t(b => {
      b.preventDefault(), b.stopPropagation();
      const y = b.currentTarget,
        S = b.relatedTarget;
      S instanceof Node && y.contains(S) || o(!1);
    }, []),
    h = X3t(b => {
      b.preventDefault(), b.stopPropagation(), o(!1);
      const y = pPb(b.dataTransfer.files);
      y && l(y);
    }, [l]),
    p = X3t(b => {
      const y = pPb(b.target.files ?? void 0);
      y && l(y), b.target.value = "";
    }, [l]),
    f = X3t(() => {
      n(e);
    }, [e, n]),
    g = X3t(() => {
      r.current?.click();
    }, []);
  return xXs(_uI, {
    children: [xXs("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-1qughib glass-euugli glass-h8yej3",
      children: [tNe(Jt, {
        size: "sm",
        weight: "medium",
        children: "Screenshot"
      }), a !== void 0 ? xXs("div", {
        className: "glass-78zum5 glass-11twubx glass-13a6bvl",
        children: [tNe(Pzc, {
          icon: "refresh",
          label: "Retake Screenshot",
          onClick: f
        }), tNe(Pzc, {
          icon: "image",
          label: "Choose Image",
          onClick: g
        }), tNe(Pzc, {
          icon: "close",
          label: "Remove Screenshot",
          onClick: t
        })]
      }) : void 0]
    }), a !== void 0 ? tNe("div", {
      className: "glass-59yu97 glass-17fyfba glass-1q0q8m5 glass-so031l glass-1arpupx glass-19ypqd9 glass-e0pwq glass-1m7fhj7 glass-141kqco glass-32b0ac glass-s1s249 glass-1aeic0j glass-13fuv20 glass-178xt8z glass-9f619 glass-b3r6kr glass-h8yej3",
      onDragEnter: u,
      onDragOver: c,
      onDrop: h,
      children: tNe("img", {
        alt: "Bug screenshot",
        src: a,
        className: "glass-1lliihq glass-1hkcv85 glass-19kjcj4 glass-h8yej3"
      })
    }) : xXs("button", {
      "aria-label": "Attach screenshot",
      type: "button",
      ...{
        0: {
          className: "glass-6s0dn4 glass-jyslct glass-59yu97 glass-17fyfba glass-pvcztv glass-so031l glass-1arpupx glass-sxj2vf glass-e0pwq glass-1m7fhj7 glass-141kqco glass-cti19x glass-s1s249 glass-1aeic0j glass-lya59e glass-178xt8z glass-9f619 glass-1ypdohk glass-78zum5 glass-dt5ytf glass-11twubx glass-l56j7k glass-20eq2h glass-1o7kk3e glass-1jkygx glass-t9g0qb glass-h8yej3"
        },
        1: {
          className: "glass-6s0dn4 glass-jyslct glass-pvcztv glass-so031l glass-sxj2vf glass-e0pwq glass-1m7fhj7 glass-cti19x glass-s1s249 glass-lya59e glass-178xt8z glass-9f619 glass-1ypdohk glass-78zum5 glass-dt5ytf glass-11twubx glass-l56j7k glass-20eq2h glass-1o7kk3e glass-1jkygx glass-t9g0qb glass-h8yej3 glass-i07v4r glass-jvctkt glass-l6cvt3 glass-1gql1cc glass-w0m1ny"
        }
      }[!!s << 0],
      onClick: g,
      onDragEnter: u,
      onDragLeave: d,
      onDragOver: c,
      onDrop: h,
      children: [tNe($t, {
        name: "camera",
        size: "base"
      }), tNe(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Drop or click to attach an image"
      })]
    }), tNe("input", {
      accept: "image/*",
      onChange: p,
      ref: r,
      type: "file",
      className: "glass-1s85apg"
    })]
  });
}
function SuI(t) {
  return t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength);
}
import { jsx as lue, jsxs as Q3t } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kuI = vr ? "\u2318\u23CE" : "^\u23CE",
  wuI = 10,
  WKi = {
    dialogRoot: {
      kzqmXN: "glass-16jmvr8",
      $$css: !0
    },
    hiddenForCapture: {
      k33iCy: "glass-lshs6z",
      $$css: !0
    },
    content: {
      k1xSpc: "glass-78zum5",
      kXwgrk: "glass-dt5ytf",
      kOIVth: "glass-1jlwbde",
      $$css: !0
    },
    footer: {
      kOIVth: "glass-ehausa",
      kjj79g: "glass-13a6bvl",
      $$css: !0
    }
  },
  DHR = "glass-lshs6z";
function CuI(t) {
  const e = t.clipboardData?.items;
  if (e) {
    for (const n of e) if (n.type.startsWith("image/")) return n.getAsFile() ?? void 0;
  }
}
function TuI({
  defaultChannel: t,
  initialDraft: e,
  onClose: n,
  onRetakeScreenshot: i,
  onSubmit: r
}) {
  const s = dPb(null),
    o = dPb(0),
    [a, l] = zsn(e?.description ?? ""),
    [c, u] = zsn(`#${Azc(e?.channel, t)}`),
    [d, h] = zsn(e?.screenshot),
    [p, f] = zsn(!1),
    [g, _] = zsn(!1),
    [b, y] = zsn(e?.includeApplicationLogs === !0),
    [S, k] = zsn(void 0),
    w = () => {
      o.current += 1, h(void 0), f(!1);
    },
    T = U => {
      const j = ++o.current;
      f(!0), (async () => {
        try {
          const $ = await U();
          if (j !== o.current) return;
          IXs($) && h($);
        } catch {
          if (j !== o.current) return;
          k("Couldn't attach the screenshot. Try again.");
        } finally {
          j === o.current && f(!1);
        }
      })();
    },
    I = async () => {
      hPb(() => _(!0));
      try {
        return await AXd(Qr(s.current)), await i();
      } finally {
        hPb(() => _(!1)), s.current?.focus({
          preventScroll: !0
        });
      }
    },
    A = () => ({
      channel: Azc(c, t),
      description: a,
      includeApplicationLogs: b,
      screenshot: d
    }),
    P = U => {
      U || (o.current += 1, n(A()));
    },
    M = U => {
      const j = CuI(U);
      j && (U.preventDefault(), T(async () => Rzc(new Uint8Array(await j.arrayBuffer()), j.type)));
    },
    N = () => {
      if (p) return;
      const U = a.trim();
      if (U.length < wuI) {
        k("Please describe the bug (at least 10 characters)");
        return;
      }
      o.current += 1, r({
        ...A(),
        description: U
      });
    },
    O = U => {
      (vr ? U.metaKey : U.ctrlKey) && U.key === "Enter" && (U.preventDefault(), U.stopPropagation(), N());
    };
  return Q3t(xr, {
    "aria-label": "Report Bug",
    backdropStylexStyles: g && WKi.hiddenForCapture,
    "data-block-global-shortcuts": "",
    initialFocus: s,
    onOpenChange: P,
    open: !0,
    rootStylexStyles: [WKi.dialogRoot, g && WKi.hiddenForCapture],
    size: "lg",
    children: [lue(xr.Header, {
      stepLabel: lue(DD, {
        color: "blue",
        size: "sm",
        variant: "filled",
        children: "Internal"
      }),
      title: "Report Bug",
      children: lue(xr.Close, {})
    }), Q3t(xr.Content, {
      rootStyle: WKi.content,
      children: [lue(Fu.Root, {
        layout: "textarea",
        size: "lg",
        children: lue(Fu.Textarea, {
          "aria-label": "Bug description",
          autoResize: !1,
          minRows: 4,
          onChange: U => {
            l(U.target.value), k(void 0);
          },
          onKeyDown: O,
          onPaste: M,
          placeholder: "Describe the bug...",
          ref: s,
          value: a
        })
      }), Q3t(g2e.Root, {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli",
        children: [lue(g2e.Label, {
          className: "glass-1wd3ewq glass-1wm8ruf glass-k50ysn glass-spwq11",
          children: "Slack channel"
        }), lue(Fu.Root, {
          size: "lg",
          children: lue(Fu.Input, {
            "aria-label": "Slack Channel",
            autoComplete: "off",
            onChange: U => u(U.target.value),
            placeholder: "#channel",
            value: c
          })
        }), Q3t("div", {
          className: "glass-78zum5 glass-1a02dak glass-11twubx",
          children: [Q3t(Fn, {
            onClick: () => u(`#${t}`),
            size: "sm",
            variant: "secondary",
            children: ["#", t]
          }), lue(Fn, {
            onClick: () => u("#issues-ui"),
            size: "sm",
            variant: "secondary",
            children: "#issues-ui"
          })]
        })]
      }), lue(yuI, {
        onClear: w,
        onRetake: I,
        onWork: T,
        screenshot: d
      }), Q3t("label", {
        className: "glass-1cy8zhl glass-1ypdohk glass-78zum5 glass-ehausa",
        children: [lue(X3, {
          checked: b,
          onCheckedChange: y,
          size: "sm"
        }), Q3t("span", {
          className: "glass-78zum5 glass-dt5ytf glass-137clkk",
          children: [lue(Jt, {
            size: "sm",
            weight: "medium",
            children: "Include Application Logs"
          }), lue(Jt, {
            color: "tertiary",
            size: "xs",
            children: "Attaches recent files from the Cursor logs folder as a zip in Slack"
          })]
        })]
      })]
    }), Q3t(xr.Footer, {
      rootStyle: WKi.footer,
      children: [S !== void 0 ? lue("span", {
        className: "glass-ack27t glass-1jh5svw glass-1wm8ruf glass-spwq11",
        children: S
      }) : null, lue(Fn, {
        onClick: () => P(!1),
        size: "sm",
        variant: "text",
        children: "Cancel"
      }), lue(Fn, {
        disabled: p,
        kbs: kuI,
        onClick: N,
        size: "md",
        variant: "primary",
        children: "Submit"
      })]
    })]
  });
}
import { jsx as Mzc } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EuI = 10001,
  mPb = 1e6,
  IuI = mPb + 1e4;
function xuI(t, e) {
  const n = t.activeContainer,
    i = n.ownerDocument.querySelector('[data-component="root"]');
  if (e && i instanceof HTMLElement) return {
    mountParent: n.ownerDocument.body,
    portalRoot: i,
    startZIndex: EuI
  };
  const r = n.ownerDocument.createElement("div");
  return r.style.setProperty($Lr.tooltip, String(IuI)), n.appendChild(r), {
    mountParent: n,
    portalRoot: r,
    startZIndex: mPb,
    ownedPortalRoot: r
  };
}
function AuI({
  portalRoot: t,
  startZIndex: e,
  ...n
}) {
  return Mzc(mF, {
    root: t,
    children: Mzc(H1n, {
      startZIndex: e,
      children: Mzc(TuI, {
        ...n
      })
    })
  });
}
function RuI(t, e, n, i, r) {
  return new Promise(s => {
    const {
        mountParent: o,
        portalRoot: a,
        startZIndex: l,
        ownedPortalRoot: c
      } = xuI(t, i),
      u = o.ownerDocument.createElement("div");
    u.style.width = "0", u.style.height = "0", u.style.pointerEvents = "none", o.appendChild(u);
    let d = !1,
      h;
    const p = g => {
      d || (d = !0, s(g), queueMicrotask(() => {
        h?.dispose(), u.remove(), c?.remove();
      }));
    };
    h = R3n(AuI, {
      defaultChannel: n,
      initialDraft: r,
      onClose: g => p({
        kind: "dismissed",
        draft: g
      }),
      onRetakeScreenshot: async () => {
        const g = await e.getScreenshot();
        if (g) return uPb(g, "image/jpeg");
      },
      onSubmit: g => p({
        kind: "submitted",
        result: g
      }),
      portalRoot: a,
      startZIndex: l
    }, u);
  });
}
E();
var PuI = 3;
function Dzc(t, e = PuI) {
  if (e <= 0) return [];
  const n = [],
    i = new Set();
  for (let r = t.length - 1; r >= 0 && n.length < e; r--) {
    const s = t[r]?.requestId?.trim();
    !s || i.has(s) || (n.push(s), i.add(s));
  }
  return n.reverse();
}
function fPb(t, e) {
  return e.length === 0 ? t : `${t}

Recent composer request IDs:
${e.map(n => `- ${n}`).join(`
`)}`;
}