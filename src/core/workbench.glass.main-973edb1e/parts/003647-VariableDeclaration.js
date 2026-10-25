var F9b = Qn("rpcMetricsRecorderProvider"),
  INI = class {
    constructor(t, e) {
      this.metricsRecorder = t, this.devtoolsRecorder = e;
    }
    onSendRequest(t, e, n) {
      this.metricsRecorder.onSendRequest(t, e, n);
    }
    onReceiveReply(t) {
      this.metricsRecorder.onReceiveReply(t);
    }
    onReceiveRequest(t, e, n) {
      this.metricsRecorder.onReceiveRequest(t, e, n);
    }
    onSendReply(t) {
      this.metricsRecorder.onSendReply(t);
    }
    onWillSendRequest(t) {
      this.devtoolsRecorder.onWillSendRequest(t);
    }
    onDidReceiveReply(t) {
      this.devtoolsRecorder.onDidReceiveReply(t);
    }
    onDidReceiveRequest(t) {
      this.devtoolsRecorder.onDidReceiveRequest(t);
    }
    onWillSendReply(t) {
      this.devtoolsRecorder.onWillSendReply(t);
    }
    dispose() {
      this.metricsRecorder.dispose(), this.devtoolsRecorder.dispose();
    }
  },
  fnu = class {
    constructor(t, e) {
      this.metricsService = t, this.instantiationService = e;
    }
    create(t, e, n) {
      const i = new vNI(t, e, this.metricsService),
        r = this.getRpcDevtoolsService();
      if (!r) return i;
      const s = {
          kind: t,
          role: e,
          pid: n,
          workbenchName: this.getWorkbenchName()
        },
        o = new ENI(s, r);
      return new INI(i, o);
    }
    getRpcDevtoolsService() {
      try {
        return this.instantiationService.invokeFunction(t => t.get($ec));
      } catch {
        return;
      }
    }
    getWorkbenchName() {
      try {
        return this.instantiationService.invokeFunction(e => e.get(kr).getWorkspace()).folders[0]?.name ?? void 0;
      } catch {
        return;
      }
    }
  };
fnu = Ae([F(0, Mh), F(1, _n)], fnu), Cn(F9b, fnu, 1), wPe(), A7t(), b_s(), Kae(), UFo(), d0e(), Kvs(), sVe(), lTe(), E(), _a(), qt(), Ve(), zJa(), Un(), ybe();
function B9b(t, e) {
  return t.identity.generation === e.identity.generation && t.identity.source === e.identity.source && t.since === e.since;
}
function xNI(t, e) {
  return B9b(t, e) && t.cause === e.cause && t.identity.channel === e.identity.channel;
}
var gnu = class extends at {
  constructor(t) {
    super(), this._history = [], this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(t.register(this));
  }
  get current() {
    return this._current;
  }
  get history() {
    return this._history;
  }
  metricTags() {
    const t = this._current;
    return t === void 0 || t.hostLost ? void 0 : Z3o(t.serving.identity);
  }
  tags() {
    const t = this._current;
    return t === void 0 || t.hostLost ? void 0 : J3o(t.serving.identity);
  }
  report(t, e, n) {
    this._reporter = t;
    const i = this._current;
    if (e === void 0) {
      i !== void 0 && !i.hostLost && this._set(void 0);
      return;
    }
    if (i !== void 0 && !i.hostLost && xNI(i.serving, e) && i.sequence === n) return;
    const r = this._history[this._history.length - 1];
    r !== void 0 && B9b(r, e) ? this._history[this._history.length - 1] = e : (this._history.push(e), this._history.length > AZm && this._history.shift()), this._set({
      serving: e,
      sequence: n,
      hostLost: !1
    });
  }
  reporterGone(t) {
    if (t !== this._reporter) return;
    this._reporter = void 0;
    const e = this._current;
    e !== void 0 && !e.hostLost && this._set({
      ...e,
      hostLost: !0
    });
  }
  _set(t) {
    this._current = t, this._onDidChange.fire(t);
  }
};
gnu = Ae([F(0, STt)], gnu);
var ANI = class extends at {
  constructor() {
    super(...arguments), this._workspaces = this._register(new ua()), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
  }
  get states() {
    const t = [];
    for (const e of this._workspaces.keys()) e.current !== void 0 && t.push(e.current);
    return t;
  }
  metricTags() {
    const t = [];
    for (const r of this._workspaces.keys()) {
      const s = r.metricTags();
      s !== void 0 && t.push(s);
    }
    const [e, ...n] = t;
    if (e === void 0) return;
    const i = r => n.every(s => s[r] === e[r]) ? e[r] : VJa;
    return {
      module_version: i("module_version"),
      module_channel: i("module_channel"),
      serving: i("serving")
    };
  }
  target() {
    const t = this.states.filter(s => !s.hostLost),
      [e, ...n] = t;
    if (e === void 0) return;
    const i = t.map(s => qxk(s.serving.identity.source, s.sequence)),
      r = e.serving.identity.generation;
    return {
      version: i.some(s => s === void 0) ? void 0 : Math.min(...i),
      generation: n.every(s => s.serving.identity.generation === r) ? r : void 0
    };
  }
  register(t) {
    return this._workspaces.set(t, t.onDidChange(() => this._onDidChange.fire())), On(() => {
      this._workspaces.has(t) && (this._workspaces.deleteAndDispose(t), this._onDidChange.fire());
    });
  }
};
Cn(STt, ANI, 1, 1), Cn(VFe, gnu, 1), Iie(), Bbe(), MO(), _2n(), lAn(), d0l(), kwl(), CPi(), qps(), Q1s(), xKt(), wms(), YEi(), pG(), $Gf(), Yxv(), Ome(), E(), slt(), Ve(), Sn(), fs(), Un(), kt(), wr(), sh(), A2();
var U9b = Qn("agentTranscriptService"),
  vnu = class extends at {
    constructor(t, e, n) {
      super(), this.workspaceContextService = t, this.pathService = e, this.fileService = n, this._isDisposed = !1;
    }
    async readPrimaryTranscript(t) {
      if (this._isDisposed) return;
      const e = this.workspaceContextService.getWorkspace(),
        n = await SX(e, this.pathService),
        i = ZEf({
          conversationId: t,
          kind: "primary",
          exts: ["jsonl"],
          includeLegacy: !0
        });
      for (const r of i) {
        if (this._isDisposed) return;
        const s = r.split("/").filter(Boolean);
        if (s.length === 0) continue;
        const o = st.joinPath(n, ...s);
        try {
          return (await this.fileService.readFile(o)).value.toString();
        } catch {}
      }
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
  };
vnu = Ae([F(0, kr), F(1, yd), F(2, Vr)], vnu), Cn(U9b, vnu, 0, 0), wat(), rRn(), rKt(), vT(), h0l(), O_(), GFi(), tat(), uat(), s_(), tgs(), j1(), hgs(), E(), qt(), Ve(), kt(), Un();
var j9b = gl("liveWorkspaceMcpServiceRegistry"),
  RNI = class extends at {
    constructor() {
      super(...arguments), this.servicesByWorkspaceId = new Map(), this._onDidChangeRegisteredWorkspaceService = this._register(new Ze()), this.onDidChangeRegisteredWorkspaceService = this._onDidChangeRegisteredWorkspaceService.event;
    }
    get(t) {
      return this.servicesByWorkspaceId.get(t);
    }
    entries() {
      return Array.from(this.servicesByWorkspaceId.entries()).map(([t, e]) => ({
        workspaceId: t,
        mcpService: e
      }));
    }
    register(t, e) {
      return this.servicesByWorkspaceId.set(t, e), this._onDidChangeRegisteredWorkspaceService.fire({
        workspaceId: t,
        mcpService: e,
        type: "added"
      }), On(() => {
        this.servicesByWorkspaceId.get(t) === e && (this.servicesByWorkspaceId.delete(t), this._onDidChangeRegisteredWorkspaceService.fire({
          workspaceId: t,
          mcpService: e,
          type: "removed"
        }));
      });
    }
  };
Cn(j9b, RNI, 1, 1), p2i(), ncs(), Yze(), WPe(), sqf(), Gpe(), Nze(), uMi(), RJ(), Jy(), NA(), E(), kt(), Ja(), Ve(), Un(), NA(), Lk(), ME(), Hm(), qf(), Hl(), _i();
var $9b = Qn("modelMigrationService"),
  _nu = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.reactiveStorageService = t, this.aiSettingsService = e, this.aiServerConfigService = n, this.composerModesService = i, this.modelConfigService = r, this.composerDataService = s, this.aiServerConfigService.onDidRefreshServerConfig(() => {
        this.processMigrations(this.aiServerConfigService.cachedServerConfig.modelMigrations);
      });
    }
    async processMigrations(t) {
      if (!t || t.length === 0) return;
      let e = this.getCompletedMigrationIds();
      const n = new Set(t.map(r => r.id)),
        i = e.filter(r => n.has(r));
      i.length !== e.length && (this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "completedModelMigrations", i), e = i);
      for (const r of t) {
        if (e.includes(r.id)) continue;
        let s = !1;
        this.shouldApplyGlobalMigration(r) && (await this.applyGlobalMigration(r), s = !0), r.previousModel && r.modelSetting === "composer" && r.migrateOldComposersAndCurrentComposer === !0 && this.migrateIndividualComposers(r) && (s = !0), s && r.targetModel && this.aiSettingsService.enableModel(r.targetModel), r.removePreviousModel && this.aiSettingsService.removeModel(r.previousModel ?? ""), this.markMigrationCompleted(r.id);
      }
    }
    migrateIndividualComposers(t) {
      const e = ws(() => {
        const i = this.composerDataService.allComposersData.allComposers;
        return Array.isArray(i) ? i.map(r => r.composerId) : [];
      });
      let n = !1;
      for (const i of e) {
        const r = this.composerDataService.getHandleIfLoaded(i);
        if (!r) continue;
        const s = this.composerDataService.getComposerData(r);
        s?.modelConfig && s.modelConfig.modelName === t.previousModel && (this.composerDataService.updateComposerData(r, {
          modelConfig: {
            modelName: t.targetModel,
            maxMode: t.maxMode !== void 0 ? t.maxMode : s.modelConfig.maxMode
          }
        }), n = !0);
      }
      return n;
    }
    shouldApplyGlobalMigration(t) {
      const e = t.modelSetting;
      return MXm(e) ? t.previousModel ? this.modelConfigService.getStoredModelConfig(e).modelName === t.previousModel : !0 : !1;
    }
    async applyGlobalMigration(t) {
      const e = t.modelSetting,
        n = t.targetModel;
      MXm(e) && (n.length > 0 && this.modelConfigService.setModelConfig(e, {
        modelName: n
      }), t.maxMode === !0 ? this.modelConfigService.setModelConfig(e, {
        modelName: n,
        maxMode: !0
      }) : t.maxMode === !1 && this.modelConfigService.setModelConfig(e, {
        modelName: n,
        maxMode: !1
      }));
    }
    markMigrationCompleted(t) {
      const e = this.getCompletedMigrationIds();
      e.includes(t) || this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "completedModelMigrations", [...e, t]);
    }
    getCompletedMigrationIds() {
      return this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.completedModelMigrations || [];
    }
  };
_nu = Ae([F(0, ia), F(1, LE), F(2, Fy), F(3, hk), F(4, Om), F(5, no)], _nu), Cn($9b, _nu, 1), e3s(), uDs(), W3v(), uAt(), yX(), x2(), kAi(), Ype(), kTt(), Clt(), B4e(), mvs(), Yy(), E(), Ug(), E(), Ug();
function PNI(t) {
  return typeof t == "object" && t !== null && "dispose" in t && typeof t.dispose == "function";
}
function bnu(t, e) {
  const n = new aa(void 0),
    i = c => {
      Object.is(n.value, c) || n.set(c);
    };
  let r, s;
  const o = () => {
      s?.dispose(), s = void 0, r && PNI(r) && r.dispose(), r = void 0;
    },
    a = c => {
      const u = e(c);
      if (u === r) {
        i(u?.value);
        return;
      }
      if (o(), r = u, !u) {
        i(void 0);
        return;
      }
      i(u.value), s = u.onChange(d => {
        i(d);
      });
    },
    l = t.onChange(c => {
      a(c);
    });
  return a(t.value), {
    get value() {
      return n.value;
    },
    onChange(c) {
      return n.onChange(c);
    },
    dispose() {
      l.dispose(), o();
    }
  };
}
Ns(), Un(), kt(), Ve(), Hze(), Ome(), xlt(), ofs(), gfs(), bs(), dTe(), Ss(), Rs(), aI(), nS(), Xn();
var H9b = gl("localAgentPrService"),
  MNI = 6e4,
  ynu = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.branchMetadataService = t, this.pullRequestRepositoryService = e, this.experimentService = n, this.prLifecycleStore = i, this.analyticsService = r, this.cursorAuthenticationService = s, this._resolvedNoPrUrlState = new aa(Mp.resolved(void 0)), this._resolvedNoPrMetadataState = new aa(Mp.resolved(void 0)), this._resolvedNoPrFilesState = new aa(Mp.resolved(void 0)), this._burstGenerationByPrScopeKey = new Map(), this._branchRefreshGenerationByKey = new Map(), this._burstTimersByPrScopeKey = this._register(new ua()), this._canonicalPrMetadataStateByKey = new Map(), this._canonicalPrMetadataRefCountByKey = new Map(), this._resolvedNoAgentPrState = Mp.resolved(void 0), this._emittedPrOpened = new Set(), this._scheduledPrivacyRetries = new Set();
    }
    _maybeEmitPrOpened(t) {
      try {
        const e = t.metadata.prUrl?.trim();
        if (!e || !t.metadata.number) return;
        const n = `${t.agentId}\0${e}`;
        if (this._emittedPrOpened.has(n)) return;
        const i = {
          agentId: t.agentId,
          branchName: t.branchName,
          prUrl: e,
          prNumber: t.metadata.number,
          prCreatedAt: t.metadata.createdAt
        };
        if (this.analyticsService.gitTelemetryAllowedInAnalytics()) {
          this._emitPrOpened(n, i);
          return;
        }
        if (this.cursorAuthenticationService.granularPrivacyModeRawEnum() !== uu.UNSPECIFIED || this._scheduledPrivacyRetries.has(n)) return;
        const r = this.cursorAuthenticationService.getCurrentAuthId(),
          s = this.cursorAuthenticationService.getTeamId();
        this._scheduledPrivacyRetries.add(n), this.cursorAuthenticationService.awaitInitialPrivacyModeFetch(MNI).then(() => this._retryPrivacyGatedPrOpened(n, i, r, s), () => this._scheduledPrivacyRetries.delete(n));
      } catch {}
    }
    _retryPrivacyGatedPrOpened(t, e, n, i) {
      try {
        if (this._scheduledPrivacyRetries.delete(t), this._emittedPrOpened.has(t) || !this.analyticsService.gitTelemetryAllowedInAnalytics() || this.cursorAuthenticationService.getCurrentAuthId() !== n || this.cursorAuthenticationService.getTeamId() !== i) return;
        this._emitPrOpened(t, e);
      } catch {}
    }
    _emitPrOpened(t, e) {
      this._emittedPrOpened.add(t), this.analyticsService.trackEvent("glass.scm.pr_opened", {
        pr_url: e.prUrl,
        pr_number: e.prNumber,
        branch: e.branchName,
        code_forge: dzm(e.prUrl) ? "origin" : "github",
        ...(e.prCreatedAt ? {
          pr_created_at: e.prCreatedAt
        } : {}),
        conversationId: e.agentId
      });
    }
    _prPollingConfig() {
      return mfs(this.experimentService);
    }
    createHeaderPullRequestSync(t) {
      const {
          agentId: e,
          trackedRepo: n,
          branchName: i
        } = t,
        r = this._prScopeKey(e, n.repoPath, i),
        s = this._getOrCreateBurstGenerationForScope(r),
        o = this._getOrCreateBranchRefreshGeneration(e, n.repoPath, i);
      let a = o.value;
      const l = h2n(i),
        c = new I4e([n.repoUrl, s, o], (g, _, b) => {
          const y = g?.trim(),
            S = b !== a;
          a = b;
          const k = S || this._isPrBurstWindowActive(r);
          return {
            trimmedUrl: y,
            lookupBranch: l,
            forceRefresh: k
          };
        }),
        u = bnu(c, ({
          trimmedUrl: g,
          lookupBranch: _,
          forceRefresh: b
        }) => !g || !_ ? this._resolvedNoPrUrlState : this.branchMetadataService.resolveBranch(g, _, b ? {
          forceRefresh: !0
        } : void 0));
      let d;
      const h = g => {
        d?.dispose(), d = g ? this.prLifecycleStore.subscribe(g) : void 0;
      };
      let p = Mp.isResolved(u.value) ? this.normalizePrUrl(u.value.value) : void 0;
      h(p);
      const f = u.onChange(() => {
        const g = u.value,
          _ = Mp.isResolved(g) ? this.normalizePrUrl(g.value) : void 0;
        _ && this._isPrBurstWindowActive(r) && this._cancelBurstTimersForScope(r), Object.is(p, _) || (p = _, h(_));
      });
      return {
        get value() {
          return u.value;
        },
        onChange(g) {
          return u.onChange(g);
        },
        revalidate: () => {
          const {
            trimmedUrl: g
          } = c.value;
          g && l && this.branchMetadataService.resolveBranch(g, l, {
            revalidate: !0
          });
        },
        dispose: () => {
          x1(d, f, u, c);
        }
      };
    }
    _retainCanonicalPrMetadataState(t) {
      let e = this._canonicalPrMetadataStateByKey.get(t);
      return e || (e = new aa(Mp.pending()), this._canonicalPrMetadataStateByKey.set(t, e)), this._canonicalPrMetadataRefCountByKey.set(t, (this._canonicalPrMetadataRefCountByKey.get(t) ?? 0) + 1), {
        state: e,
        release: () => {
          const n = (this._canonicalPrMetadataRefCountByKey.get(t) ?? 1) - 1;
          if (n <= 0) {
            this._canonicalPrMetadataRefCountByKey.delete(t), this._canonicalPrMetadataStateByKey.delete(t);
            return;
          }
          this._canonicalPrMetadataRefCountByKey.set(t, n);
        }
      };
    }
    _setCanonicalPrMetadataState(t, e) {
      const n = this._canonicalPrMetadataStateByKey.get(t);
      n && (Object.is(n.value, e) || n.set(e));
    }
    createPollTickReactive(t, e) {
      const n = new aa(0),
        i = Ut.setInterval(() => {
          e && !e() || n.set(n.value + 1);
        }, t);
      return {
        get value() {
          return n.value;
        },
        onChange(r) {
          return n.onChange(r);
        },
        dispose: () => {
          Ut.clearInterval(i);
        }
      };
    }
    _prScopeKey(t, e, n) {
      return `${t}\0${e}\0${n}`;
    }
    _getOrCreateBurstGenerationForScope(t) {
      let e = this._burstGenerationByPrScopeKey.get(t);
      return e || (e = new aa(0), this._burstGenerationByPrScopeKey.set(t, e)), e;
    }
    _getOrCreateBranchRefreshGeneration(t, e, n) {
      const i = this._prScopeKey(t, e, n);
      let r = this._branchRefreshGenerationByKey.get(i);
      return r || (r = new aa(0), this._branchRefreshGenerationByKey.set(i, r)), r;
    }
    _isPrBurstWindowActive(t) {
      return this._burstTimersByPrScopeKey.has(t);
    }
    _cancelBurstTimersForScope(t) {
      this._burstTimersByPrScopeKey.deleteAndDispose(t);
    }
    startPrBurst(t, e) {
      if (e.length !== 0) for (const n of e) {
        const i = this._prScopeKey(t, n.repoPath, n.branchName);
        this._cancelBurstTimersForScope(i);
        const r = this._getOrCreateBurstGenerationForScope(i),
          s = new Pt(),
          o = () => {
            r.set(r.value + 1);
          };
        o();
        const a = i0l(this._prPollingConfig().localAgentPrBurstBumpOffsetsMs);
        for (const l of a) s.add($l(o, l));
        s.add($l(() => {
          this._burstTimersByPrScopeKey.deleteAndDispose(i);
        }, Ejf(a))), this._burstTimersByPrScopeKey.set(i, s);
      }
    }
    refreshPrStateNow(t, e, n) {
      const i = this._getOrCreateBranchRefreshGeneration(t, e, n);
      i.set(i.value + 1);
    }
    cancelPrBurst(t) {
      for (const e of [...this._burstTimersByPrScopeKey.keys()]) e.startsWith(`${t}\0`) && this._cancelBurstTimersForScope(e);
    }
    createPullRequestStateTracker(t) {
      const e = this._prScopeKey(t.agentId, t.trackedGitRepo.repoPath, t.branchName),
        {
          state: n,
          release: i
        } = this._retainCanonicalPrMetadataState(e);
      let r, s;
      const o = this.createPollTickReactive(this._prPollingConfig().localAgentPrStatePollIntervalMs, () => {
          const k = t.headerSync.value;
          return Mp.isResolved(k) ? this.normalizePrUrl(k.value) ? !Mp.isResolved(n.value) || !Mp.isResolved(s?.value) : !1 : !0;
        }),
        a = new I4e([t.headerSync, o], (k, w) => ({
          prUrlState: k,
          pollGeneration: w
        })),
        l = this._getOrCreateBurstGenerationForScope(e),
        c = this._getOrCreateBranchRefreshGeneration(t.agentId, t.trackedGitRepo.repoPath, t.branchName);
      let u = c.value;
      const d = new I4e([a, l, c], (k, w, T) => {
        const I = T !== u;
        return u = T, {
          prUrlState: k.prUrlState,
          pollGeneration: k.pollGeneration,
          burstGeneration: w,
          branchGeneration: T,
          forceRefresh: I || this._isPrBurstWindowActive(e)
        };
      });
      let h, p;
      const f = (k, w, T, I) => [k, w, T, I].join("\0");
      r = bnu(d, ({
        prUrlState: k,
        pollGeneration: w,
        burstGeneration: T,
        branchGeneration: I,
        forceRefresh: A
      }) => {
        const P = k?.type === "resolved" ? this.normalizePrUrl(k.value) : void 0;
        if (!P) return h = void 0, this._resolvedNoPrMetadataState;
        const M = f(P, w, T, I);
        if (h?.key === M) return h.reactive;
        const N = this.pullRequestRepositoryService.getPullRequestMetadata(P, A ? {
          skipCache: !0,
          callsite: "cloud_agent_pr_state"
        } : {
          callsite: "cloud_agent_pr_state"
        });
        return h = {
          key: M,
          reactive: N
        }, N;
      });
      const g = k => {
          Mp.isResolved(k) && k.value && this._maybeEmitPrOpened({
            agentId: t.agentId,
            branchName: t.branchName,
            metadata: k.value
          });
        },
        _ = r.value;
      this._setCanonicalPrMetadataState(e, _), g(_);
      const b = r.onChange(k => {
        this._setCanonicalPrMetadataState(e, k), g(k);
      });
      s = bnu(d, ({
        prUrlState: k,
        pollGeneration: w,
        burstGeneration: T,
        branchGeneration: I
      }) => {
        const A = k?.type === "resolved" ? this.normalizePrUrl(k.value) : void 0;
        if (!A) return p = void 0, this._resolvedNoPrFilesState;
        const P = f(A, w, T, I);
        if (p?.key === P) return p.reactive;
        const M = this.pullRequestRepositoryService.getPullRequestFiles(A, void 0);
        return p = {
          key: P,
          reactive: M
        }, M;
      });
      let y;
      const S = new I4e([a, n, s], (k, w, T) => {
        const I = k.prUrlState;
        if (!Mp.isResolved(I)) return Mp.pending();
        const A = this.normalizePrUrl(I.value);
        if (!A) return this._resolvedNoAgentPrState;
        if (!Mp.isResolved(w)) return Mp.pending();
        const P = w.value,
          M = Mp.isResolved(T) ? T.value : void 0;
        if (y && y.prUrl === A && (Object.is(y.metadata, P) || tf0(y.metadata, P)) && (Object.is(y.filesResponse, M) || Skl(y.filesResponse, M))) return y.state;
        const N = Mp.resolved(this.toAgentPullRequestState(A, P, M));
        return y = {
          prUrl: A,
          metadata: P,
          filesResponse: M,
          state: N
        }, N;
      });
      return {
        pullRequestState: S,
        dispose: () => {
          try {
            x1(S, b, s, r, d, a, o);
          } finally {
            i();
          }
        }
      };
    }
    normalizePrUrl(t) {
      const e = t?.trim();
      if (e) return e;
    }
    async markPullRequestReady(t) {
      await this.pullRequestRepositoryService.markPullRequestReady(t);
    }
    async mergePullRequest(t, e, n) {
      return this.pullRequestRepositoryService.mergePullRequest(t, e, n);
    }
    async enablePullRequestAutoMerge(t, e) {
      await this.pullRequestRepositoryService.enablePullRequestAutoMerge(t, e);
    }
    async disablePullRequestAutoMerge(t) {
      await this.pullRequestRepositoryService.disablePullRequestAutoMerge(t);
    }
    dispose() {
      super.dispose();
    }
    toAgentPullRequestState(t, e, n) {
      return Ums(t, e, n);
    }
  };
ynu = Ae([F(0, qEt), F(1, mce), F(2, Pr), F(3, xle), F(4, Zr), F(5, ts)], ynu), Cn(H9b, ynu, 1, 1), lXE(), Cn(gXE, cVc, 1), Cn(Yae, pVc, 1), Cn(FPb, lVc, 1), Cn(Vxn, NYs, 1), Cn(NVs, $3e, 1), Cn(XN, iQE, 1), Cn(pp, Imh, 1), Cn(CD, Xzc, 1), Cn(RVe, Sfe, 2), Cn(H_n, Qzc, 1), Cn(q3, CdI, 1), Cn(Dr, tVc, 1), Cn(ew, nVc, 1), Cn(Krn, iVc, 1), Cn(oc, aVc, 1), Cn(ia, nNe, 1, 1), E(), Lt(), Ns(), ds(), Vi(), E(), jD(), US(), Un(), kt(), E(), kt();
var XF = Qn("mainProcessService"),
  Snu = class {
    constructor(t, e, n, i) {
      const r = n.getChannel(t);
      return DNI(e) ? i.createInstance(new qp(e.channelClientCtor, [r])) : EP.toService(r, e?.proxyOptions);
    }
  };
function DNI(t) {
  return !!t?.channelClientCtor;
}
var knu = class extends Snu {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
};
knu = Ae([F(2, XF), F(3, _n)], knu);
function f9(t, e, n) {
  Cn(t, new qp(knu, [e, n], !0));
}
var GQe = Qn("sharedProcessService"),
  wnu = class extends Snu {
    constructor(t, e, n, i) {
      super(t, e, n, i);
    }
  };
wnu = Ae([F(2, GQe), F(3, _n)], wnu);
function Ton(t, e, n) {
  Cn(t, new qp(wnu, [e, n], !0));
}
var kNt = Qn("mcpProcessService"),
  W9b = class extends Snu {
    constructor(t, e, n, i) {
      super(t, e, n, i);
    }
  };
W9b = Ae([F(2, kNt), F(3, _n)], W9b), Xi(), E(), kt();
var Ah = Qn("nativeHostService");
er(), HD(), EPe(), bd(), E(), Lt(), Sn(), sp(), qn(), gu(), fs(), cd(), $o(), zB(), DF(), E(), R_(), qn(), Ns(), zB();
var wNt = (t => (t[t.ACTIVE_WINDOW = 1] = "ACTIVE_WINDOW", t[t.ALL_WINDOWS = 2] = "ALL_WINDOWS", t))(wNt || {}),
  Cnu = 8,
  Tnu = -8;
function Eon(t, e) {
  t = Math.min(Math.max(t, Tnu), Cnu);
  const n = [];
  e === 1 ? n.push(al()) : e === 2 ? n.push(...Array.from(qte()).map(({
    window: i
  }) => i)) : n.push(e);
  for (const i of n) NNI(i)?.webFrame?.setZoomLevel(t), Fa1(Pof(t), i), Oa1(t, i);
}
function NNI(t) {
  if (t === Ut) return {
    ipcRenderer: Cm,
    webFrame: thE
  };
  {
    const e = t;
    if (e?.vscode?.ipcRenderer && e?.vscode?.webFrame) return e.vscode;
  }
}
R_(), ds(), Hlt(), ss(), RC(), Xn(), Ve(), jp(), E(), kt();
var G9b = Qn("integrityService");
Ri(), au(), Gs(), nu(), E(), hb(), kt(), Hvl(), uM(), Sn(), Yi(), Rr(), Ri();
var wb = oy,
  Wk = class extends BM {
    constructor(t, e, n, i, r = {}) {
      super(t, {
        homeDir: t.homeDir,
        tmpDir: t.tmpDir,
        userDataDir: t.userDataDir
      }, e), this.configuration = t, this.workspaceIndex = n, this.remoteAuthorityOverride = i, this._workspaceFlags = r;
    }
    get mainPid() {
      return this.configuration.mainPid;
    }
    get machineId() {
      return this.configuration.machineId;
    }
    get macMachineId() {
      return this.configuration.macMachineId;
    }
    get sqmId() {
      return this.configuration.sqmId;
    }
    get devDeviceId() {
      return this.configuration.devDeviceId;
    }
    get remoteAuthority() {
      if (this.glassWorkspaceRole !== "rootWorkspace") return this.remoteAuthorityOverride === null ? void 0 : this.remoteAuthorityOverride ?? this.configuration.remoteAuthority;
    }
    get expectsResolverExtension() {
      return !!this.remoteAuthority?.includes("+");
    }
    get execPath() {
      return this.configuration.execPath;
    }
    get backupPath() {
      return this.configuration.backupPath;
    }
    get window() {
      return {
        id: this.configuration.windowId,
        handle: this.configuration.handle,
        colorScheme: this.configuration.colorScheme,
        maximized: this.configuration.maximized,
        accessibilitySupport: this.configuration.accessibilitySupport,
        perfMarks: this.configuration.perfMarks,
        isInitialStartup: this.configuration.isInitialStartup,
        wasRestarted: this.configuration.wasRestarted,
        isCodeCaching: typeof this.configuration.codeCachePath == "string"
      };
    }
    get shadowWindowForWorkspaceId() {
      return this.configuration.shadowWindowForWorkspaceId;
    }
    get isVmDaemonParallelProcess() {
      return !!this.args["is-vm-daemon-parallel-process"];
    }
    get windowLogsPath() {
      const t = `window${this.configuration.windowId}`,
        e = this.workspaceIndex !== void 0 ? `_wb${this.workspaceIndex}` : "";
      return js(this.logsHome, `${t}${e}`);
    }
    get logFile() {
      return js(this.windowLogsPath, "renderer.log");
    }
    get extHostLogsPath() {
      return js(this.windowLogsPath, "exthost");
    }
    get webviewExternalEndpoint() {
      return `${Mt.vscodeWebview}://{{uuid}}`;
    }
    get skipReleaseNotes() {
      return !!this.args["skip-release-notes"];
    }
    get skipWelcome() {
      return !!this.args["skip-welcome"];
    }
    get skipOnboarding() {
      return !!this.args["skip-onboarding"];
    }
    get suppressPopupsOnStartup() {
      return !!this.args["suppress-popups-on-startup"];
    }
    get overrideCursorAuthToken() {
      return this.args["override-cursor-auth-token"];
    }
    get logExtensionHostCommunication() {
      return !!this.args.logExtensionHostCommunication;
    }
    get enableSmokeTestDriver() {
      return !!this.args["enable-smoke-test-driver"];
    }
    get telemetrySource() {
      return jQE(this.args);
    }
    get smokeTestUseRealAgentHttp() {
      return !!this.args["smoke-test-use-real-agent-http"];
    }
    get smokeTestNalStreamTimeoutMs() {
      const t = this.args["smoke-test-nal-stream-timeout-ms"];
      if (typeof t != "string" || t.trim().length === 0) return;
      const e = Number(t);
      if (!(!Number.isFinite(e) || e <= 0)) return e;
    }
    get smokeTestNalEndlessRetries() {
      return !!this.args["smoke-test-nal-endless-retries"];
    }
    get smokeTestNalRetryDelayMs() {
      const t = this.args["smoke-test-nal-retry-delay-ms"];
      if (typeof t != "string" || t.trim().length === 0) return;
      const e = Number(t);
      if (!(!Number.isFinite(e) || e < 0)) return e;
    }
    get debugSlowWindowUnloadMs() {
      const t = this.args["debug-slow-window-unload-ms"];
      if (typeof t != "string") return;
      const e = Number(t.trim());
      if (!(!Number.isFinite(e) || e <= 0)) return Math.min(e, 12e4);
    }
    get testBackendUrl() {
      return this.args["test-backend-url"];
    }
    get testFeatureFlags() {
      return this.args["test-feature-flags"];
    }
    get testExperiments() {
      return this.args["test-experiments"];
    }
    get testDynamicConfigs() {
      return this.args["test-dynamic-configs"];
    }
    get testLayers() {
      return this.args["test-layers"];
    }
    get extensionEnabledProposedApi() {
      if (Array.isArray(this.args["enable-proposed-api"])) return this.args["enable-proposed-api"];
      if ("enable-proposed-api" in this.args) return [];
    }
    get bundledNodePath() {
      if (this.remoteAuthority) return;
      const t = Qpd;
      return (this.isBuilt ? js(st.file(this.appRoot), "resources", "helpers", "node" + (La ? ".exe" : "")) : js(st.file(this.appRoot), ".build", "node", "v" + t, `${aAe}-${oAe}`, "node" + (La ? ".exe" : ""))).fsPath;
    }
    get os() {
      return this.configuration.os;
    }
    get filesToOpenOrCreate() {
      return this.configuration.filesToOpenOrCreate;
    }
    get filesToDiff() {
      return this.configuration.filesToDiff;
    }
    get filesToMerge() {
      return this.configuration.filesToMerge;
    }
    get filesToWait() {
      return this.configuration.filesToWait;
    }
    get isGlass() {
      return !!this.configuration.glass;
    }
    get devLabel() {
      return this.configuration["dev-label"];
    }
    get cdpPort() {
      return this.configuration.cdpPort;
    }
    get glassLaunchIntent() {
      return this.configuration.glassLaunchIntent;
    }
    get glassWorkspaceRole() {
      if (this.isGlass) return this.workspaceIndex === 0 ? "rootWorkspace" : "agentWorkspace";
    }
    get isGlassCursorWorktreeAgentWorkspace() {
      return this._workspaceFlags.isGlassCursorWorktreeAgentWorkspace ?? !1;
    }
    get isFolderPickerWorkspace() {
      return this._workspaceFlags.isFolderPickerWorkspace ?? !1;
    }
  };
Ae([cl], Wk.prototype, "mainPid", null), Ae([cl], Wk.prototype, "machineId", null), Ae([cl], Wk.prototype, "macMachineId", null), Ae([cl], Wk.prototype, "sqmId", null), Ae([cl], Wk.prototype, "devDeviceId", null), Ae([cl], Wk.prototype, "remoteAuthority", null), Ae([cl], Wk.prototype, "expectsResolverExtension", null), Ae([cl], Wk.prototype, "execPath", null), Ae([cl], Wk.prototype, "backupPath", null), Ae([cl], Wk.prototype, "window", null), Ae([cl], Wk.prototype, "shadowWindowForWorkspaceId", null), Ae([cl], Wk.prototype, "isVmDaemonParallelProcess", null), Ae([cl], Wk.prototype, "windowLogsPath", null), Ae([cl], Wk.prototype, "logFile", null), Ae([cl], Wk.prototype, "extHostLogsPath", null), Ae([cl], Wk.prototype, "webviewExternalEndpoint", null), Ae([cl], Wk.prototype, "skipReleaseNotes", null), Ae([cl], Wk.prototype, "skipWelcome", null), Ae([cl], Wk.prototype, "skipOnboarding", null), Ae([cl], Wk.prototype, "suppressPopupsOnStartup", null), Ae([cl], Wk.prototype, "overrideCursorAuthToken", null), Ae([cl], Wk.prototype, "logExtensionHostCommunication", null), Ae([cl], Wk.prototype, "enableSmokeTestDriver", null), Ae([cl], Wk.prototype, "telemetrySource", null), Ae([cl], Wk.prototype, "smokeTestUseRealAgentHttp", null), Ae([cl], Wk.prototype, "smokeTestNalStreamTimeoutMs", null), Ae([cl], Wk.prototype, "smokeTestNalEndlessRetries", null), Ae([cl], Wk.prototype, "smokeTestNalRetryDelayMs", null), Ae([cl], Wk.prototype, "debugSlowWindowUnloadMs", null), Ae([cl], Wk.prototype, "testBackendUrl", null), Ae([cl], Wk.prototype, "testFeatureFlags", null), Ae([cl], Wk.prototype, "testExperiments", null), Ae([cl], Wk.prototype, "testDynamicConfigs", null), Ae([cl], Wk.prototype, "testLayers", null), Ae([cl], Wk.prototype, "extensionEnabledProposedApi", null), Ae([cl], Wk.prototype, "bundledNodePath", null), Ae([cl], Wk.prototype, "os", null), Ae([cl], Wk.prototype, "filesToOpenOrCreate", null), Ae([cl], Wk.prototype, "filesToDiff", null), Ae([cl], Wk.prototype, "filesToMerge", null), Ae([cl], Wk.prototype, "filesToWait", null), Ae([cl], Wk.prototype, "isGlass", null), Ae([cl], Wk.prototype, "devLabel", null), Ae([cl], Wk.prototype, "cdpPort", null), Ae([cl], Wk.prototype, "glassLaunchIntent", null), Ae([cl], Wk.prototype, "glassWorkspaceRole", null), Ae([cl], Wk.prototype, "isGlassCursorWorktreeAgentWorkspace", null), Ae([cl], Wk.prototype, "isFolderPickerWorkspace", null), Cy(), wr(), ho(), ur(), er(), jm(), kc(), Yi(), Gl(), PO(), Iv(), G4(), ZI(), qt(), AM(), Nd(), _d(), Xi(), kt(), Q4(), sb(), nT(), Xf(), Rr(), vs(), zp(), jM(), E(), Xi(), Ve(), E(), za(), qt(), jD();
function LNI(t) {
  return typeof t == "object" && t !== null && "nonce" in t && typeof t.nonce == "string" && "responseData" in t;
}
var ONI = class {
    constructor(t) {
      this.port = t;
      const e = sn.fromDOMEventEmitter(this.port, "message", n => n.data ? Ar.wrap(n.data) : Ar.alloc(0));
      this.onMessage = sn.filter(e, n => n.byteLength > 0), t.start();
    }
    send(t) {
      this.port.postMessage(t.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  Ion = class extends yrs {
    constructor(t, e) {
      const n = new ONI(t);
      super(n, e), this.protocol = n;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  };
kt(), jD(), ta(), E(), Ns(), qt(), ta();
function FNI(t) {
  if (LNI(t.data)) return {
    nonce: t.data.nonce,
    port: t.ports[0],
    responseData: t.data.responseData,
    source: t.source
  };
}
async function qQe(t, e, n = xi(), i) {
  ehE.acquire(e, n), typeof t == "string" && Cm.send(t, n);
  const r = sn.fromDOMEventEmitter(Ut, "message", FNI),
    s = sn.filter(r, c => c !== void 0 && c.nonce === n && c.source === Ut),
    o = await sn.toPromise(sn.once(s));
  if (!o) throw new Error(`Failed to receive MessagePort response for channel '${e}'`);
  const {
    port: a,
    responseData: l
  } = o;
  if (!a) throw i?.(l) ?? new Error(`Failed to acquire MessagePort for response channel '${e}'`);
  return a;
}
E();
var BNI = "utilityProcessWorker";
Xn();