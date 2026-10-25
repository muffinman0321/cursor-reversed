var pqk = class {
    constructor(e, t = () => Date.now()) {
      this.metricsService = e, this.now = t, this.counts = new Map(), this.lastFlushMs = this.now();
    }
    record(e) {
      const t = dqk(e),
        n = this.counts.get(t);
      if (n) {
        n.count++;
        return;
      }
      this.counts.set(t, {
        tags: e,
        count: 1
      });
    }
    flush() {
      const e = this.now(),
        t = e - this.lastFlushMs;
      if (!(t <= 0)) {
        if (this.counts.size > 0) {
          for (const {
            tags: n,
            count: i
          } of this.counts.values()) this.metricsService.distribution({
            stat: cqk,
            value: i * 6e4 / t,
            tags: n
          });
          this.counts.clear();
        }
        this.lastFlushMs = e;
      }
    }
    clear() {
      this.counts.clear(), this.lastFlushMs = this.now();
    }
  },
  mqk = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.metricsService = n, this.requestTagsCache = new Map(), this.replyTagsCache = new Map(), this.kind = F0(e), this.role = hqk(t), this.requestsPerMinuteAggregator = new pqk(n, i), $Oa.add(this.requestsPerMinuteAggregator), this._register(new CI()).cancelAndSet(() => this.requestsPerMinuteAggregator.flush(), lqk);
    }
    onSendRequest(e, t, n) {
      this._onRequest(e, t, "outgoing", n);
    }
    onReceiveRequest(e, t, n) {
      this._onRequest(e, t, "incoming", n);
    }
    onReceiveReply(e) {
      this._onReply(e, "outgoing");
    }
    onSendReply(e) {
      this._onReply(e, "incoming");
    }
    _onRequest(e, t, n, i) {
      if (!HOa) return;
      const r = `${n}\0${i}\0${e}`;
      let s = this.requestTagsCache.get(r);
      s || (s = {
        ...this._baseTags(e, n),
        is_notify: String(i)
      }, this.requestTagsCache.size < k7m && this.requestTagsCache.set(r, Object.freeze(s))), this.requestsPerMinuteAggregator.record(s), this.metricsService.increment({
        stat: `${Dei}.requests`,
        tags: s
      }), this.metricsService.distribution({
        stat: `${Dei}.request_bytes`,
        value: t,
        tags: s
      });
    }
    _onReply(e, t) {
      if (!HOa) return;
      const {
          method: n,
          byteLength: i,
          ok: r,
          latencyMs: s
        } = e,
        o = `${t}\0${r}\0${n}`;
      let a = this.replyTagsCache.get(o);
      a || (a = {
        ...this._baseTags(n, t),
        status: r ? "ok" : "err"
      }, this.replyTagsCache.size < k7m && this.replyTagsCache.set(o, Object.freeze(a))), this.metricsService.distribution({
        stat: `${Dei}.response_bytes`,
        value: i,
        tags: a
      }), this.metricsService.distribution({
        stat: `${Dei}.latency_ms`,
        value: s,
        tags: a
      });
    }
    _baseTags(e, t) {
      return {
        method: uqk(e),
        kind: this.kind,
        role: this.role,
        direction: t,
        team: aqk(e)
      };
    }
    dispose() {
      $Oa.delete(this.requestsPerMinuteAggregator), this.requestsPerMinuteAggregator.clear(), super.dispose();
    }
  },
  Pei = class extends Ee {
    constructor(e) {
      super();
      const t = e.getFeatureGateProperty("exthost_rpc_metrics"),
        n = i => {
          w7m(i);
        };
      n(t.nonReactive()), this._register(t.event(n)), this._register({
        dispose: () => {
          w7m(!1);
        }
      });
    }
  };
Pei.ID = "workbench.contrib.rpcMetrics", Pei = re([C(0, zr)], Pei), ls(Pei.ID, Pei, ds.BlockRestore), I(), we(), Sn(), ms(), I(), Fo(), we(), hi(), eo(), k8();
var gqk = 1e3,
  C7m = 8192,
  WOa = 50,
  GOa = 50,
  fqk = 5,
  T7m = 32,
  cMr = Object.freeze({
    $type: "Redacted"
  }),
  E7m = /password|passwd|secret|credential|api[-_]?key|authorization|bearer|access[-_]?token|refresh[-_]?token|id[-_]?token|auth[-_]?token|connection[-_]?token|network[-_]?token|client[-_]?secret/i,
  vqk = /^(?:negotiate|bearer|basic|ntlm|digest|aws4-hmac-sha256) [A-Za-z0-9+/=._-]*[0-9+/=_-][A-Za-z0-9+/=._-]*$|^eyJ[A-Za-z0-9_-]{6,}\.eyJ[A-Za-z0-9_-]{6,}\./i,
  _qk = new Set(["MainThreadCursor.$getCursorAuthToken", "MainThreadCursor.$getPathEncryptionKey", "ExtHostCursor.$changeCursorAuthToken", "ExtHostCursor.$getIndexProviderGetPathEncryptionKey", "MainThreadSecretState.$getPassword", "MainThreadSecretState.$setPassword"]),
  jOa = new Set();
function I7m(e) {
  if (B9S(e), !e) for (const t of jOa) t.cancelActiveRequests();
}
function x7m(e) {
  return lMr(e, 0, new WeakSet());
}
function A7m(e) {
  return _qk.has(e);
}
var R7m = "workspace";
function bqk(e) {
  return e === "rendererToExtensionHost" ? "to" : "from";
}
function yqk(e) {
  const t = F0(e.kind);
  return e.role !== void 0 ? `${t}-${dL(e.role)}` : t;
}
function Sqk(e, t) {
  return e && e.replace(/[^A-Za-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 63) || t;
}
function kqk(e) {
  return (e.replace(/[^A-Za-z0-9.$_[\]-]+/g, "_").slice(0, 180) || "unknown").replace(/[[\]]/g, n => encodeURIComponent(n));
}
function M7m(e, t) {
  return `${e}:${t}`;
}
function VOa(e) {
  return e.length <= C7m ? e : {
    $type: "TruncatedString",
    length: e.length,
    preview: e.slice(0, C7m)
  };
}
function lMr(e, t, n) {
  if (e === null || typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "string") return vqk.test(e) ? cMr : VOa(e);
  if (typeof e > "u") return {
    $type: "undefined"
  };
  if (typeof e == "bigint") return {
    $type: "bigint",
    value: e.toString()
  };
  if (typeof e == "function") return {
    $type: "function",
    name: e.name || void 0
  };
  if (typeof e == "symbol") return {
    $type: "symbol",
    value: String(e)
  };
  if (e instanceof Ai) {
    const i = Array.from(e.buffer.slice(0, T7m));
    return {
      $type: "VSBuffer",
      byteLength: e.byteLength,
      previewHex: i.map(r => r.toString(16).padStart(2, "0")).join("")
    };
  }
  if (e instanceof Uint8Array) {
    const i = Array.from(e.slice(0, T7m));
    return {
      $type: e.constructor.name,
      byteLength: e.byteLength,
      previewHex: i.map(r => r.toString(16).padStart(2, "0")).join("")
    };
  }
  if (e instanceof Error) return {
    $type: "Error",
    name: e.name,
    message: VOa(e.message),
    stack: e.stack ? VOa(e.stack) : void 0
  };
  if (t >= fqk) return {
    $type: "MaxDepthExceeded"
  };
  if (typeof e != "object") return String(e);
  if (n.has(e)) return {
    $type: "CircularReference"
  };
  n.add(e);
  try {
    if (Array.isArray(e)) {
      const l = e.slice(0, WOa).map(u => lMr(u, t + 1, n));
      return e.length > WOa && l.push({
        $type: "ArrayTruncated",
        remaining: e.length - WOa
      }), l;
    }
    const i = typeof e.toJSON == "function" ? e.toJSON() : void 0;
    if (i !== void 0 && i !== e) return lMr(i, t + 1, n);
    const r = e,
      s = Object.entries(r),
      o = r.key ?? r.name,
      a = typeof o == "string" && E7m.test(o),
      c = {};
    for (const [l, u] of s.slice(0, GOa)) {
      const h = E7m.test(l) || a && l === "value";
      c[l] = h ? cMr : lMr(u, t + 1, n);
    }
    return s.length > GOa && (c.$truncatedProperties = s.length - GOa), c;
  } catch (i) {
    return {
      $type: "SanitizationError",
      message: i instanceof Error ? i.message : String(i)
    };
  } finally {
    n.delete(e);
  }
}
var wqk = class extends Ee {
    constructor(e, t, n = () => Date.now(), i = globalThis.fetch.bind(globalThis)) {
      super(), this.rpcDevtoolsService = t, this.now = n, this.fetchFn = i, this.disabledAfterFailure = !1, this.activeRequests = new Map(), this.kind = F0(e.kind), this.extHostName = n_o(e.kind, e.role, e.pid), this.extHostHostLabel = yqk(e);
      const r = Sqk(e.workbenchName, ""),
        s = r.length > 0;
      this.workbenchHostLabel = s ? r : R7m, this.workbenchName = s ? e.workbenchName : R7m, this.identityHeaders = Object.freeze({
        [OqS]: this.kind,
        [FqS]: this.extHostName,
        [BqS]: this.workbenchName
      }), jOa.add(this);
    }
    onWillSendRequest(e) {
      this.startRequest(e);
    }
    onDidReceiveRequest(e) {
      this.startRequest(e);
    }
    onDidReceiveReply(e) {
      this.completeRequest(e);
    }
    onWillSendReply(e) {
      this.completeRequest(e);
    }
    cancelActiveRequests() {
      for (const e of this.activeRequests.values()) this.sendCompletion(e.eventId, 499, {
        schemaVersion: 1,
        eventId: e.eventId,
        ok: !1,
        cancelled: !0,
        durationMs: this.now() - e.startedAt
      });
      this.activeRequests.clear();
    }
    dispose() {
      jOa.delete(this), this.cancelActiveRequests(), super.dispose();
    }
    startRequest(e) {
      if (!kGe() || this.disabledAfterFailure) return;
      if (e.isNotify) {
        const n = this.createAndFetchRequest(e);
        n && this.completeNotification(n);
        return;
      }
      if (this.activeRequests.size >= gqk) return;
      const t = this.createAndFetchRequest(e);
      t && this.activeRequests.set(M7m(e.direction, e.requestId), t);
    }
    createAndFetchRequest(e) {
      const t = zn().replace(/-/g, ""),
        n = this.now(),
        i = this.createUrl(e, t),
        r = A7m(e.fullMethodName),
        s = {
          schemaVersion: 1,
          eventId: t,
          kind: this.kind,
          extHost: this.extHostName,
          workbench: this.workbenchName,
          direction: e.direction,
          requestId: e.requestId,
          method: e.method,
          fullMethodName: e.fullMethodName,
          isNotify: e.isNotify,
          requestByteLength: e.byteLength,
          timestamp: e.timestamp,
          redacted: r,
          args: r ? cMr : x7m(e.args)
        },
        o = JSON.stringify(s);
      return this.fetchFn(i, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...this.identityHeaders
        },
        body: o
      }).then(a => {
        a.arrayBuffer().catch(() => {});
      }).catch(() => {
        this.disabledAfterFailure = !0, this.activeRequests.clear();
      }), {
        eventId: t,
        startedAt: n,
        request: e
      };
    }
    completeRequest(e) {
      if (!kGe() || this.disabledAfterFailure) return;
      const t = M7m(e.direction, e.requestId),
        n = this.activeRequests.get(t);
      if (!n) return;
      this.activeRequests.delete(t);
      const i = A7m(n.request.fullMethodName);
      this.sendCompletion(n.eventId, e.ok ? 200 : 500, {
        schemaVersion: 1,
        eventId: n.eventId,
        kind: this.kind,
        extHost: this.extHostName,
        workbench: this.workbenchName,
        direction: e.direction,
        requestId: e.requestId,
        method: e.method,
        fullMethodName: e.fullMethodName,
        ok: e.ok,
        durationMs: e.latencyMs,
        responseByteLength: e.byteLength,
        timestamp: e.timestamp,
        redacted: i,
        value: i ? cMr : x7m(e.value)
      });
    }
    completeNotification(e) {
      this.sendCompletion(e.eventId, 200, {
        schemaVersion: 1,
        eventId: e.eventId,
        kind: this.kind,
        extHost: this.extHostName,
        workbench: this.workbenchName,
        direction: e.request.direction,
        requestId: e.request.requestId,
        method: e.request.method,
        fullMethodName: e.request.fullMethodName,
        ok: !0,
        notification: !0,
        durationMs: this.now() - e.startedAt
      });
    }
    sendCompletion(e, t, n) {
      this.rpcDevtoolsService.completeRequest({
        id: e,
        statusCode: t,
        body: JSON.stringify(n),
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
          ...this.identityHeaders
        }
      }).catch(() => {
        this.disabledAfterFailure = !0, this.activeRequests.clear();
      });
    }
    rpcDevtoolsUrlHost(e) {
      return `${bqk(e)}.${this.workbenchHostLabel}.${this.extHostHostLabel}`;
    }
    createUrl(e, t) {
      const n = new URL(`${ft.cursorRpcDevtools}://${this.rpcDevtoolsUrlHost(e.direction)}/${kqk(e.method)}`);
      return n.searchParams.set("id", t), n.searchParams.set("requestId", String(e.requestId)), n.searchParams.set("notify", String(e.isNotify)), n.toString();
    }
  },
  Lei = class extends Ee {
    constructor(e) {
      super(), this.configurationService = e;
      const t = () => {
        I7m(SCm(this.configurationService));
      };
      t(), this._register(this.configurationService.onDidChangeConfiguration(n => {
        n.affectsConfiguration(rct) && t();
      })), this._register({
        dispose: () => {
          I7m(!1);
        }
      });
    }
  };
Lei.ID = "workbench.contrib.rpcNetworkDevtools", Lei = re([C(0, qt)], Lei), ls(Lei.ID, Lei, ds.BlockRestore), I(), Mn(), nt(), di(), Tp(), I(), nt();
var D7m = vn("rpcMetricsRecorderProvider"),
  Cqk = class {
    constructor(e, t) {
      this.metricsRecorder = e, this.devtoolsRecorder = t;
    }
    onSendRequest(e, t, n) {
      this.metricsRecorder.onSendRequest(e, t, n);
    }
    onReceiveReply(e) {
      this.metricsRecorder.onReceiveReply(e);
    }
    onReceiveRequest(e, t, n) {
      this.metricsRecorder.onReceiveRequest(e, t, n);
    }
    onSendReply(e) {
      this.metricsRecorder.onSendReply(e);
    }
    onWillSendRequest(e) {
      this.devtoolsRecorder.onWillSendRequest(e);
    }
    onDidReceiveReply(e) {
      this.devtoolsRecorder.onDidReceiveReply(e);
    }
    onDidReceiveRequest(e) {
      this.devtoolsRecorder.onDidReceiveRequest(e);
    }
    onWillSendReply(e) {
      this.devtoolsRecorder.onWillSendReply(e);
    }
    dispose() {
      this.metricsRecorder.dispose(), this.devtoolsRecorder.dispose();
    }
  },
  qOa = class {
    constructor(e, t) {
      this.metricsService = e, this.instantiationService = t;
    }
    create(e, t, n) {
      const i = new mqk(e, t, this.metricsService),
        r = this.getRpcDevtoolsService();
      if (!r) return i;
      const s = {
          kind: e,
          role: t,
          pid: n,
          workbenchName: this.getWorkbenchName()
        },
        o = new wqk(s, r);
      return new Cqk(i, o);
    }
    getRpcDevtoolsService() {
      try {
        return this.instantiationService.invokeFunction(e => e.get(kCm));
      } catch {
        return;
      }
    }
    getWorkbenchName() {
      try {
        return this.instantiationService.invokeFunction(t => t.get(ei).getWorkspace()).folders[0]?.name ?? void 0;
      } catch {
        return;
      }
    }
  };
qOa = re([C(0, yp), C(1, wt)], qOa), un(D7m, qOa, 1), UTe(), kbn(), Gnp(), yZ(), Rvo(), lse(), L9o(), srt(), bye(), I(), Sc(), Ct(), we(), h_o(), Mn(), Ohe();
function P7m(e, t) {
  return e.identity.generation === t.identity.generation && e.identity.source === t.identity.source && e.since === t.since;
}
function Tqk(e, t) {
  return P7m(e, t) && e.cause === t.cause && e.identity.channel === t.identity.channel;
}
var zOa = class extends Ee {
  constructor(e) {
    super(), this._history = [], this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(e.register(this));
  }
  get current() {
    return this._current;
  }
  get history() {
    return this._history;
  }
  metricTags() {
    const e = this._current;
    return e === void 0 || e.hostLost ? void 0 : Ims(e.serving.identity);
  }
  tags() {
    const e = this._current;
    return e === void 0 || e.hostLost ? void 0 : xms(e.serving.identity);
  }
  report(e, t, n) {
    this._reporter = e;
    const i = this._current;
    if (t === void 0) {
      i !== void 0 && !i.hostLost && this._set(void 0);
      return;
    }
    if (i !== void 0 && !i.hostLost && Tqk(i.serving, t) && i.sequence === n) return;
    const r = this._history[this._history.length - 1];
    r !== void 0 && P7m(r, t) ? this._history[this._history.length - 1] = t : (this._history.push(t), this._history.length > Csh && this._history.shift()), this._set({
      serving: t,
      sequence: n,
      hostLost: !1
    });
  }
  reporterGone(e) {
    if (e !== this._reporter) return;
    this._reporter = void 0;
    const t = this._current;
    t !== void 0 && !t.hostLost && this._set({
      ...t,
      hostLost: !0
    });
  }
  _set(e) {
    this._current = e, this._onDidChange.fire(e);
  }
};
zOa = re([C(0, mnt)], zOa);
var Eqk = class extends Ee {
  constructor() {
    super(...arguments), this._workspaces = this._register(new fo()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
  }
  get states() {
    const e = [];
    for (const t of this._workspaces.keys()) t.current !== void 0 && e.push(t.current);
    return e;
  }
  metricTags() {
    const e = [];
    for (const r of this._workspaces.keys()) {
      const s = r.metricTags();
      s !== void 0 && e.push(s);
    }
    const [t, ...n] = e;
    if (t === void 0) return;
    const i = r => n.every(s => s[r] === t[r]) ? t[r] : p_o;
    return {
      module_version: i("module_version"),
      module_channel: i("module_channel"),
      serving: i("serving")
    };
  }
  target() {
    const e = this.states.filter(s => !s.hostLost),
      [t, ...n] = e;
    if (t === void 0) return;
    const i = e.map(s => nJv(s.serving.identity.source, s.sequence)),
      r = t.serving.identity.generation;
    return {
      version: i.some(s => s === void 0) ? void 0 : Math.min(...i),
      generation: n.every(s => s.serving.identity.generation === r) ? r : void 0
    };
  }
  register(e) {
    return this._workspaces.set(e, e.onDidChange(() => this._onDidChange.fire())), en(() => {
      this._workspaces.has(e) && (this._workspaces.deleteAndDispose(e), this._onDidChange.fire());
    });
  }
};
un(mnt, Eqk, 1, 1), un(XLe, zOa, 1), dye(), bNe(), kZ(), Wir(), _qt(), FFo(), jYh(), Dar(), Hsr(), $1t(), wor(), IBn(), Wnt(), HXh(), I(), B1t(), we(), Qt(), Wi(), Mn(), nt(), di(), Tu(), UR();
var Iqk = vn("agentTranscriptService"),
  KOa = class extends Ee {
    constructor(e, t, n) {
      super(), this.workspaceContextService = e, this.pathService = t, this.fileService = n, this._isDisposed = !1;
    }
    async readPrimaryTranscript(e) {
      if (this._isDisposed) return;
      const t = this.workspaceContextService.getWorkspace(),
        n = await mH(t, this.pathService),
        i = tPh({
          conversationId: e,
          kind: "primary",
          exts: ["jsonl"],
          includeLegacy: !0
        });
      for (const r of i) {
        if (this._isDisposed) return;
        const s = r.split("/").filter(Boolean);
        if (s.length === 0) continue;
        const o = Ae.joinPath(n, ...s);
        try {
          return (await this.fileService.readFile(o)).value.toString();
        } catch {}
      }
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
  };
KOa = re([C(0, ei), C(1, ql), C(2, Mi)], KOa), un(Iqk, KOa, 0, 0), bqt(), ezt(), azt(), wz(), BFo(), M$e(), r7e(), g7e(), sE(), qar(), B0(), icr(), I(), Ct(), we(), nt(), Mn();
var L7m = Zu("liveWorkspaceMcpServiceRegistry"),
  xqk = class extends Ee {
    constructor() {
      super(...arguments), this.servicesByWorkspaceId = new Map(), this._onDidChangeRegisteredWorkspaceService = this._register(new be()), this.onDidChangeRegisteredWorkspaceService = this._onDidChangeRegisteredWorkspaceService.event;
    }
    get(e) {
      return this.servicesByWorkspaceId.get(e);
    }
    entries() {
      return Array.from(this.servicesByWorkspaceId.entries()).map(([e, t]) => ({
        workspaceId: e,
        mcpService: t
      }));
    }
    register(e, t) {
      return this.servicesByWorkspaceId.set(e, t), this._onDidChangeRegisteredWorkspaceService.fire({
        workspaceId: e,
        mcpService: t,
        type: "added"
      }), en(() => {
        this.servicesByWorkspaceId.get(e) === t && (this.servicesByWorkspaceId.delete(e), this._onDidChangeRegisteredWorkspaceService.fire({
          workspaceId: e,
          mcpService: t,
          type: "removed"
        }));
      });
    }
  };
un(L7m, xqk, 1, 1), f4n(), ktr(), b$e(), rEe(), sZh(), sz(), FNe(), qUn(), fz(), I1(), vB(), I(), nt(), Na(), we(), Mn(), vB(), O0(), DA(), qp(), Vw(), rl(), ti();
var N7m = vn("modelMigrationService"),
  YOa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.reactiveStorageService = e, this.aiSettingsService = t, this.aiServerConfigService = n, this.composerModesService = i, this.modelConfigService = r, this.composerDataService = s, this.aiServerConfigService.onDidRefreshServerConfig(() => {
        this.processMigrations(this.aiServerConfigService.cachedServerConfig.modelMigrations);
      });
    }
    async processMigrations(e) {
      if (!e || e.length === 0) return;
      let t = this.getCompletedMigrationIds();
      const n = new Set(e.map(r => r.id)),
        i = t.filter(r => n.has(r));
      i.length !== t.length && (this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "completedModelMigrations", i), t = i);
      for (const r of e) {
        if (t.includes(r.id)) continue;
        let s = !1;
        this.shouldApplyGlobalMigration(r) && (await this.applyGlobalMigration(r), s = !0), r.previousModel && r.modelSetting === "composer" && r.migrateOldComposersAndCurrentComposer === !0 && this.migrateIndividualComposers(r) && (s = !0), s && r.targetModel && this.aiSettingsService.enableModel(r.targetModel), r.removePreviousModel && this.aiSettingsService.removeModel(r.previousModel ?? ""), this.markMigrationCompleted(r.id);
      }
    }
    migrateIndividualComposers(e) {
      const t = yr(() => {
        const i = this.composerDataService.allComposersData.allComposers;
        return Array.isArray(i) ? i.map(r => r.composerId) : [];
      });
      let n = !1;
      for (const i of t) {
        const r = this.composerDataService.getHandleIfLoaded(i);
        if (!r) continue;
        const s = this.composerDataService.getComposerData(r);
        s?.modelConfig && s.modelConfig.modelName === e.previousModel && (this.composerDataService.updateComposerData(r, {
          modelConfig: {
            modelName: e.targetModel,
            maxMode: e.maxMode !== void 0 ? e.maxMode : s.modelConfig.maxMode
          }
        }), n = !0);
      }
      return n;
    }
    shouldApplyGlobalMigration(e) {
      const t = e.modelSetting;
      return XJd(t) ? e.previousModel ? this.modelConfigService.getStoredModelConfig(t).modelName === e.previousModel : !0 : !1;
    }
    async applyGlobalMigration(e) {
      const t = e.modelSetting,
        n = e.targetModel;
      XJd(t) && (n.length > 0 && this.modelConfigService.setModelConfig(t, {
        modelName: n
      }), e.maxMode === !0 ? this.modelConfigService.setModelConfig(t, {
        modelName: n,
        maxMode: !0
      }) : e.maxMode === !1 && this.modelConfigService.setModelConfig(t, {
        modelName: n,
        maxMode: !1
      }));
    }
    markMigrationCompleted(e) {
      const t = this.getCompletedMigrationIds();
      t.includes(e) || this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "completedModelMigrations", [...t, e]);
    }
    getCompletedMigrationIds() {
      return this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.completedModelMigrations || [];
    }
  };
YOa = re([C(0, Co), C(1, oP), C(2, KS), C(3, PC), C(4, Jy), C(5, Qs)], YOa), un(N7m, YOa, 1), I(), I(), gn(), Ov(), Ct(), fm(), we(), I(), ii(), Ct(), we();
var Aqk = class {
    constructor() {
      this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._onDidChangePending = new be(), this.onDidChangePending = this._onDidChangePending.event, this._onDidChangeConnectionState = new be(), this.onDidChangeConnectionState = this._onDidChangeConnectionState.event, this._onDidChangeDisplayName = new be(), this.onDidChangeDisplayName = this._onDidChangeDisplayName.event, this._onDidChangeKeyRefused = new be(), this.onDidChangeKeyRefused = this._onDidChangeKeyRefused.event, this._enrolled = !1, this._pending = !1, this._connectionState = "disconnected", this._displayName = "", this._keyRefused = !1;
    }
    get enrolled() {
      return this._enrolled;
    }
    get keyRefused() {
      return this._keyRefused;
    }
    setKeyRefused(e) {
      this._keyRefused !== e && (this._keyRefused = e, this._onDidChangeKeyRefused.fire(e));
    }
    get displayName() {
      return this._displayName;
    }
    setDisplayName(e) {
      this._displayName !== e && (this._displayName = e, this._onDidChangeDisplayName.fire(e));
    }
    get pending() {
      return this._pending;
    }
    get connectionState() {
      return this._connectionState;
    }
    setConnectionState(e) {
      this._connectionState !== e && (this._connectionState = e, this._onDidChangeConnectionState.fire(e));
    }
    set(e) {
      this._enrolled !== e && (this._enrolled = e, this._onDidChange.fire(e));
    }
    setRequestHandler(e) {
      return this._requestHandler = e, en(() => {
        this._requestHandler === e && (this._requestHandler = void 0);
      });
    }
    async requestEnabled(e, t = "user") {
      const n = this._requestHandler;
      if (n === void 0) return !1;
      if (this._pending) return this._enrolled;
      this._setPending(!0);
      try {
        return await n(e, t);
      } catch (i) {
        return Vr(i), this._enrolled;
      } finally {
        this._setPending(!1);
      }
    }
    _setPending(e) {
      this._pending = e, this._onDidChangePending.fire(e);
    }
  },
  Gje = new Aqk();
Mn(), nt(), Xn(), lT(), wo(), I1();
var Nei = 1e4,
  Rqk = 5e3,
  Mqk = 3,
  Dqk = 3e3,
  Pqk = Zu("remoteControlV2SettingsService");
function Lqk(e) {
  return Wo.from(e).code === ps.NotFound;
}
function uMr(e) {
  return e?.available === !0;
}
var XOa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.auth = t, this.logService = i, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._state = {
      status: "loading",
      pending: !1
    }, this._session = new AbortController(), this._requested = !1, this._failedReadRetries = 0, this._failedSaveReread = this._register(new on()), this._failedReadRetry = this._register(new on()), this._policyChangedWhilePending = !1, this._client = this._register(e.createInstance(fb, {
      service: R7p
    }));
    const r = () => this._resetScope();
    this.auth.addLoginChangedListener(r), this._register(en(() => this.auth.removeLoginChangedListener(r))), this._register(this.auth.onDidChangeTeamIds(r)), this._register(this.auth.onDidChangeActiveTeamId(r));
    const s = n.getCached().remoteControlV2Policy;
    uMr(s) && (this._acknowledgePolicy(s), this._state = {
      ...this._state,
      policy: s
    }), this._register(n.onDidChange(o => {
      if (this._requested) {
        const a = o.remoteControlV2Policy;
        uMr(a) && (this._acknowledgePolicy(a), this._state.pending && (this._policyAppliedWhilePending = a), this._setState({
          ...this._state,
          policy: a
        })), this._policyChangedWhilePending = this._state.pending, this.refresh();
      }
    })), this._register(en(() => {
      this._session.abort(), this._invalidateRead();
    }));
  }
  getState() {
    return this._state;
  }
  async ensureLoaded() {
    if (this._requested = !0, this._readPromise !== void 0) return this._readPromise;
    this._state.status === "ready" && this._state.stale !== !0 || (await this.refresh());
  }
  async refresh() {
    if (this._requested = !0, this._failedSaveReread.clear(), this._failedReadRetry.clear(), this._session.signal.aborted || this._state.pending) return;
    this._invalidateRead();
    const e = this._scope();
    if (e.authId === void 0) {
      this._setState({
        status: "unavailable",
        pending: !1
      });
      return;
    }
    const t = new AbortController();
    this._readAbort = t, this._state.status !== "ready" && this._setState({
      ...this._state,
      status: "loading",
      error: void 0
    }), this._readPromise = this._fetch(e, t), await this._readPromise;
  }
  async setAutomaticRegistrationEnabled(e) {
    await this._write({
      automaticRegistrationEnabled: e
    });
  }
  getAutomaticEnrollmentAllowed(e, t) {
    const {
      status: n,
      pending: i,
      error: r,
      settings: s,
      policy: o
    } = this._state;
    return n === "ready" && !i && r === void 0 && this._acknowledged !== void 0 && this._isCurrent(this._acknowledged.scope) && e && t && o?.available === !0 && o.enabled === !0 && o.automaticRegistrationEnabled === !0 && o.automaticRegistrationReleased === !0 && s?.automaticRegistrationEnabled === !0;
  }
  async revokeAllSharedTargets() {
    const e = this._scope();
    if (e.authId === void 0) return 0;
    let t = (await this._revokeThisComputer(e)) ? 1 : 0;
    this._requireCurrent(e);
    const n = [];
    let i = "";
    do {
      const r = await Dhe(async s => {
        const o = await this._client.get();
        return s.throwIfAborted(), o.listSharedTargets({
          pageToken: i
        }, {
          signal: s
        });
      }, {
        signal: e.session.signal,
        timeoutMs: Nei
      });
      this._requireCurrent(e);
      for (const s of r.targets) try {
        await Dhe(async o => {
          const a = await this._client.get();
          return o.throwIfAborted(), a.revokeSharedTarget({
            targetId: s.targetId,
            expectedEnrollmentGeneration: s.enrollmentGeneration
          }, {
            signal: o
          });
        }, {
          signal: e.session.signal,
          timeoutMs: Nei
        }), t += 1;
      } catch (o) {
        if (Lqk(o)) {
          t += 1;
          continue;
        }
        n.push(o);
      }
      i = r.nextPageToken;
    } while (i !== "");
    if (this._requireCurrent(e), (await this._revokeThisComputer(e)) && (t += 1), n.length > 0) throw this.logService.warn(`[RemoteControlV2Settings] ${n.length} computer(s) could not be unregistered`), n[0];
    return t;
  }
  async _revokeThisComputer(e) {
    return !Gje.enrolled && !Gje.pending ? !1 : Dhe(async t => (Gje.pending && (await new Promise((n, i) => {
      const r = Gje.onDidChangePending(o => {
          o || (r.dispose(), t.removeEventListener("abort", s), n());
        }),
        s = () => {
          r.dispose(), i(t.reason);
        };
      t.addEventListener("abort", s, {
        once: !0
      });
    })), t.throwIfAborted(), !this._isCurrent(e) || !Gje.enrolled ? !1 : (await Gje.requestEnabled(!1), !Gje.enrolled)), {
      signal: e.session.signal,
      timeoutMs: Nei
    });
  }
  _requireCurrent(e) {
    if (!this._isCurrent(e)) throw new Error("Remote Control account changed while unregistering computers");
  }
  async _fetch(e, t) {
    try {
      const n = await Dhe(async i => {
        const r = await this._client.get();
        return i.throwIfAborted(), r.getRemoteControlV2UserSettings({}, {
          signal: i
        });
      }, {
        signal: AbortSignal.any([e.session.signal, t.signal]),
        timeoutMs: Nei
      });
      if (!this._isCurrent(e) || t.signal.aborted) return;
      this._publish(e, n, this._state.settings);
    } catch {
      if (this._isCurrent(e) && !t.signal.aborted && (this.logService.warn("[RemoteControlV2Settings] Failed to read user settings"), this._setState(this._state.status === "ready" ? {
        ...this._state,
        stale: !0
      } : {
        status: "unavailable",
        settings: this._state.settings,
        policy: this._state.policy,
        pending: !1,
        error: "Could not load Remote Control settings"
      }), (this._state.status !== "ready" || !uMr(this._state.policy)) && this._failedReadRetries < Mqk)) {
        const i = Rqk * 2 ** this._failedReadRetries;
        this._failedReadRetries += 1, this._failedReadRetry.value = nl(() => void this.refresh(), i);
      }
    } finally {
      this._readAbort === t && (this._readPromise = void 0);
    }
  }
  _publish(e, t, n) {
    const {
        settings: i,
        policy: r
      } = t,
      s = i?.automaticRegistrationEnabled !== void 0;
    if (s && uMr(r)) {
      const o = {
        status: "ready",
        settings: i,
        policy: r,
        pending: !1
      };
      this._acknowledged = {
        scope: e,
        snapshot: o
      }, this._failedReadRetries = 0, this._setState(o);
      return;
    }
    this._setState(this._state.status === "ready" ? {
      ...this._state,
      settings: n,
      pending: !1,
      stale: !0
    } : {
      status: "unavailable",
      settings: s ? i : n,
      policy: this._state.policy,
      pending: !1
    });
  }
  _acknowledgePolicy(e) {
    this._acknowledged = this._acknowledged !== void 0 ? {
      ...this._acknowledged,
      snapshot: {
        ...this._acknowledged.snapshot,
        policy: e
      }
    } : {
      scope: this._scope(),
      snapshot: {
        status: "loading",
        pending: !1,
        policy: e
      }
    };
  }
  async _write(e) {
    const t = this._state,
      n = this._scope();
    if (!(!(n.authId !== void 0 && !t.pending && t.policy?.available === !0 && t.policy.enabled === !0 && t.policy.automaticRegistrationEnabled === !0) || !this._isCurrent(n))) {
      this._invalidateRead(), this._failedSaveReread.clear(), this._setState({
        ...t,
        settings: {
          ...t.settings,
          ...e
        },
        pending: !0,
        error: void 0
      });
      try {
        const r = await Dhe(async o => {
          const a = await this._client.get();
          return o.throwIfAborted(), a.updateRemoteControlV2UserSettings({
            settings: e
          }, {
            signal: o
          });
        }, {
          signal: n.session.signal,
          timeoutMs: Nei
        });
        if (!this._isCurrent(n)) return;
        const s = this._policyAppliedWhilePending;
        this._publish(n, s === void 0 ? r : {
          ...r,
          policy: s
        }, t.settings);
      } catch {
        this._isCurrent(n) && (this.logService.warn("[RemoteControlV2Settings] Failed to save user settings"), this._setState({
          ...this._state,
          settings: t.settings,
          status: t.status,
          pending: !1,
          error: "Could not save Remote Control settings",
          stale: !0
        }), this._failedSaveReread.value = nl(() => void this.refresh(), Dqk));
      }
      this._policyAppliedWhilePending = void 0, this._policyChangedWhilePending && this._isCurrent(n) && (this._policyChangedWhilePending = !1, this.refresh());
    }
  }
  _scope() {
    return {
      session: this._session,
      authId: this.auth.getCurrentAuthId(),
      teamId: this.auth.getTeamId()
    };
  }
  _isCurrent(e) {
    return !e.session.signal.aborted && e.session === this._session && e.authId === this.auth.getCurrentAuthId() && e.teamId === this.auth.getTeamId();
  }
  _resetScope() {
    const e = this.auth.getCurrentAuthId(),
      t = e !== void 0 && this._acknowledged?.scope.authId === e ? this._acknowledged : void 0,
      n = t !== void 0 && t.scope.teamId !== this.auth.getTeamId();
    if (this._session.abort(), this._session = new AbortController(), this._invalidateRead(), this._failedReadRetries = 0, this._failedReadRetry.clear(), this._policyAppliedWhilePending = void 0, t !== void 0) {
      const i = n ? {
        ...t.snapshot,
        policy: void 0,
        stale: !0
      } : {
        ...t.snapshot,
        stale: !0
      };
      this._acknowledged = {
        scope: this._scope(),
        snapshot: i
      }, this._setState(i);
    } else this._acknowledged = void 0, this._setState({
      status: "loading",
      pending: !1
    });
    this._requested && this.refresh();
  }
  _invalidateRead() {
    this._readAbort?.abort(), this._readAbort = void 0, this._readPromise = void 0;
  }
  _setState(e) {
    this._state = e, this._onDidChange.fire(e);
  }
};
XOa = re([C(0, wt), C(1, Xs), C(2, kw), C(3, Gn)], XOa), un(Pqk, XOa, 1, 1), M8(), H2(), F9n(), dEe(), c0t(), trt(), Wit(), _5o(), vR(), uBS(), un(_BS, Vba, 1), un(c4, Yba, 1), un(gCm, jba, 1), un(rqt, N0r, 1), un(b_r, uSe, 1), un(Mv, a5S, 1), un(fu, Xrl, 1), un(ZC, Dba, 0), un(Ape, Xne, 0), un(e5t, Pba, 1), un(tT, JVS, 1), un(Tn, Fba, 1), un(Fv, Bba, 1), un(bJt, Uba, 1), un(zs, Gba, 1), un(Co, qSe, 1, 1), I(), ut(), OW(), I(), e_(), Jt(), yee(), gS(), BU(), Ff(), Nbe(), ro(), br(), gn(), xo(), GS(), ii(), Ct(), we(), Sx(), qn(), Mft(), e0e(), $ft(), I(), gn(), we(), QT();