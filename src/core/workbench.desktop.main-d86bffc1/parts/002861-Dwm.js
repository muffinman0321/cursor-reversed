function Dwm(e, t) {
  const n = PjS(e, t);
  if (n <= t) return {
    span: e,
    bytes: n
  };
  let i = t - Rwm - DjS;
  const r = u => {
      const h = u.length <= i ? u : u.slice(0, Math.max(i, 0));
      return i -= h.length, h;
    },
    s = r(e.name),
    o = e.statusMessage === void 0 ? void 0 : r(e.statusMessage),
    a = e.traceState === void 0 ? void 0 : r(e.traceState),
    c = {};
  for (const u in e.attributes) {
    if (u.length > i) break;
    i -= u.length, c[u] = r(e.attributes[u]);
  }
  let l;
  if (e.links !== void 0) {
    l = [];
    for (const u of e.links) {
      const h = Mwm + (u.traceState?.length ?? 0);
      if (h > i) break;
      i -= h;
      const p = {};
      for (const g in u.attributes) {
        if (g.length > i) break;
        i -= g.length, p[g] = r(u.attributes[g]);
      }
      l.push({
        ...u,
        attributes: p
      });
    }
  }
  return c[Awm] = "true", {
    span: {
      ...e,
      name: s,
      statusMessage: o,
      traceState: a,
      attributes: c,
      links: l
    },
    bytes: t - Math.max(i, 0)
  };
}
function PjS(e, t) {
  let n = Rwm + e.name.length + (e.statusMessage?.length ?? 0) + (e.traceState?.length ?? 0);
  for (const i in e.attributes) if (n += i.length + e.attributes[i].length, n > t) return n;
  for (const i of e.links ?? []) {
    if (n += Mwm + (i.traceState?.length ?? 0), n > t) return n;
    for (const r in i.attributes) if (n += r.length + i.attributes[r].length, n > t) return n;
  }
  return n;
}
lT(), Kre(), rzt(), E9t(), Xn(), Xa(), Vn(), jr(), Ks(), Ul(), Np(), fv(), I();
function Pwm(e) {
  const t = ["# Cursor Request Traces attachment", `capturedAt=${new Date().toISOString()}`, `scope=${e.scope}`, `requestId=${e.requestId ?? "undefined"}`, `composerId=${e.composerId ?? "undefined"}`, `traceIds=${e.traceIds.length > 0 ? e.traceIds.join(",") : "none"}`];
  return e.fallbackReason && t.push(`diagnostic=${e.fallbackReason}`), t.join(`
`);
}
function LjS(e, t) {
  return t <= 0 ? "" : e.slice(-t);
}
function NjS(e, t) {
  if (t <= 0) return new Uint8Array();
  const n = new TextEncoder(),
    i = n.encode(e);
  if (i.byteLength <= t) return i;
  const r = n.encode(`# Attachment truncated to last ${t} bytes
`);
  if (r.byteLength >= t) return r.subarray(0, t);
  const s = Math.max(0, t - r.byteLength),
    o = i.subarray(i.byteLength - s),
    a = new Uint8Array(r.byteLength + o.byteLength);
  return a.set(r, 0), a.set(o, r.byteLength), a;
}
function OjS(e) {
  return e.replace(/[^A-Za-z0-9_.-]/g, "_");
}
OA(), mns(), em(), jl();
var b1r = "cursor.requestTraces",
  FjS = "Cursor Request Traces",
  uba = 5e3,
  BjS = 100 * 1024,
  Lwm = "local_request_tracing",
  Nwm = "local_request_trace_dd_slogs",
  UjS = "local_request_trace",
  $jS = 5e3,
  HjS = 1024 * 1024,
  Owm = 256 * 1024,
  WjS = {
    disableConsoleFallback: !0
  },
  AGe = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.productService = e, this.aiServerConfigService = t, this.instantiationService = n, this.logService = i, this.workbenchEnvironmentService = r, this.storageService = s, this.outputService = o, this.experimentService = a, this.structuredLogService = c, this.textModelService = l, this.hostService = u, this._isCollecting = !1, this._flushPoller = this._register(new on()), this._isLiveRequestTraceRecording = !1, this._onDidChangeLiveRequestTraceRecording = this._register(new be()), this.onDidChangeLiveRequestTraceRecording = this._onDidChangeLiveRequestTraceRecording.event, this._liveRequestTraceDroppedEvents = 0, this._emitLiveRequestTraceDatadogSlogs = !1, this._activeLiveRequestTraceSpans = new Map(), this._liveAgentRequestTraceIds = new Set(), this._liveAgentRequestIdsByTraceId = new Map(), this._liveTraceCountsByRequestId = new Map(), this._liveForwardedExecTraceIds = new Set(), this._commonAttributes = {}, this._computeCommonAttributes(), this._backendClient = this.instantiationService.createInstance(fb, {
        service: Y_r
      }), FCe.configure({
        maxBuffer: this._getBufferSize()
      }), this._shouldCollectSpans() && this.startCollection(), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
        this._handleServerConfigChange();
      })), this._register(this.experimentService.onDidChangeGates(h => {
        (h.changedGates === void 0 || h.changedGates.has(Lwm) || h.changedGates.has(Nwm)) && this._syncLiveRequestTraceRecordingWithGate();
      })), this._syncLiveRequestTraceRecordingWithGate();
    }
    _handleServerConfigChange() {
      this._updateGlobalSampleRate();
      const e = this._shouldCollectSpans();
      e && !this._isCollecting ? (this.logService.debug("TraceSpanService: Config enabled collection \u2013 starting"), this.startCollection()) : !e && this._isCollecting && (this.logService.debug("TraceSpanService: Config disabled collection \u2013 stopping"), this.stopCollection());
    }
    startCollection() {
      this._isCollecting || !this._shouldCollectSpans() || (this._updateGlobalSampleRate(), this._initializeBrowserBridge(e => {
        FCe.collect(e);
      }, this._getBridgeSampleRate()), this._isCollecting = !0, this.logService.debug("TraceSpanService: Starting span collection"), this._startFlushPoller());
    }
    _startFlushPoller() {
      const e = this._getFlushInterval(),
        t = Math.max(e, AGe.UNFOCUSED_FLUSH_INTERVAL_MS),
        n = new qq(i => this._flushTick(i), {
          focusedIntervalMs: e,
          unfocusedIntervalMs: t,
          maxIntervalMs: t,
          focus: this.hostService,
          context: rn
        });
      this._flushPoller.value = n, n.start({
        immediate: !1
      });
    }
    _flushTick(e) {
      return new Promise(t => {
        if (e.aborted) {
          t();
          return;
        }
        let n = !1;
        const i = () => {
          n || (n = !0, e.removeEventListener("abort", s), t());
        };
        let r;
        const s = () => {
          r.dispose(), i();
        };
        e.addEventListener("abort", s), r = YO(rn, () => {
          this.flushSpans().catch(o => {
            this.logService.debug("TraceSpanService: Error flushing spans", o);
          }).finally(() => i());
        }, $jS);
      });
    }
    stopCollection() {
      this._isCollecting && (this._isCollecting = !1, this.logService.debug("TraceSpanService: Stopping span collection"), this._flushPoller.clear(), this.flushSpans(!0).catch(e => {
        this.logService.debug("TraceSpanService: Error in final flush", e);
      }).finally(() => {
        Lzv().catch(e => {
          this.logService.debug("TraceSpanService: Error shutting down bridge", e);
        });
      }));
    }
    async flushSpans(e) {
      await Pzv();
      const {
        spans: t,
        dropped: n,
        topEmittedNames: i,
        topDroppedNames: r,
        totalEmittedAttributeCount: s
      } = FCe.takeAll();
      if (!(t.length === 0 && n === 0)) try {
        n > 0 && (xE("cursor.traceSpanService.droppedSpans", {
          dropped: n,
          emittedCount: t.length,
          topEmittedNames: JSON.stringify(i),
          topDroppedNames: JSON.stringify(r),
          totalEmittedAttributeCount: s
        }), this.logService.info(`TraceSpanService: Dropped ${n} spans due to buffer overflow`)), this._backendClient && t.length > 0 && (await this._sendSpansToBackend(t, e === !0)), this.logService.debug("TraceSpanService: Flush summary", {
          emittedCount: t.length,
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
    async getLiveRequestTraceAttachment(e) {
      if (!this._isLiveRequestTraceRecording) return;
      const t = this.outputService.getChannel(b1r);
      if (!t) return;
      const n = e.maxBytes ?? BjS;
      let i, r;
      try {
        i = await this.textModelService.createModelReference(t.uri), r = i.object.textEditorModel.getValue();
      } catch (c) {
        this.logService.debug("TraceSpanService: failed to read live request trace output for attachment", c);
        return;
      } finally {
        i?.dispose();
      }
      const s = this._getLiveTraceIdsForRequestId(e.requestId),
        o = s.length > 0 ? r.split(/\r?\n/).filter(c => s.some(l => c.includes(`traceId=${l}`))) : [];
      let a;
      if (s.length > 0 && o.length > 0) a = [Pwm({
        requestId: e.requestId,
        composerId: e.composerId,
        scope: "requestId",
        traceIds: s,
        fallbackReason: void 0
      }), ...o, ""].join(`
`);else {
        const c = e.requestId ? "No live traceId mapping was present for requestId; attaching tail of Cursor Request Traces output." : "No requestId was provided; attaching tail of Cursor Request Traces output.",
          l = Pwm({
            requestId: e.requestId,
            composerId: e.composerId,
            scope: "tail",
            traceIds: s,
            fallbackReason: c
          }),
          u = Math.max(0, n - new TextEncoder().encode(l).byteLength - 1);
        a = `${l}
${LjS(r, u)}`;
      }
      return {
        filename: `cursor-request-trace-${OjS(e.requestId ?? e.composerId ?? "unknown")}.log`,
        data: NjS(a, n),
        contentType: "text/plain"
      };
    }
    async _syncLiveRequestTraceRecordingWithGate() {
      this._emitLiveRequestTraceDatadogSlogs = this.experimentService.checkFeatureGate(Nwm, {
        disableExposureLog: !1
      }), this.experimentService.checkFeatureGate(Lwm, {
        disableExposureLog: !1
      }) ? await this._startLiveRequestTraceRecording() : this._stopLiveRequestTraceRecording();
    }
    async _startLiveRequestTraceRecording() {
      this._isLiveRequestTraceRecording || (this._isLiveRequestTraceRecording = !0, this._liveRequestTraceDroppedEvents = 0, this._activeLiveRequestTraceSpans.clear(), this._liveAgentRequestTraceIds.clear(), this._liveAgentRequestIdsByTraceId.clear(), this._liveTraceCountsByRequestId.clear(), this._liveForwardedExecTraceIds.clear(), this._ensureRequestTraceOutputChannel(), this._recordLiveRequestTraceLine("recording_started", "recording started"), mUc(this._getNativeLiveSpanObserver()), rZd(this._getBrowserLiveSpanObserver()), this._initializeBrowserBridge(e => {
        FCe.collect(e);
      }, this._getBridgeSampleRate()), this._onDidChangeLiveRequestTraceRecording.fire(!0));
    }
    _stopLiveRequestTraceRecording() {
      this._isLiveRequestTraceRecording && (this._recordLiveRequestTraceLine("recording_stopped", `recording stopped activeSpans=${this._activeLiveRequestTraceSpans.size} droppedEvents=${this._liveRequestTraceDroppedEvents}`, {
        activeSpans: this._activeLiveRequestTraceSpans.size,
        droppedEvents: this._liveRequestTraceDroppedEvents
      }), this._isLiveRequestTraceRecording = !1, this._activeLiveRequestTraceSpans.clear(), this._liveAgentRequestTraceIds.clear(), this._liveAgentRequestIdsByTraceId.clear(), this._liveTraceCountsByRequestId.clear(), this._liveForwardedExecTraceIds.clear(), mUc(void 0), rZd(void 0), this._onDidChangeLiveRequestTraceRecording.fire(!1));
    }
    isLiveRequestTraceRecording() {
      return this._isLiveRequestTraceRecording;
    }
    recordForwardedSpans(e) {
      if (this._isLiveRequestTraceRecording) for (const t of e) t.kind === "started" ? this._recordLiveSpanStarted(t.span) : this._recordLiveSpanEnded(t.span);
    }
    _ensureRequestTraceOutputChannel() {
      const e = yn.as(o9.OutputChannels);
      e.getChannel(b1r) || e.registerChannel({
        id: b1r,
        label: FjS,
        log: !0
      });
    }
    _appendLiveRequestTraceLine(e) {
      try {
        this._ensureRequestTraceOutputChannel(), this.outputService.getChannel(b1r)?.append(`${new Date().toISOString()} ${e}
`);
      } catch (t) {
        this.logService.debug("TraceSpanService: failed to append live request trace line", t);
      }
    }
    _recordLiveRequestTraceLine(e, t, n) {
      if (this._appendLiveRequestTraceLine(t), !!this._emitLiveRequestTraceDatadogSlogs) try {
        this.structuredLogService.info(UjS, t, {
          subkey: "live_request_trace",
          event: e,
          ...n
        }, WjS);
      } catch (i) {
        this.logService.debug("TraceSpanService: failed to emit live request trace structured log", i);
      }
    }
    _getNativeLiveSpanObserver() {
      return {
        spanStarted: e => this._recordLiveSpanStarted(e),
        spanUpdated: e => this._recordLiveSpanUpdated(e),
        spanEnded: e => this._recordLiveSpanEnded(e)
      };
    }
    _initializeBrowserBridge(e, t) {
      Mzv(e, t, xUc, this._isLiveRequestTraceRecording ? this._getBrowserLiveSpanObserver() : void 0);
    }
    _getBrowserLiveSpanObserver() {
      return {
        spanStarted: e => this._recordLiveSpanStarted(e),
        spanUpdated: e => this._recordLiveSpanUpdated(e),
        spanEnded: e => this._recordLiveSpanEnded(e)
      };
    }
    _recordLiveSpanStarted(e) {
      if (this._isLiveRequestTraceRecording && this._shouldRecordLiveSpan(e)) {
        if (this._recordLiveAgentRequestIdTag(e), this._activeLiveRequestTraceSpans.size >= uba) {
          this._liveRequestTraceDroppedEvents++, this._liveRequestTraceDroppedEvents === 1 && this._recordLiveRequestTraceLine("active_span_cap_reached", `active span cap reached max=${uba}; suppressing additional span_started records`, {
            maxActiveSpans: uba,
            droppedEvents: this._liveRequestTraceDroppedEvents
          });
          return;
        }
        this._activeLiveRequestTraceSpans.set(e.spanId, e), this._recordLiveRequestTraceLine("span_started", `span_started ${this._formatLiveSpan(e)}`, this._getLiveSpanStructuredMetadata(e));
      }
    }
    _recordLiveSpanUpdated(e) {
      this._isLiveRequestTraceRecording && this._shouldRecordLiveSpan(e) && this._activeLiveRequestTraceSpans.has(e.spanId) && (this._activeLiveRequestTraceSpans.set(e.spanId, e), this._recordLiveAgentRequestIdTag(e));
    }
    _recordLiveSpanEnded(e) {
      if (!this._isLiveRequestTraceRecording || (this._activeLiveRequestTraceSpans.delete(e.spanId), !this._shouldRecordLiveSpan(e))) return;
      this._recordLiveAgentRequestIdTag(e);
      const t = "endTime" in e && typeof e.endTime == "number" ? Math.max(0, e.endTime - e.startTime) : void 0;
      this._recordLiveRequestTraceLine("span_completed", `span_completed ${this._formatLiveSpan(e)}${t === void 0 ? "" : ` durationMs=${t}`}`, {
        ...this._getLiveSpanStructuredMetadata(e),
        durationMs: t
      }), this._markLiveSpanTraceEndedIfRoot(e);
    }
    _shouldRecordLiveSpan(e) {
      if (e.name === "agent.request") return this._liveAgentRequestTraceIds.add(e.traceId), !0;
      if (this._liveAgentRequestTraceIds.has(e.traceId) || this._liveForwardedExecTraceIds.has(e.traceId)) return !0;
      const t = e.attributes?.requestId ?? e.attributes?.reqId;
      return t && this._isActiveLiveRequestId(t) ? (this._liveForwardedExecTraceIds.add(e.traceId), this._setLiveRequestIdForTraceId(e.traceId, t), !0) : !1;
    }
    _isActiveLiveRequestId(e) {
      return this._liveTraceCountsByRequestId.has(e);
    }
    _setLiveRequestIdForTraceId(e, t) {
      const n = this._liveAgentRequestIdsByTraceId.get(e);
      n !== t && (n !== void 0 && this._releaseLiveTraceCountForRequestId(n), this._liveAgentRequestIdsByTraceId.set(e, t), this._liveTraceCountsByRequestId.set(t, (this._liveTraceCountsByRequestId.get(t) ?? 0) + 1));
    }
    _deleteLiveRequestIdForTraceId(e) {
      const t = this._liveAgentRequestIdsByTraceId.get(e);
      t !== void 0 && (this._liveAgentRequestIdsByTraceId.delete(e), this._releaseLiveTraceCountForRequestId(t));
    }
    _releaseLiveTraceCountForRequestId(e) {
      const t = this._liveTraceCountsByRequestId.get(e) ?? 0;
      t <= 1 ? this._liveTraceCountsByRequestId.delete(e) : this._liveTraceCountsByRequestId.set(e, t - 1);
    }
    _markLiveSpanTraceEndedIfRoot(e) {
      e.name === "agent.request" && (this._liveAgentRequestTraceIds.delete(e.traceId), this._deleteLiveRequestIdForTraceId(e.traceId));
    }
    _recordLiveAgentRequestIdTag(e) {
      const t = this._getLiveRequestId(e);
      !t || !this._liveAgentRequestTraceIds.has(e.traceId) || this._liveAgentRequestIdsByTraceId.get(e.traceId) === t || (this._setLiveRequestIdForTraceId(e.traceId, t), this._recordLiveRequestTraceLine("agent_request_tagged", `agent_request_tagged traceId=${e.traceId} requestId=${t} spanId=${e.spanId}`, {
        traceId: e.traceId,
        spanId: e.spanId,
        trace_id: e.traceId,
        span_id: e.spanId,
        requestId: t
      }));
    }
    _getLiveRequestId(e) {
      const t = e.attributes ?? {};
      return t.requestId ?? t.reqId ?? this._liveAgentRequestIdsByTraceId.get(e.traceId);
    }
    _getLiveTraceIdsForRequestId(e) {
      if (!e) return [];
      const t = [];
      for (const [n, i] of this._liveAgentRequestIdsByTraceId) i === e && t.push(n);
      return t;
    }
    _formatLiveSpan(e) {
      const t = e.attributes ?? {},
        n = this._getLiveRequestId(e),
        i = t.composerId ?? t["composer.id"],
        r = e.attributes?.["cursor.process"],
        s = e.parentSpanId ? ` parentSpanId=${e.parentSpanId}` : "",
        o = n ? ` requestId=${n}` : "",
        a = i ? ` composerId=${i}` : "",
        c = r ? ` process=${r}` : "",
        l = e.error ? " error=true" : "";
      return `name="${e.name}" traceId=${e.traceId} spanId=${e.spanId}${s}${o}${a}${c}${l}`;
    }
    _getLiveSpanStructuredMetadata(e) {
      const t = e.attributes ?? {},
        n = this._getLiveRequestId(e),
        i = t.composerId ?? t["composer.id"];
      return {
        traceId: e.traceId,
        spanId: e.spanId,
        parentSpanId: e.parentSpanId,
        trace_id: e.traceId,
        span_id: e.spanId,
        spanName: e.name,
        requestId: n,
        composerId: i,
        process: e.attributes?.["cursor.process"],
        error: e.error === !0
      };
    }
    _shouldCollectSpans() {
      const t = this.aiServerConfigService.cachedServerConfig?.traceConfig;
      return !t || t.enabled === !1 ? !1 : t.enabled === !0;
    }
    _getBufferSize() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.bufferSize || AGe.DEFAULT_BUFFER_SIZE;
    }
    _getFlushInterval() {
      return this.aiServerConfigService.cachedServerConfig?.traceConfig?.flushIntervalMs || AGe.DEFAULT_FLUSH_INTERVAL_MS;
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
      return this._shouldCollectSpans() ? WT().isInternalUser ? this.getInternalSampleRate() : this.getSampleRate() : 0;
    }
    _updateGlobalSampleRate() {
      const e = this.getSampleRate();
      WT().trace2SampleRate = e, WT().internalSampleRate = this.getInternalSampleRate(), Dzv(this._getBridgeSampleRate());
    }
    _computeCommonAttributes() {
      if (Object.keys(this._commonAttributes).length > 0) return;
      const e = tnn(this.productService);
      try {
        let t;
        Di ? t = "darwin" : Ho ? t = "win32" : ff ? t = "linux" : t = Bfe ?? "unknown";
        const n = Ffe ?? "unknown",
          i = q6c();
        this._commonAttributes = {
          "service.name": "cursor-client",
          "os.platform": t,
          "os.arch": n,
          "os.release": i,
          "vscode.version": this.productService.version,
          "vscode.channel": e,
          "github.client_commit.sha": this.productService.commit ?? "unknown",
          "github.client_dev_commit.sha": this.productService.devCommit ?? "unknown"
        };
      } catch (t) {
        this.logService.debug("TraceSpanService: Failed to compute common attributes", t), this._commonAttributes = {
          "service.name": "cursor-client",
          "vscode.version": this.productService.version,
          "vscode.channel": e,
          "github.client_commit.sha": this.productService.commit ?? "unknown",
          "github.client_dev_commit.sha": this.productService.devCommit ?? "unknown"
        };
      }
    }
    async _sendSpansToBackend(e, t) {
      if (!this._backendClient) return;
      const n = q6c(),
        i = pOe({
          isGlass: this.workbenchEnvironmentService.isGlass ?? !1,
          storageService: this.storageService
        }),
        r = u => new rIo({
          traceId: u.traceId,
          spanId: u.spanId,
          parentSpanId: u.parentSpanId,
          name: u.name,
          startTime: Mr.fromDate(new Date(u.startTime)),
          endTime: Mr.fromDate(new Date(u.endTime)),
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
      if (t) {
        await s.submitSpans(new t9n({
          spans: e.map(u => r(Dwm(u, Owm).span)),
          clientVersion: this.productService.version,
          clientCommit: this.productService.commit || "unknown"
        }));
        return;
      }
      let o = 10 + n.length + 6 + i.length;
      for (const u in this._commonAttributes) o += u.length + this._commonAttributes[u].length;
      let a = [],
        c = 0;
      const l = new wbe();
      for (const u of e) {
        await l.yieldIfExhausted();
        const h = Dwm(u, Owm);
        if (a.push(r(h.span)), c += h.bytes + o, c >= HjS) {
          const p = new t9n({
            spans: a,
            clientVersion: this.productService.version,
            clientCommit: this.productService.commit || "unknown"
          });
          a = [], c = 0, await s.submitSpans(p);
        }
      }
      a.length > 0 && (await s.submitSpans(new t9n({
        spans: a,
        clientVersion: this.productService.version,
        clientCommit: this.productService.commit || "unknown"
      })));
    }
    dispose() {
      this._stopLiveRequestTraceRecording(), this.stopCollection(), super.dispose();
    }
  };
AGe.DEFAULT_FLUSH_INTERVAL_MS = 3e4, AGe.UNFOCUSED_FLUSH_INTERVAL_MS = 12e4, AGe.DEFAULT_BUFFER_SIZE = 1e3, AGe = re([C(0, Ko), C(1, KS), C(2, wt), C(3, Gn), C(4, nr), C(5, _n), C(6, Vk), C(7, zr), C(8, Yh), C(9, wc), C(10, ec)], AGe), un(Q_r, AGe, 1), I(), ni(), Uu(), sf(), ut(), I();
var Fwm = "workbench.action.sessionRecording.flagAndAddContext",
  Bwm = "workbench.action.sessionRecording.reportLag",
  Uwm = "workbench.action.sessionRecording.reportMenu",
  $wm = "issues-cursor-desktop";
function GjS(e) {
  return e.trim().replace(/^#/, "");
}
function dba(e, t) {
  const n = GjS(e ?? "");
  return n.length === 0 ? t : n;
}
I(), Jt(), xo(), ut(), eo(), O0(), wo(), Ul(), rl(), Mn(), tr(), DI(), dn(), sf(), nt(), wi(), Lk(), Kre(), RA(), jr(), I();
function y1r(e) {
  return e !== void 0 && e.data.byteLength > 0;
}
function Hwm(e) {
  return {
    data: new Uint8Array(e.data),
    mimeType: e.mimeType
  };
}
function hba(e, t) {
  return {
    data: e,
    mimeType: t.length > 0 ? t : "image/png"
  };
}
function Wwm(e, t) {
  if (e.byteLength !== 0) return hba(new Uint8Array(e.buffer), t);
}
I(), mi(), hZt(), I(), mi(), Jt(), qn();
import { useRef as Gwm, useState as yRt } from "./react-runtime/react/esm-index-production.js";
import { flushSync as jwm } from "./react-runtime/react-dom/esm-index-production.js";
I(), mi();
import { useCallback as nct, useEffect as jjS, useMemo as VjS, useRef as qjS, useState as zjS } from "./react-runtime/react/esm-index-production.js";
import { jsx as VSe, jsxs as S1r, Fragment as KjS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vwm(e) {
  if (e) {
    for (const t of e) if (t.type.startsWith("image/")) return t;
  }
}
async function YjS(e) {
  return hba(new Uint8Array(await e.arrayBuffer()), e.type);
}
function pba({
  icon: e,
  label: t,
  onClick: n
}) {
  return VSe(Zh, {
    content: VSe(cy, {
      title: t
    }),
    children: VSe(rp, {
      "aria-label": t,
      icon: e,
      onClick: n,
      size: "sm",
      tone: "tertiary"
    })
  });
}
function XjS({
  onClear: e,
  onRetake: t,
  onWork: n,
  screenshot: i
}) {
  const r = qjS(null),
    [s, o] = zjS(!1),
    a = VjS(() => {
      if (y1r(i)) return URL.createObjectURL(new Blob([ZjS(i.data)], {
        type: i.mimeType
      }));
    }, [i]);
  jjS(() => () => {
    a !== void 0 && URL.revokeObjectURL(a);
  }, [a]);
  const c = nct(y => {
      n(() => YjS(y));
    }, [n]),
    l = nct(y => {
      y.preventDefault(), y.stopPropagation();
    }, []),
    u = nct(y => {
      y.preventDefault(), y.stopPropagation(), o(!0);
    }, []),
    h = nct(y => {
      y.preventDefault(), y.stopPropagation();
      const w = y.currentTarget,
        E = y.relatedTarget;
      E instanceof Node && w.contains(E) || o(!1);
    }, []),
    p = nct(y => {
      y.preventDefault(), y.stopPropagation(), o(!1);
      const w = Vwm(y.dataTransfer.files);
      w && c(w);
    }, [c]),
    g = nct(y => {
      const w = Vwm(y.target.files ?? void 0);
      w && c(w), y.target.value = "";
    }, [c]),
    f = nct(() => {
      n(t);
    }, [t, n]),
    v = nct(() => {
      r.current?.click();
    }, []);
  return S1r(KjS, {
    children: [S1r("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-1qughib glass-euugli glass-h8yej3",
      children: [VSe($s, {
        size: "sm",
        weight: "medium",
        children: "Screenshot"
      }), a !== void 0 ? S1r("div", {
        className: "glass-78zum5 glass-11twubx glass-13a6bvl",
        children: [VSe(pba, {
          icon: "refresh",
          label: "Retake Screenshot",
          onClick: f
        }), VSe(pba, {
          icon: "image",
          label: "Choose Image",
          onClick: v
        }), VSe(pba, {
          icon: "close",
          label: "Remove Screenshot",
          onClick: e
        })]
      }) : void 0]
    }), a !== void 0 ? VSe("div", {
      className: "glass-59yu97 glass-17fyfba glass-1q0q8m5 glass-so031l glass-1arpupx glass-19ypqd9 glass-e0pwq glass-1m7fhj7 glass-141kqco glass-32b0ac glass-s1s249 glass-1aeic0j glass-13fuv20 glass-178xt8z glass-9f619 glass-b3r6kr glass-h8yej3",
      onDragEnter: u,
      onDragOver: l,
      onDrop: p,
      children: VSe("img", {
        alt: "Bug screenshot",
        src: a,
        className: "glass-1lliihq glass-1hkcv85 glass-19kjcj4 glass-h8yej3"
      })
    }) : S1r("button", {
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
      onClick: v,
      onDragEnter: u,
      onDragLeave: h,
      onDragOver: l,
      onDrop: p,
      children: [VSe(ki, {
        name: "camera",
        size: "base"
      }), VSe($s, {
        color: "tertiary",
        size: "sm",
        children: "Drop or click to attach an image"
      })]
    }), VSe("input", {
      accept: "image/*",
      onChange: g,
      ref: r,
      type: "file",
      className: "glass-1s85apg"
    })]
  });
}
function ZjS(e) {
  return e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
}
import { jsx as LQ, jsxs as ict } from "./react-runtime/react/esm-jsx-runtime-production.js";
var QjS = Di ? "\u2318\u23CE" : "^\u23CE",
  JjS = 10,
  yKn = {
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
  uIC = "glass-lshs6z";
function eVS(e) {
  const t = e.clipboardData?.items;
  if (t) {
    for (const n of t) if (n.type.startsWith("image/")) return n.getAsFile() ?? void 0;
  }
}
function tVS({
  defaultChannel: e,
  initialDraft: t,
  onClose: n,
  onRetakeScreenshot: i,
  onSubmit: r
}) {
  const s = Gwm(null),
    o = Gwm(0),
    [a, c] = yRt(t?.description ?? ""),
    [l, u] = yRt(`#${dba(t?.channel, e)}`),
    [h, p] = yRt(t?.screenshot),
    [g, f] = yRt(!1),
    [v, b] = yRt(!1),
    [y, w] = yRt(t?.includeApplicationLogs === !0),
    [E, x] = yRt(void 0),
    A = () => {
      o.current += 1, p(void 0), f(!1);
    },
    M = G => {
      const j = ++o.current;
      f(!0), (async () => {
        try {
          const q = await G();
          if (j !== o.current) return;
          y1r(q) && p(q);
        } catch {
          if (j !== o.current) return;
          x("Couldn't attach the screenshot. Try again.");
        } finally {
          j === o.current && f(!1);
        }
      })();
    },
    D = async () => {
      jwm(() => b(!0));
      try {
        return await Q7c(Ii(s.current)), await i();
      } finally {
        jwm(() => b(!1)), s.current?.focus({
          preventScroll: !0
        });
      }
    },
    L = () => ({
      channel: dba(l, e),
      description: a,
      includeApplicationLogs: y,
      screenshot: h
    }),
    O = G => {
      G || (o.current += 1, n(L()));
    },
    F = G => {
      const j = eVS(G);
      j && (G.preventDefault(), M(async () => hba(new Uint8Array(await j.arrayBuffer()), j.type)));
    },
    H = () => {
      if (g) return;
      const G = a.trim();
      if (G.length < JjS) {
        x("Please describe the bug (at least 10 characters)");
        return;
      }
      o.current += 1, r({
        ...L(),
        description: G
      });
    },
    B = G => {
      (Di ? G.metaKey : G.ctrlKey) && G.key === "Enter" && (G.preventDefault(), G.stopPropagation(), H());
    };
  return ict(Ql, {
    "aria-label": "Report Bug",
    backdropStylexStyles: v && yKn.hiddenForCapture,
    "data-block-global-shortcuts": "",
    initialFocus: s,
    onOpenChange: O,
    open: !0,
    rootStylexStyles: [yKn.dialogRoot, v && yKn.hiddenForCapture],
    size: "lg",
    children: [LQ(Ql.Header, {
      stepLabel: LQ(Ode, {
        color: "blue",
        size: "sm",
        variant: "filled",
        children: "Internal"
      }),
      title: "Report Bug",
      children: LQ(Ql.Close, {})
    }), ict(Ql.Content, {
      rootStyle: yKn.content,
      children: [LQ(m_.Root, {
        layout: "textarea",
        size: "lg",
        children: LQ(m_.Textarea, {
          "aria-label": "Bug description",
          autoResize: !1,
          minRows: 4,
          onChange: G => {
            c(G.target.value), x(void 0);
          },
          onKeyDown: B,
          onPaste: F,
          placeholder: "Describe the bug...",
          ref: s,
          value: a
        })
      }), ict(v1e.Root, {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli",
        children: [LQ(v1e.Label, {
          className: "glass-1wd3ewq glass-1wm8ruf glass-k50ysn glass-spwq11",
          children: "Slack channel"
        }), LQ(m_.Root, {
          size: "lg",
          children: LQ(m_.Input, {
            "aria-label": "Slack Channel",
            autoComplete: "off",
            onChange: G => u(G.target.value),
            placeholder: "#channel",
            value: l
          })
        }), ict("div", {
          className: "glass-78zum5 glass-1a02dak glass-11twubx",
          children: [ict(Sr, {
            onClick: () => u(`#${e}`),
            size: "sm",
            variant: "secondary",
            children: ["#", e]
          }), LQ(Sr, {
            onClick: () => u("#issues-ui"),
            size: "sm",
            variant: "secondary",
            children: "#issues-ui"
          })]
        })]
      }), LQ(XjS, {
        onClear: A,
        onRetake: D,
        onWork: M,
        screenshot: h
      }), ict("label", {
        className: "glass-1cy8zhl glass-1ypdohk glass-78zum5 glass-ehausa",
        children: [LQ(_yt, {
          checked: y,
          onCheckedChange: w,
          size: "sm"
        }), ict("span", {
          className: "glass-78zum5 glass-dt5ytf glass-137clkk",
          children: [LQ($s, {
            size: "sm",
            weight: "medium",
            children: "Include Application Logs"
          }), LQ($s, {
            color: "tertiary",
            size: "xs",
            children: "Attaches recent files from the Cursor logs folder as a zip in Slack"
          })]
        })]
      })]
    }), ict(Ql.Footer, {
      rootStyle: yKn.footer,
      children: [E !== void 0 ? LQ("span", {
        className: "glass-ack27t glass-1jh5svw glass-1wm8ruf glass-spwq11",
        children: E
      }) : null, LQ(Sr, {
        onClick: () => O(!1),
        size: "sm",
        variant: "text",
        children: "Cancel"
      }), LQ(Sr, {
        disabled: g,
        kbs: QjS,
        onClick: H,
        size: "md",
        variant: "primary",
        children: "Submit"
      })]
    })]
  });
}
import { jsx as mba } from "./react-runtime/react/esm-jsx-runtime-production.js";
var nVS = 10001,
  qwm = 1e6,
  iVS = qwm + 1e4;
function rVS(e, t) {
  const n = e.activeContainer,
    i = n.ownerDocument.querySelector('[data-component="root"]');
  if (t && i instanceof HTMLElement) return {
    mountParent: n.ownerDocument.body,
    portalRoot: i,
    startZIndex: nVS
  };
  const r = n.ownerDocument.createElement("div");
  return r.style.setProperty(Vks.tooltip, String(iVS)), n.appendChild(r), {
    mountParent: n,
    portalRoot: r,
    startZIndex: qwm,
    ownedPortalRoot: r
  };
}
function sVS({
  portalRoot: e,
  startZIndex: t,
  ...n
}) {
  return mba(i8, {
    root: e,
    children: mba(E1n, {
      startZIndex: t,
      children: mba(tVS, {
        ...n
      })
    })
  });
}
function oVS(e, t, n, i, r) {
  return new Promise(s => {
    const {
        mountParent: o,
        portalRoot: a,
        startZIndex: c,
        ownedPortalRoot: l
      } = rVS(e, i),
      u = o.ownerDocument.createElement("div");
    u.style.width = "0", u.style.height = "0", u.style.pointerEvents = "none", o.appendChild(u);
    let h = !1,
      p;
    const g = v => {
      h || (h = !0, s(v), queueMicrotask(() => {
        p?.dispose(), u.remove(), l?.remove();
      }));
    };
    p = dZt(sVS, {
      defaultChannel: n,
      initialDraft: r,
      onClose: v => g({
        kind: "dismissed",
        draft: v
      }),
      onRetakeScreenshot: async () => {
        const v = await t.getScreenshot();
        if (v) return Wwm(v, "image/jpeg");
      },
      onSubmit: v => g({
        kind: "submitted",
        result: v
      }),
      portalRoot: a,
      startZIndex: c
    }, u);
  });
}
I();
var aVS = 3;
function gba(e, t = aVS) {
  if (t <= 0) return [];
  const n = [],
    i = new Set();
  for (let r = e.length - 1; r >= 0 && n.length < t; r--) {
    const s = e[r]?.requestId?.trim();
    !s || i.has(s) || (n.push(s), i.add(s));
  }
  return n.reverse();
}
function zwm(e, t) {
  return t.length === 0 ? e : `${e}

Recent composer request IDs:
${t.map(n => `- ${n}`).join(`
`)}`;
}