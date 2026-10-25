QOe.MAX_PROMPT_LENGTH = 1e3, QOe.MAX_PROMPT_HISTORY_SIZE = 10, QOe = re([C(0, hn), C(1, Ko), C(2, ei), C(3, Xs), C(4, A1), C(5, oP), C(6, Jy), C(7, oTt), C(8, YTt), C(9, _n), C(10, Co), C(11, wc), C(12, wt), C(13, BR), C(14, kw), C(15, Qs), C(16, y4n), C(17, Yh), C(18, $0), C(19, Yo), C(20, afa), C(21, Cbm), C(22, hpe), C(23, rrt), C(24, c1), C(25, G2), C(26, Gk), C(27, nr), C(28, zr), C(29, w8)], QOe), un(ju, QOe, 1), I(), we(), ro(), Ov(), Mn(), nt(), sd(), Vn(), ap(), ms(), eh(), vB(), wo(), Ks(), Ul();
var I6S = 5 * 6e4,
  x6S = 30 * 6e4,
  A6S = 30 * 6e4,
  R6S = 45 * 6e4,
  M6S = 120 * 6e4,
  D6S = 180 * 6e4,
  hfa = "model-nudge.startup-trigger-session",
  xbm = Zu("modelCatalogRefreshService"),
  Czn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.aiService = e, this.aiSettingsService = t, this.cursorAuthenticationService = n, this.experimentService = i, this.hostService = r, this.storageService = s, this._defaultModelsLock = new pYi(), this._apiKeyModelsLock = new pYi(), this._defaultModelsBundleFreshUntil = 0, this._startupOpportunityPending = !0, this._ownsStartupOpportunity = !1, this._startupOpportunityRetriesRemaining = 1;
      const o = this._getTimerContext(),
        a = this._getPollerTestingOptions();
      this._defaultModelsPoller = this._register(new qq(() => this._pollDefaultModels(), {
        focusedIntervalMs: I6S,
        unfocusedIntervalMs: A6S,
        maxIntervalMs: R6S,
        focus: this.hostService,
        context: o,
        _testing: a
      })), this._apiKeyModelsPoller = this._register(new qq(() => this._pollApiKeyModels(), {
        focusedIntervalMs: x6S,
        unfocusedIntervalMs: M6S,
        maxIntervalMs: D6S,
        focus: this.hostService,
        context: o,
        _testing: a
      }));
      const c = u => {
        this._invalidateDefaultModelsBundleCache(), u && (this.aiSettingsService.refreshAPIKeyModels(), this._refreshDefaultModelsBundle());
      };
      this.cursorAuthenticationService.addLoginChangedListener(c), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(c)));
      const l = () => {
        this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._refreshDefaultModelsBundle();
      };
      this.cursorAuthenticationService.addSubscriptionChangedListener(l), this._register(en(() => this.cursorAuthenticationService.removeSubscriptionChangedListener(l))), this._register(this.aiSettingsService.onDidChangeUseOpenAIKey(u => {
        this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._defaultModelsLock.withSemaphore(() => this._refreshDefaultModelsBundle()), u && this._apiKeyModelsLock.withSemaphore(() => this.aiSettingsService.refreshAPIKeyModels());
      })), this._register(this.experimentService.onDidChangeGates(u => {
        u.changedGates || (this._invalidateDefaultModelsBundleCache(), this.cursorAuthenticationService.isAuthenticated() && this._defaultModelsLock.withSemaphore(() => this._refreshDefaultModelsBundle()));
      })), this._defaultModelsPoller.start(), this._apiKeyModelsPoller.start();
    }
    _getTimerContext() {
      return rn;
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
        const e = this._startupOpportunityPending && this._ownsStartupOpportunity ? "cold-start" : "unspecified";
        try {
          await this._refreshDefaultModelsBundle(e);
        } catch (n) {
          throw this._startupOpportunityPending = !1, n;
        }
        const t = e === "cold-start" && ph(this.storageService, "initialModelState") === "pending" && this._startupOpportunityRetriesRemaining > 0;
        this._startupOpportunityPending = t, t && this._startupOpportunityRetriesRemaining--;
      });
    }
    async _claimStartupOpportunity() {
      const e = this.storageService.get(Zds, -1);
      if (!e) return !1;
      const t = await this.storageService.cursorDiskKVGet(hfa);
      return t === e ? !1 : t === void 0 ? this.storageService.cursorDiskKVSetIfAbsent(hfa, e) : this.storageService.cursorDiskKVReplaceIfEquals(hfa, t, e);
    }
    async _pollApiKeyModels() {
      await this._apiKeyModelsLock.withSemaphore(() => this.aiSettingsService.refreshAPIKeyModels());
    }
    _invalidateDefaultModelsBundleCache() {
      this._defaultModelsBundleFreshUntil = 0, this._defaultModelsBundleInFlight && (this._detachedDefaultModelsRefresh = this._defaultModelsBundleInFlight, this._defaultModelsBundleInFlight = void 0);
    }
    async _refreshDefaultModelsBundle(e = "unspecified") {
      if (!this.cursorAuthenticationService.isAuthenticated() || e === "unspecified" && Date.now() < this._defaultModelsBundleFreshUntil) return;
      const t = this._defaultModelsBundleInFlight;
      if (t) return e === "cold-start" ? t.then(() => this._refreshDefaultModelsBundle(e), () => this._refreshDefaultModelsBundle(e)) : t;
      const n = this._detachedDefaultModelsRefresh;
      this._detachedDefaultModelsRefresh = void 0;
      const i = (n ? n.catch(() => {}) : Promise.resolve()).then(async () => {
        if (e === "cold-start") {
          await this.aiService.refreshDefaultModels(), await this.aiService.performDefaultModelRequest(e);
          return;
        }
        await Promise.all([this.aiService.refreshDefaultModels(), this.aiService.performDefaultModelRequest(e)]);
      }).then(() => {
        this._defaultModelsBundleInFlight === i && (this._defaultModelsBundleFreshUntil = Date.now() + Czn.DEFAULT_MODELS_BUNDLE_CACHE_TTL_MS);
      }).finally(() => {
        this._defaultModelsBundleInFlight === i && (this._defaultModelsBundleInFlight = void 0);
      });
      return this._defaultModelsBundleInFlight = i, i;
    }
  };
Czn.DEFAULT_MODELS_BUNDLE_CACHE_TTL_MS = 3e3, Czn = re([C(0, ju), C(1, oP), C(2, Xs), C(3, zr), C(4, ec), C(5, _n)], Czn), un(xbm, Czn, 0, 1);
var Tzn = class {
  constructor(e) {}
};
Tzn.ID = "workbench.contrib.modelCatalogRefreshServiceStartup", Tzn = re([C(0, xbm)], Tzn), ls(Tzn.ID, Tzn, ds.AfterRestored), I(), ENe(), we(), Mn(), nt(), Csr(), lT(), Lhe();
var pfa = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this.clientNumericMetricsService = t, this.aiServerBackendClient = this.instantiationService.createInstance(fb, {
      service: tEe
    }), this.clientNumericMetricsService.setAIClientService(this);
  }
  aiClient() {
    return this.aiServerBackendClient.get();
  }
  forceRefreshAiClient() {
    this.aiServerBackendClient.createServer();
  }
};
pfa = re([C(0, wt), C(1, fZ)], pfa), un(y4n, pfa, 1), I(), Mn(), we(), L8(), $i(), rr(), Ese(), Lr(), sz(), jl(), di(), Dv(), F$e(), nt();
var P6S = 1e4,
  mfa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.historyService = e, this.workspaceContextService = t, this.editorService = n, this.outlineModelService = i, this.repositoryService = r, this.textModelService = s, this.instantiationService = o, this.embeddingsCache = {}, this.embeddingsTimer = {}, this.lastLookedUpEmbeddings = [], this.lastSeenCmdKQueryHistoryInAllContextSessions = [], this.timeOfLastTerminalCommand = 0, this.timeOfLastUserChatMessage = 0;
    }
    async computeEmbeddingsChunks(e, t, n) {}
    clearEmbeddingsCache() {
      this.lastLookedUpEmbeddings = this.lastLookedUpEmbeddings.slice(-20);
      const e = new Set(this.lastLookedUpEmbeddings);
      for (const t in this.embeddingsCache) e.has(t) || delete this.embeddingsCache[t];
    }
    async getEmbeddingsFromCache(e) {
      return [];
    }
    getActiveEditorDetails() {
      const e = this.editorService.activeEditorPane?.getControl();
      if (!Wp(e)) return;
      const t = e.getModel();
      if (t === null) return;
      const n = e.getPosition(),
        i = e.getSelection();
      return {
        model: t,
        position: n,
        selection: i
      };
    }
    async getAllOpenTabs({
      fileSizeLimit: e
    }) {
      const t = [];
      for (const n of this.editorService.editors) try {
        const i = n.resource;
        if (i) {
          let r;
          try {
            r = await this.textModelService.createModelReference(i, !0);
            const s = r.object.textEditorModel.getValue();
            s.length <= e && t.push({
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
      return t;
    }
    async getVisibleTabs() {
      const e = [];
      for (const t of this.editorService.visibleEditorPanes) {
        const n = t.getControl();
        if (!n || !Wp(n)) continue;
        const i = n,
          s = t.input.resource,
          o = await this.processEditorForVisibleTabs(i, s);
        o && e.push(o);
      }
      return e;
    }
    async processEditorForVisibleTabs(e, t) {
      const i = e.getVisibleRanges().map(s => ({
        startLineNumber: s.startLineNumber,
        endLineNumber: s.endLineNumber
      }));
      let r;
      try {
        r = await this.textModelService.createModelReference(t, !0);
        const s = r.object.textEditorModel.getValue();
        let o = [],
          a = 1;
        for (const {
          startLineNumber: c,
          endLineNumber: l
        } of i) {
          a < c && (a = c);
          const u = s.split(`
`).slice(c - 1, l);
          o = o.concat(u.map(h => ({
            line: h,
            lineNumber: a++
          })));
        }
        if (o.join(`
`).trim().length > 0) return {
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(t),
          totalNumberOfLinesInFile: s.split(`
`).length,
          lines: o
        };
      } finally {
        r?.dispose();
      }
    }
    async getRecentChunks(e = 50) {
      const t = this.historyService.getRecentLocations(e),
        n = this.expandChunks(t, 50),
        i = this.workspaceContextService.getWorkspace();
      let r;
      i.folders.length > 0 && (r = i.folders[0].uri);
      const s = this.groupByFile(n),
        o = await this.mergeOverlappingRanges(s, r);
      return o.sort((a, c) => c.score - a.score), o.map(({
        score: a,
        ...c
      }) => c);
    }
    expandChunks(e, t = 7) {
      return e.map(n => n.location.startLineNumber === n.location.endLineNumber ? {
        ...n,
        location: new _t(Math.max(n.location.startLineNumber - t, 1), 1, n.location.endLineNumber + t, 1)
      } : n);
    }
    groupByFile(e) {
      const t = new Map();
      for (const [n, i] of e.entries()) {
        const r = i.uri;
        t.has(r) || t.set(r, []), t.get(r)?.push({
          ...i,
          score: e.length - n,
          numMerges: 1
        });
      }
      return t;
    }
    async mergeOverlappingRanges(e, t) {
      const n = [];
      for (const [i, r] of e.entries()) {
        const s = this.mergeRanges(r);
        let o;
        try {
          o = await this.textModelService.createModelReference(i, !0), await Promise.race([o.object.resolve(), new Promise(a => setTimeout(a, 3e3))]);
          for (const a of s) {
            if (o.object.textEditorModel.getValueLengthInRange(a.location) > P6S) continue;
            const l = o.object.textEditorModel.getValueInRange(a.location);
            let u = i.fsPath;
            t && (u = this.workspaceContextService.asRelativePath(i)), n.push({
              relativeWorkspacePath: u,
              contents: l,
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
    mergeRanges(e) {
      const t = [];
      let [n, ...i] = e;
      for (const r of i) _t.areIntersecting(n.location, r.location) ? (n.location = _t.plusRange(n.location, r.location), n.score = (n.score * n.numMerges + r.score) / (n.numMerges + 1), n.numMerges += 1) : (t.push(n), n = r);
      return t.push(n), t;
    }
    async getImports() {
      const e = this.getActiveEditorDetails();
      if (e === void 0) return [];
      const {
          model: t
        } = e,
        n = new So(),
        s = (await this.outlineModelService.getOrCreate(t, n.token)).getTopLevelSymbols();
      return [];
    }
    async getApproximateRangeOfImports(e, t) {
      let n;
      try {
        n = await this.textModelService.createModelReference(e, !0);
        const i = n.object.textEditorModel,
          o = (await this.outlineModelService.getOrCreate(i, t)).getTopLevelSymbols().reduce((a, c) => Math.min(a, c.range.startLineNumber), Number.MAX_VALUE);
        return new _t(1, 1, o, 1e3);
      } finally {
        n?.dispose();
      }
    }
    async getTypes() {
      return [];
    }
    async getNonEmbeddingChunks(e, t) {
      try {
        const n = await this.getRecentChunks();
        return t !== void 0 ? n.slice(0, t) : n.slice(0, 5);
      } catch (n) {
        return console.error(n), [];
      }
    }
    async getFilteredRecentChunks(e) {
      const t = this.historyService.getRecentLocations(50),
        n = this.expandChunks(t),
        i = this.getActiveEditorUri(),
        r = n.filter(h => h.uri.toString() !== i?.toString()),
        s = this.workspaceContextService.getWorkspace();
      let o;
      s.folders.length > 0 && (o = s.folders[0].uri);
      const a = this.groupByFile(r),
        c = await this.mergeOverlappingRanges(a, o);
      return c.sort((h, p) => p.score - h.score), c.map(({
        score: h,
        ...p
      }) => p).slice(0, e);
    }
    getActiveEditorUri() {
      return this.editorService.activeEditor?.resource;
    }
    addCmdKToQueryHistory(e, t) {
      this.lastSeenCmdKQueryHistoryInAllContextSessions.push({
        query: {
          query: e
        },
        relativeWorkspacePath: t,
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
mfa = re([C(0, h0), C(1, ei), C(2, hn), C(3, Tse), C(4, hH), C(5, wc), C(6, wt)], mfa), un(o2e, mfa, 1), I(), Sc(), Fo(), Ct(), we(), ga(), Qt(), wi(), Wi(), Mn(), nt(), Xn(), Vn(), di(), NA(), FNe(), nne(), W2(), jIh(), NC(), $i(), jr();
var wGe = vn("primitiveSourceService"),
  gfa = {
    skill: "workbench.customize.primitiveSourceSnapshot.skills.v3",
    rule: "workbench.customize.primitiveSourceSnapshot.rules.v3",
    mcp: "workbench.customize.primitiveSourceSnapshot.mcps.v3",
    subagent: "workbench.customize.primitiveSourceSnapshot.subagents.v3",
    command: "workbench.customize.primitiveSourceSnapshot.commands.v3"
  },
  Abm = 1,
  L6S = ["skill", "mcp", "subagent", "command"],
  Ezn = ["skill", "rule", "mcp", "subagent", "command"],
  N6S = new Map([["Skills", "skill"], ["MCPs", "mcp"], ["Subagents", "subagent"], ["Commands", "command"]]);
function ffa(e) {
  return e.replace(/\\/g, "/");
}
function oxe(e) {
  const t = ffa(e).replace(/^\/([a-zA-Z]:\/)/, "$1").replace(/^([a-zA-Z]:)/, n => n.toLowerCase());
  return t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
}
function Rbm(e, t) {
  const n = oxe(e),
    i = oxe(t);
  return n === i || n.startsWith(`${i}/`);
}
function Mbm(e, t) {
  if (!Rbm(e, t)) return;
  const n = oxe(e),
    i = oxe(t);
  return n === i ? "" : n.slice(i.length + 1);
}
function vfa(e, t) {
  return Mbm(e, t.uri.fsPath) ?? Mbm(e, t.uri.path);
}
function Dbm(e, t) {
  return t.some(n => Rbm(e, n));
}
function Pbm(e, t) {
  return e.endsWith("SKILL.md") && (bit(e) || Dbm(e, t));
}
function O6S(e, t) {
  return t || du(ffa(e));
}
function Lbm(e) {
  return e.replace(/\.md$/i, "");
}
function pce(e, t) {
  return t in e;
}
function K0r(e, t) {
  if (pce(e, t)) return typeof e[t] == "string" ? e[t] : void 0;
}
function Izn(e, t) {
  if (pce(e, t)) return typeof e[t] == "string" ? e[t] : void 0;
}
function F6S(e, t) {
  if (pce(e, t)) return typeof e[t] == "boolean" ? e[t] : void 0;
}
function B6S(e) {
  return e === "skill" || e === "mcp" || e === "subagent" || e === "command";
}
function U6S(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = K0r(e, "kind"),
    n = pce(e, "authorship") ? e.authorship : void 0;
  return typeof K0r(e, "id") == "string" && (B6S(t) || t === "rule") && typeof K0r(e, "name") == "string" && typeof K0r(e, "filePath") == "string" && (Array.isArray(pce(e, "aliases") ? e.aliases : void 0) || !pce(e, "aliases")) && (Izn(e, "description") !== void 0 || !pce(e, "description")) && (Izn(e, "scope") !== void 0 || !pce(e, "scope")) && (Izn(e, "sourceLabel") !== void 0 || !pce(e, "sourceLabel")) && (Izn(e, "pluginId") !== void 0 || !pce(e, "pluginId")) && (Izn(e, "marketplaceId") !== void 0 || !pce(e, "marketplaceId")) && typeof F6S(e, "isWorkspaceViewable") == "boolean" && (n == null || typeof n == "string");
}
function $6S(e) {
  if (e === void 0) return;
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (typeof t != "object" || t === null || !pce(t, "lastWrittenAt") || typeof t.lastWrittenAt != "number" || !pce(t, "descriptors") || !Array.isArray(t.descriptors) || !t.descriptors.every(U6S)) return;
  const n = pce(t, "authorshipVersion") && typeof t.authorshipVersion == "number" ? t.authorshipVersion : void 0;
  return {
    lastWrittenAt: t.lastWrittenAt,
    ...(n !== void 0 && {
      authorshipVersion: n
    }),
    descriptors: t.descriptors
  };
}
function Y0r(e) {
  if (e.authorship === void 0) return e;
  const {
    authorship: t,
    ...n
  } = e;
  return n;
}
function X0r() {
  return {
    skill: [],
    rule: [],
    mcp: [],
    subagent: [],
    command: []
  };
}
function Nbm() {
  return {
    skill: !1,
    rule: !1,
    mcp: !1,
    subagent: !1,
    command: !1
  };
}
function H6S() {
  return {
    skill: void 0,
    rule: void 0,
    mcp: void 0,
    subagent: void 0,
    command: void 0
  };
}
function W6S() {
  return {
    skill: 0,
    rule: 0,
    mcp: 0,
    subagent: 0,
    command: 0
  };
}
function G6S() {
  return {
    skill: new Set(),
    rule: new Set(),
    mcp: new Set(),
    subagent: new Set(),
    command: new Set()
  };
}