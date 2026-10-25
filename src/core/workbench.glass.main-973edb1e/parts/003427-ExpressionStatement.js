yQe.MAX_PROMPT_LENGTH = 1e3, yQe.MAX_PROMPT_HISTORY_SIZE = 10, yQe = Ae([F(0, mr), F(1, _c), F(2, kr), F(3, ts), F(4, zT), F(5, LE), F(6, Om), F(7, ZKt), F(8, PIt), F(9, yi), F(10, ia), F(11, zh), F(12, _n), F(13, SR), F(14, fb), F(15, no), F(16, v2i), F(17, qh), F(18, Iw), F(19, Zr), F(20, jOn), F(21, OEb), F(22, AV), F(23, Tlt), F(24, gA), F(25, tg), F(26, ob), F(27, cs), F(28, Pr), F(29, AO)], yQe), Cn(Ql, yQe, 1), E(), Ve(), Ns(), Kg(), Un(), kt(), wu(), er(), zv(), sa(), jc(), NA(), Rs(), bs(), bd();
var wJE = 5 * 6e4,
  CJE = 30 * 6e4,
  TJE = 30 * 6e4,
  EJE = 45 * 6e4,
  IJE = 120 * 6e4,
  xJE = 180 * 6e4,
  RWc = "model-nudge.startup-trigger-session",
  jEb = gl("modelCatalogRefreshService"),
  KVi = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.aiService = t, this.aiSettingsService = e, this.cursorAuthenticationService = n, this.experimentService = i, this.hostService = r, this.storageService = s, this._defaultModelsLock = new eis(), this._apiKeyModelsLock = new eis(), this._defaultModelsBundleFreshUntil = 0, this._startupOpportunityPending = !0, this._ownsStartupOpportunity = !1, this._startupOpportunityRetriesRemaining = 1;
      const o = this._getTimerContext(),
        a = this._getPollerTestingOptions();
      this._defaultModelsPoller = this._register(new pX(() => this._pollDefaultModels(), {
        focusedIntervalMs: wJE,
        unfocusedIntervalMs: TJE,
        maxIntervalMs: EJE,
        focus: this.hostService,
        context: o,
        _testing: a
      })), this._apiKeyModelsPoller = this._register(new pX(() => this._pollApiKeyModels(), {
        focusedIntervalMs: CJE,
        unfocusedIntervalMs: IJE,
        maxIntervalMs: xJE,
        focus: this.hostService,
        context: o,
        _testing: a
      }));
      const l = u => {
        this._invalidateDefaultModelsBundleCache(), u && (this.aiSettingsService.refreshAPIKeyModels(), this._refreshDefaultModelsBundle());
      };
      this.cursorAuthenticationService.addLoginChangedListener(l), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(l)));
      const c = () => {
        this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._refreshDefaultModelsBundle();
      };
      this.cursorAuthenticationService.addSubscriptionChangedListener(c), this._register(On(() => this.cursorAuthenticationService.removeSubscriptionChangedListener(c))), this._register(this.aiSettingsService.onDidChangeUseOpenAIKey(u => {
        this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._defaultModelsLock.withSemaphore(() => this._refreshDefaultModelsBundle()), u && this._apiKeyModelsLock.withSemaphore(() => this.aiSettingsService.refreshAPIKeyModels());
      })), this._register(this.experimentService.onDidChangeGates(u => {
        u.changedGates || (this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._defaultModelsLock.withSemaphore(() => this._refreshDefaultModelsBundle()));
      })), this._defaultModelsPoller.start(), this._apiKeyModelsPoller.start();
    }
    _getTimerContext() {
      return Ut;
    }
    _getPollerTestingOptions() {}
    async _pollDefaultModels() {
      await this._defaultModelsLock.withSemaphore(async () => {
        if (this._startupOpportunityPending && !this._ownsStartupOpportunity) try {
          this._ownsStartupOpportunity = await this._claimStartupOpportunity();
        } catch {
          this._startupOpportunityPending = !1;
        }
        if (!this.cursorAuthenticationService.isAuthenticated()) {
          this._startupOpportunityPending = !1;
          return;
        }
        const t = this._startupOpportunityPending && this._ownsStartupOpportunity ? "cold-start" : "unspecified";
        try {
          await this._refreshDefaultModelsBundle(t);
        } catch (n) {
          throw this._startupOpportunityPending = !1, n;
        }
        const e = t === "cold-start" && Lh(this.storageService, "initialModelState") === "pending" && this._startupOpportunityRetriesRemaining > 0;
        this._startupOpportunityPending = e, e && this._startupOpportunityRetriesRemaining--;
      });
    }
    async _claimStartupOpportunity() {
      const t = this.storageService.get(kea, -1);
      if (!t) return !1;
      const e = await this.storageService.cursorDiskKVGet(RWc);
      return e === t ? !1 : e === void 0 ? this.storageService.cursorDiskKVSetIfAbsent(RWc, t) : this.storageService.cursorDiskKVReplaceIfEquals(RWc, e, t);
    }
    async _pollApiKeyModels() {
      await this._apiKeyModelsLock.withSemaphore(() => this.aiSettingsService.refreshAPIKeyModels());
    }
    _invalidateDefaultModelsBundleCache() {
      this._defaultModelsBundleFreshUntil = 0, this._defaultModelsBundleInFlight && (this._detachedDefaultModelsRefresh = this._defaultModelsBundleInFlight, this._defaultModelsBundleInFlight = void 0);
    }
    async _refreshDefaultModelsBundle(t = "unspecified") {
      if (!this.cursorAuthenticationService.isAuthenticated() || t === "unspecified" && Date.now() < this._defaultModelsBundleFreshUntil) return;
      const e = this._defaultModelsBundleInFlight;
      if (e) return t === "cold-start" ? e.then(() => this._refreshDefaultModelsBundle(t), () => this._refreshDefaultModelsBundle(t)) : e;
      const n = this._detachedDefaultModelsRefresh;
      this._detachedDefaultModelsRefresh = void 0;
      const i = (n ? n.catch(() => {}) : Promise.resolve()).then(async () => {
        if (t === "cold-start") {
          await this.aiService.refreshDefaultModels(), await this.aiService.performDefaultModelRequest(t);
          return;
        }
        await Promise.all([this.aiService.refreshDefaultModels(), this.aiService.performDefaultModelRequest(t)]);
      }).then(() => {
        this._defaultModelsBundleInFlight === i && (this._defaultModelsBundleFreshUntil = Date.now() + KVi.DEFAULT_MODELS_BUNDLE_CACHE_TTL_MS);
      }).finally(() => {
        this._defaultModelsBundleInFlight === i && (this._defaultModelsBundleInFlight = void 0);
      });
      return this._defaultModelsBundleInFlight = i, i;
    }
  };
KVi.DEFAULT_MODELS_BUNDLE_CACHE_TTL_MS = 3e3, KVi = Ae([F(0, Ql), F(1, LE), F(2, ts), F(3, Pr), F(4, Ec), F(5, yi)], KVi), Cn(jEb, KVi, 0, 1);
var YVi = class {
  constructor(t) {}
};
YVi.ID = "workbench.contrib.modelCatalogRefreshServiceStartup", YVi = Ae([F(0, jEb)], YVi), Wo(YVi.ID, YVi, Ho.AfterRestored), E(), Cze(), Ve(), Un(), kt(), Tps(), cC(), Wde();
var PWc = class extends at {
  constructor(t, e) {
    super(), this.instantiationService = t, this.clientNumericMetricsService = e, this.aiServerBackendClient = this.instantiationService.createInstance(gb, {
      service: C4e
    }), this.clientNumericMetricsService.setAIClientService(this);
  }
  aiClient() {
    return this.aiServerBackendClient.get();
  }
  forceRefreshAiClient() {
    this.aiServerBackendClient.createServer();
  }
};
PWc = Ae([F(0, _n), F(1, SY)], PWc), Cn(v2i, PWc, 1), E(), Un(), Ve(), CV(), $o(), Js(), Jve(), fo(), Gpe(), Pm(), wr(), A0(), jlt(), kt();
var AJE = 1e4,
  MWc = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.historyService = t, this.workspaceContextService = e, this.editorService = n, this.outlineModelService = i, this.repositoryService = r, this.textModelService = s, this.instantiationService = o, this.embeddingsCache = {}, this.embeddingsTimer = {}, this.lastLookedUpEmbeddings = [], this.lastSeenCmdKQueryHistoryInAllContextSessions = [], this.timeOfLastTerminalCommand = 0, this.timeOfLastUserChatMessage = 0;
    }
    async computeEmbeddingsChunks(t, e, n) {}
    clearEmbeddingsCache() {
      this.lastLookedUpEmbeddings = this.lastLookedUpEmbeddings.slice(-20);
      const t = new Set(this.lastLookedUpEmbeddings);
      for (const e in this.embeddingsCache) t.has(e) || delete this.embeddingsCache[e];
    }
    async getEmbeddingsFromCache(t) {
      return [];
    }
    getActiveEditorDetails() {
      const t = this.editorService.activeEditorPane?.getControl();
      if (!Z1(t)) return;
      const e = t.getModel();
      if (e === null) return;
      const n = t.getPosition(),
        i = t.getSelection();
      return {
        model: e,
        position: n,
        selection: i
      };
    }
    async getAllOpenTabs({
      fileSizeLimit: t
    }) {
      const e = [];
      for (const n of this.editorService.editors) try {
        const i = n.resource;
        if (i) {
          let r;
          try {
            r = await this.textModelService.createModelReference(i, !0);
            const s = r.object.textEditorModel.getValue();
            s.length <= t && e.push({
              uri: i,
              contents: s
            });
          } finally {
            r?.dispose();
          }
        }
      } catch (i) {
        console.error(i);
      }
      return e;
    }
    async getVisibleTabs() {
      const t = [];
      for (const e of this.editorService.visibleEditorPanes) {
        const n = e.getControl();
        if (!n || !Z1(n)) continue;
        const i = n,
          s = e.input.resource,
          o = await this.processEditorForVisibleTabs(i, s);
        o && t.push(o);
      }
      return t;
    }
    async processEditorForVisibleTabs(t, e) {
      const i = t.getVisibleRanges().map(s => ({
        startLineNumber: s.startLineNumber,
        endLineNumber: s.endLineNumber
      }));
      let r;
      try {
        r = await this.textModelService.createModelReference(e, !0);
        const s = r.object.textEditorModel.getValue();
        let o = [],
          a = 1;
        for (const {
          startLineNumber: l,
          endLineNumber: c
        } of i) {
          a < l && (a = l);
          const u = s.split(`
`).slice(l - 1, c);
          o = o.concat(u.map(d => ({
            line: d,
            lineNumber: a++
          })));
        }
        if (o.join(`
`).trim().length > 0) return {
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(e),
          totalNumberOfLinesInFile: s.split(`
`).length,
          lines: o
        };
      } finally {
        r?.dispose();
      }
    }
    async getRecentChunks(t = 50) {
      const e = this.historyService.getRecentLocations(t),
        n = this.expandChunks(e, 50),
        i = this.workspaceContextService.getWorkspace();
      let r;
      i.folders.length > 0 && (r = i.folders[0].uri);
      const s = this.groupByFile(n),
        o = await this.mergeOverlappingRanges(s, r);
      return o.sort((a, l) => l.score - a.score), o.map(({
        score: a,
        ...l
      }) => l);
    }
    expandChunks(t, e = 7) {
      return t.map(n => n.location.startLineNumber === n.location.endLineNumber ? {
        ...n,
        location: new zt(Math.max(n.location.startLineNumber - e, 1), 1, n.location.endLineNumber + e, 1)
      } : n);
    }
    groupByFile(t) {
      const e = new Map();
      for (const [n, i] of t.entries()) {
        const r = i.uri;
        e.has(r) || e.set(r, []), e.get(r)?.push({
          ...i,
          score: t.length - n,
          numMerges: 1
        });
      }
      return e;
    }
    async mergeOverlappingRanges(t, e) {
      const n = [];
      for (const [i, r] of t.entries()) {
        const s = this.mergeRanges(r);
        let o;
        try {
          o = await this.textModelService.createModelReference(i, !0), await Promise.race([o.object.resolve(), new Promise(a => setTimeout(a, 3e3))]);
          for (const a of s) {
            if (o.object.textEditorModel.getValueLengthInRange(a.location) > AJE) continue;
            const c = o.object.textEditorModel.getValueInRange(a.location);
            let u = i.fsPath;
            e && (u = this.workspaceContextService.asRelativePath(i)), n.push({
              relativeWorkspacePath: u,
              contents: c,
              score: a.score,
              range: a.location
            });
          }
        } finally {
          o?.dispose();
        }
      }
      return n;
    }
    mergeRanges(t) {
      const e = [];
      let [n, ...i] = t;
      for (const r of i) zt.areIntersecting(n.location, r.location) ? (n.location = zt.plusRange(n.location, r.location), n.score = (n.score * n.numMerges + r.score) / (n.numMerges + 1), n.numMerges += 1) : (e.push(n), n = r);
      return e.push(n), e;
    }
    async getImports() {
      const t = this.getActiveEditorDetails();
      if (t === void 0) return [];
      const {
          model: e
        } = t,
        n = new Al(),
        s = (await this.outlineModelService.getOrCreate(e, n.token)).getTopLevelSymbols();
      return [];
    }
    async getApproximateRangeOfImports(t, e) {
      let n;
      try {
        n = await this.textModelService.createModelReference(t, !0);
        const i = n.object.textEditorModel,
          o = (await this.outlineModelService.getOrCreate(i, e)).getTopLevelSymbols().reduce((a, l) => Math.min(a, l.range.startLineNumber), Number.MAX_VALUE);
        return new zt(1, 1, o, 1e3);
      } finally {
        n?.dispose();
      }
    }
    async getTypes() {
      return [];
    }
    async getNonEmbeddingChunks(t, e) {
      try {
        const n = await this.getRecentChunks();
        return e !== void 0 ? n.slice(0, e) : n.slice(0, 5);
      } catch (n) {
        return console.error(n), [];
      }
    }
    async getFilteredRecentChunks(t) {
      const e = this.historyService.getRecentLocations(50),
        n = this.expandChunks(e),
        i = this.getActiveEditorUri(),
        r = n.filter(d => d.uri.toString() !== i?.toString()),
        s = this.workspaceContextService.getWorkspace();
      let o;
      s.folders.length > 0 && (o = s.folders[0].uri);
      const a = this.groupByFile(r),
        l = await this.mergeOverlappingRanges(a, o);
      return l.sort((d, h) => h.score - d.score), l.map(({
        score: d,
        ...h
      }) => h).slice(0, t);
    }
    getActiveEditorUri() {
      return this.editorService.activeEditor?.resource;
    }
    addCmdKToQueryHistory(t, e) {
      this.lastSeenCmdKQueryHistoryInAllContextSessions.push({
        query: {
          query: t
        },
        relativeWorkspacePath: e,
        timestampDouble: Date.now(),
        cmdkWasAccepted: void 0
      });
    }
    getCmdKQueryHistoryInAllContextSessions() {
      return this.lastSeenCmdKQueryHistoryInAllContextSessions;
    }
    markNowAsLastChatMessage() {
      this.timeOfLastUserChatMessage = Date.now();
    }
    markNowAsLastTerminalCommand() {
      this.timeOfLastTerminalCommand = Date.now();
    }
    getTimeOfLastChatMessage() {
      return this.timeOfLastUserChatMessage;
    }
    getTimeOfLastTerminalCommand() {
      return this.timeOfLastTerminalCommand;
    }
  };
MWc = Ae([F(0, hI), F(1, kr), F(2, mr), F(3, P0e), F(4, bie), F(5, zh), F(6, _n)], MWc), Cn(fVe, MWc, 1), LJt(), E(), Xn(), bi(), Ve(), qt(), mp(), Un(), er(), jm(), ao(), ul(), oS(), gv();
var SQe = class extends at {
  constructor(t, e, n, i) {
    if (super(), this._storageService = t, this._agentRepositoryService = e, this._workbenchEnvironmentService = n, this._structuredLogService = i, this._pendingValidationDisposables = this._register(new Pt()), this._onDidChangeActiveAgentId = this._register(new Ze()), this.onDidChangeActiveAgentId = this._onDidChangeActiveAgentId.event, this._onDidClearUnavailableActiveAgent = this._register(new Ze()), this.onDidClearUnavailableActiveAgent = this._onDidClearUnavailableActiveAgent.event, !this._workbenchEnvironmentService.isGlass) return;
    const r = this._storageService.get(SQe.STORAGE_KEY, -1);
    this.getLastRealAgentId() === void 0 && r !== void 0 && !tTe(r) && this._storageService.store(p2n, r, -1, 0), r !== void 0 && lN(r) && this._storageService.remove(SQe.STORAGE_KEY, -1), this.activeAgentId = r !== void 0 && !lN(r) ? r : void 0, this._validateActiveAgentAvailability(this.activeAgentId);
  }
  getActiveAgentId() {
    return this.activeAgentId;
  }
  getLastRealAgentId() {
    const t = this._storageService.get(p2n, -1);
    return t !== void 0 && !tTe(t) ? t : void 0;
  }
  clearActiveAgentForStartup() {
    this.activeAgentId !== void 0 && (this.activeAgentId = void 0, this._onDidChangeActiveAgentId.fire(void 0));
  }
  markSkipPersistAdopt() {
    this._storageService.store(Ids, "1", -1, 0), this._storageService.flushStorage(-1);
  }
  hasSkipPersistAdopt() {
    return this._storageService.get(Ids, -1) === "1";
  }
  consumeSkipPersistAdopt() {
    const t = this.hasSkipPersistAdopt();
    return t && this._storageService.remove(Ids, -1), t;
  }
  setActiveAgentId(t) {
    const e = t !== void 0 && !lN(t),
      n = t !== void 0 && !tTe(t);
    e && this._storageService.store(SQe.STORAGE_KEY, t, -1, 0), n && this._storageService.store(p2n, t, -1, 0), this.activeAgentId !== t && (this.activeAgentId = t, e || this._storageService.remove(SQe.STORAGE_KEY, -1), this._onDidChangeActiveAgentId.fire(t), t !== void 0 && !this._agentRepositoryService.getAgentHeader(t) && this._validateActiveAgentAvailability(t));
  }
  async _validateActiveAgentAvailability(t) {
    if (!(t !== void 0 && lN(t)) && !(!t || this._agentRepositoryService.getAgentHeader(t))) {
      if (wc(t)) await this._agentRepositoryService.whenCloudAgentListInitialFetchComplete;else if (await this._agentRepositoryService.whenLocalAgentScanComplete, this.getActiveAgentId() === t && !this._agentRepositoryService.getAgentHeader(t)) try {
        await this._waitForLocalAgentHeader(t);
      } catch (e) {
        if (Ra(e)) return;
        throw e;
      }
      this.getActiveAgentId() === t && (this._agentRepositoryService.getAgentHeader(t) || (this._structuredLogService.info("composer", "GlassActiveAgentService: stale active agent id missing after bootstrap, clearing selection", {
        agentId: t
      }), this.getLastRealAgentId() === t && this._storageService.remove(p2n, -1), this.setActiveAgentId(void 0), this._onDidClearUnavailableActiveAgent.fire(t)));
    }
  }
  async _waitForLocalAgentHeader(t) {
    if (this._agentRepositoryService.getAgentHeader(t)) return;
    if (this._pendingValidationDisposables.isDisposed) throw new Mc();
    let e;
    const n = pd(SQe.LOCAL_AGENT_HEADER_SYNC_WAIT_MS),
      i = this._pendingValidationDisposables.add(On(() => n.cancel()));
    try {
      await Promise.race([new Promise(r => {
        e = this._agentRepositoryService.agents.onChange(() => {
          this._agentRepositoryService.getAgentHeader(t) && r();
        }), this._agentRepositoryService.getAgentHeader(t) && r();
      }), n]);
    } finally {
      e?.dispose(), this._pendingValidationDisposables.delete(i);
    }
  }
};
SQe.STORAGE_KEY = "cursor/glass.selectedAgent", SQe.LOCAL_AGENT_HEADER_SYNC_WAIT_MS = 15e3, SQe = Ae([F(0, yi), F(1, oa), F(2, cs), F(3, qh)], SQe), Cn(Jp, SQe, 1, 1), nhl(), rhl(), E(), Un(), qt(), Ve(), ume();
var RJE = class extends at {
  constructor() {
    super(...arguments), this._browserOwners = new Map(), this._terminalOwners = new Map(), this._onDidChangeBrowserOwners = this._register(new Ze()), this._onDidChangeTerminalOwners = this._register(new Ze()), this.onDidChangeBrowserOwners = this._onDidChangeBrowserOwners.event, this.onDidChangeTerminalOwners = this._onDidChangeTerminalOwners.event, this._portClaims = [], this._onDidChangeServedPorts = this._register(new Ze()), this.onDidChangeServedPorts = this._onDidChangeServedPorts.event, this._onDidClaimServedPort = this._register(new Ze()), this.onDidClaimServedPort = this._onDidClaimServedPort.event;
  }
  getAllBrowserOwners() {
    return this._browserOwners;
  }
  getBrowserOwner(t) {
    return this._browserOwners.get(t);
  }
  setBrowserOwner(t, e) {
    const n = new Map(this._browserOwners);
    if (e) {
      if (n.get(t) === e) return;
      n.set(t, e);
    } else {
      if (!n.has(t)) return;
      n.delete(t);
    }
    this._browserOwners = n, this._onDidChangeBrowserOwners.fire();
  }
  getAllTerminalOwners() {
    return this._terminalOwners;
  }
  getTerminalOwner(t) {
    return this._terminalOwners.get(t);
  }
  setTerminalOwner(t, e) {
    const n = new Map(this._terminalOwners);
    if (e) {
      if (n.get(t) === e) return;
      n.set(t, e);
    } else {
      if (!n.has(t)) return;
      n.delete(t);
    }
    this._terminalOwners = n, this._onDidChangeTerminalOwners.fire();
  }
  getPortServingWorkspace(t) {
    return this._portClaims.findLast(e => e.port === t)?.workspaceId;
  }
  claimServedPort(t, e) {
    const n = {
      port: t,
      workspaceId: e
    };
    return this._portClaims.push(n), this._onDidChangeServedPorts.fire(), this._onDidClaimServedPort.fire(t), On(() => {
      const i = this._portClaims.indexOf(n);
      i !== -1 && (this._portClaims.splice(i, 1), this._onDidChangeServedPorts.fire());
    });
  }
};
Cn(FG, RJE, 1, 1), E(), Xn(), qt(), Ve(), Un(), kt(), Mqe(), er(), eSs(), cC(), rp(), y2s(), pf(), lTe(), bs(), uI(), sU(), Hze(), i7(), nS(), dTe(), dPi(), Ug(), JQl(), E(), zo(), Mqe(), eZl();
var PJE = 4,
  $Eb = /^[A-Za-z0-9_.-]+$/;
function MJE(t) {
  const e = t.trim();
  if (!e) return;
  const n = EO(e);
  if (n) return n;
  const i = cg(e);
  return i ? `https://${i}` : void 0;
}
function HEb(t) {
  const e = MJE(t);
  if (e) try {
    const n = new URL(e),
      i = n.hostname.toLowerCase(),
      r = n.pathname.split("/").filter(Boolean);
    if (r.length < 2) return;
    const s = r[0],
      o = r[1].replace(/\.git$/i, "");
    return !$es(i) || !$Eb.test(s) || !$Eb.test(o) ? void 0 : {
      owner: s,
      repo: o
    };
  } catch {
    return;
  }
}
function DJE(t) {
  return HEb(t) !== void 0;
}
function NJE(t) {
  return typeof t == "object" && t !== null;
}
function LJE(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return {
      status: "error"
    };
  }
  if (!Array.isArray(e)) return {
    status: "error"
  };
  let n;
  for (const i of e) {
    if (!NJE(i)) continue;
    const r = typeof i.url == "string" ? i.url.trim() : "";
    if (r) {
      if (typeof i.state == "string" && i.state.trim().toUpperCase() === "OPEN") return {
        status: "found",
        url: r
      };
      n ??= r;
    }
  }
  return n ? {
    status: "found",
    url: n
  } : {
    status: "none"
  };
}
async function OJE(t) {
  const e = t.branchName.trim();
  if (!e) return {
    status: "unavailable"
  };
  const n = HEb(t.repoUrl);
  if (!n) return {
    status: "unavailable"
  };
  const i = zFi("gh pr list", ["--repo", `${n.owner}/${n.repo}`, "--head", e, "--state", "all", "--json", "url,state"]);
  if (i === void 0) return {
    status: "unavailable"
  };
  try {
    if (await t.agentExecProviderService.waitForProviderRegistration(), (await t.agentExecProviderService.spawn("gh --version", {
      cwd: t.cwd
    })).code !== 0) return {
      status: "unavailable"
    };
  } catch {
    return {
      status: "unavailable"
    };
  }
  try {
    const r = await t.agentExecProviderService.spawn(i, {
      cwd: t.cwd
    });
    return r.code === PJE ? {
      status: "unavailable"
    } : r.code !== 0 ? {
      status: "error"
    } : LJE(r.stdout);
  } catch {
    return {
      status: "error"
    };
  }
}
var FJE = 5 * 6e4,
  WEb = 6e4,
  GEb = 1e3,
  BJE = 5,
  UJE = "glass_branch_lookup_force_refresh_retry_cap_killswitch",
  jJE = 6e4,
  $JE = 15,
  HJE = "glass_branch_lookup_outage_slow_retry_killswitch",
  WJE = 8,
  GJE = "scm.branch_pr_gh_cli_fallback",
  qJE = {
    found: "success",
    none: "no_result",
    unavailable: "unavailable",
    error: "error"
  },
  zJE = "branchMetadata.prUrl.v1::",
  qEb = class extends at {
    constructor(t, e) {
      super(), this.repoUrl = t, this.branchName = e, this.prUrl = new aa(Mp.pending()), this.fetchEpoch = 0, this.inFlight = void 0, this.lastResolvedAtMs = void 0, this.pendingRevalidationCadence = "retry", this.forceRefresh = void 0, this.forceRefreshRetryHandle = this._register(new ei()), this.lastLookupUnanswered = !1, this.outageRetry = void 0, this.outageRetryHandle = this._register(new ei()), this.latched = !1;
    }
  };
function zEb(t, e, n) {
  t.value = $l(() => {
    t.clear(), n();
  }, e);
}
function DWc(t) {
  const e = cg(t);
  if (!(!e || e.split("/").filter(Boolean).length < 3)) return e;
}